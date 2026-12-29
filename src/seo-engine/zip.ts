/**
 * Opens an import ZIP with hard limits. Runs in the admin's browser and in the command line
 * tool; the server never unpacks anything. File names are only used as keys, never as paths.
 */
import { strFromU8, unzip, type UnzipFileInfo } from "fflate";

export const ZIP_LIMITS = { zipBytes: 60_000_000, files: 80, fileBytes: 12_000_000, totalBytes: 150_000_000, jsonBytes: 3_000_000 };
const IMAGE = /^images\/[A-Za-z0-9][A-Za-z0-9._-]{0,110}\.(?:webp|avif|jpe?g|png)$/;

export class PackageFileError extends Error {}

export type OpenedPackage = { json: unknown; images: Map<string, Uint8Array>; ignored: string[] };

export function parseJsonFile(text: string): unknown {
  if (text.length > ZIP_LIMITS.jsonBytes) throw new PackageFileError("The JSON file is larger than 3 MB.");
  try {
    return JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch (error) {
    throw new PackageFileError(`The JSON file cannot be read: ${error instanceof Error ? error.message : "syntax error"}`);
  }
}

export async function openZip(bytes: Uint8Array): Promise<OpenedPackage> {
  if (bytes.length > ZIP_LIMITS.zipBytes) throw new PackageFileError("The ZIP is larger than 60 MB.");
  let files = 0;
  let total = 0;
  let refused = "";
  const ignored: string[] = [];
  const filter = (info: UnzipFileInfo) => {
    if (refused) return false;
    if (info.name.endsWith("/") || /(?:^|\/)(?:__MACOSX|\.DS_Store|Thumbs\.db)/.test(info.name)) return false;
    files += 1;
    total += info.originalSize;
    if (files > ZIP_LIMITS.files) refused = `The ZIP holds more than ${ZIP_LIMITS.files} files.`;
    else if (info.originalSize > ZIP_LIMITS.fileBytes) refused = `${info.name} is larger than 12 MB.`;
    else if (total > ZIP_LIMITS.totalBytes) refused = "The ZIP unpacks to more than 150 MB.";
    if (refused) return false;
    if (IMAGE.test(info.name) || /^[A-Za-z0-9._-]+\.json$/.test(info.name)) return true;
    ignored.push(info.name.slice(0, 120));
    return false;
  };
  const entries = await new Promise<Record<string, Uint8Array>>((resolve, reject) =>
    unzip(bytes, { filter }, (error, data) => (error ? reject(new PackageFileError("This is not a readable ZIP file.")) : resolve(data))),
  );
  if (refused) throw new PackageFileError(refused);
  const jsonNames = Object.keys(entries).filter((name) => name.endsWith(".json"));
  if (jsonNames.length !== 1) throw new PackageFileError(jsonNames.length === 0 ? "There is no JSON file at the top level of the ZIP." : "There is more than one JSON file at the top level of the ZIP.");
  const images = new Map(Object.entries(entries).filter(([name]) => IMAGE.test(name)));
  for (const [name, data] of images) if (!imageKind(data)) throw new PackageFileError(`${name} is not a real WebP, AVIF, JPG or PNG image.`);
  return { json: parseJsonFile(strFromU8(entries[jsonNames[0]])), images, ignored };
}

/** The image type from the first bytes. The file name is not trusted. */
export function imageKind(data: Uint8Array): "webp" | "avif" | "jpg" | "png" | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...data.subarray(from, to));
  if (data.length < 32) return null;
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  if (ascii(4, 8) === "ftyp" && /^avi[fs]/.test(ascii(8, 12))) return "avif";
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "jpg";
  if (data[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  return null;
}
