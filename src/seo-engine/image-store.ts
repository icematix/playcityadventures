/** Photos of the guides: files in the shop's private storage under seo-images/, named after their content. */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/db";
import { shopBindings } from "@/lib/cloudflare";
import type { StoredImage } from "./package-build";
import { GuideError } from "./store";
import { imageKind } from "./zip";

export const IMAGE_FILE = /^[a-f0-9]{16}-\d{2,4}\.(webp|avif|jpg|png)$/;
const PREFIX = "seo-images/";
export const IMAGE_TYPES: Record<string, string> = { webp: "image/webp", avif: "image/avif", jpg: "image/jpeg", png: "image/png" };
const MAX_FILE = 3_000_000;

function localFile(file: string): string {
  return path.join(process.cwd(), "storage", PREFIX, file);
}

async function putFile(file: string, data: Uint8Array): Promise<void> {
  const bucket = shopBindings()?.FILES;
  if (bucket) {
    // The name is the content: a file that is already there is the same file and is never overwritten.
    if (await bucket.head(PREFIX + file)) return;
    await bucket.put(PREFIX + file, data, { httpMetadata: { contentType: IMAGE_TYPES[file.split(".").pop() ?? ""] } });
    return;
  }
  await mkdir(path.dirname(localFile(file)), { recursive: true });
  await writeFile(localFile(file), data);
}

export async function readImageFile(file: string): Promise<Uint8Array | ReadableStream | null> {
  if (!IMAGE_FILE.test(file)) return null;
  const bucket = shopBindings()?.FILES;
  if (bucket) {
    const object = await bucket.get(PREFIX + file);
    return object ? (object.body as unknown as ReadableStream) : null;
  }
  return readFile(localFile(file)).then((data) => new Uint8Array(data)).catch(() => null);
}

export async function storedImages(citySlug: string): Promise<Map<string, StoredImage>> {
  const rows = await prisma.seoImage.findMany({ where: { citySlug } });
  return new Map(rows.map((row) => [row.ref, { ...row, files: row.files as { w: number; file: string }[] }]));
}

/** Stores one photo in its sizes. `sizes` come from the browser or the command line tool, already resized. */
export async function saveImage(input: {
  citySlug: string;
  ref: string;
  sizes: { width: number; height: number; data: Uint8Array }[];
  credit: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}): Promise<StoredImage> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.ref) || input.sizes.length === 0 || input.sizes.length > 4) throw new GuideError("invalid", 400);
  if (!(await prisma.destination.findUnique({ where: { slug: input.citySlug }, select: { id: true } }))) throw new GuideError("city", 400);
  const files: { w: number; file: string }[] = [];
  let bytes = 0;
  for (const size of [...input.sizes].sort((a, b) => a.width - b.width)) {
    const kind = imageKind(size.data);
    if (!kind || size.data.length > MAX_FILE || size.width < 50 || size.width > 4000 || size.height < 50 || size.height > 6000) throw new GuideError("invalid", 400);
    const file = `${createHash("sha256").update(size.data).digest("hex").slice(0, 16)}-${size.width}.${kind}`;
    await putFile(file, size.data);
    files.push({ w: size.width, file });
    bytes += size.data.length;
  }
  // The 1200 px JPG is a crop for shared links, not a size of the photo.
  const photos = files.filter((file) => !file.file.endsWith("-1200.jpg")).map((file) => file.w);
  const largest = input.sizes.find((size) => size.width === Math.max(...photos));
  if (!largest) throw new GuideError("invalid", 400);
  const data = {
    files,
    width: largest.width,
    height: largest.height,
    bytes,
    credit: input.credit.trim().slice(0, 200),
    license: input.license.trim().slice(0, 80),
    licenseUrl: input.licenseUrl.slice(0, 500),
    sourceUrl: input.sourceUrl.slice(0, 500),
  };
  await prisma.seoImage.upsert({ where: { citySlug_ref: { citySlug: input.citySlug, ref: input.ref } }, create: { citySlug: input.citySlug, ref: input.ref, ...data }, update: data });
  return { ref: input.ref, ...data };
}
