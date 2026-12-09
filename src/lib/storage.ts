import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { shopBindings } from "./cloudflare";

export function storageRoot(): string {
  return path.resolve(process.cwd(), "storage");
}

/** Resolve a relative storage path and refuse anything that escapes the root. */
export function resolveStoragePath(relative: string): string {
  const root = storageRoot();
  const full = path.resolve(root, relative);
  if (full !== root && !full.startsWith(root + path.sep)) {
    throw new Error("Storage path escapes the storage directory.");
  }
  return full;
}

export async function openStorageFile(relative: string) {
  const full = resolveStoragePath(relative);
  const info = await stat(full);
  if (!info.isFile()) throw new Error("Not a file.");
  return { stream: createReadStream(full), size: info.size, full };
}

/** Local disk in dev and during `next build`. R2 binding FILES on the Worker. */
export async function readStoredBytes(relative: string): Promise<Uint8Array> {
  const bucket = shopBindings()?.FILES;
  if (bucket) {
    const object = await bucket.get(relative);
    if (!object) throw new Error("Not a file.");
    return new Uint8Array(await object.arrayBuffer());
  }
  return new Uint8Array(await readFile(resolveStoragePath(relative)));
}

/**
 * Open a stored file as a web stream, without loading it into memory.
 * The real game packs are up to ~40 MB; a Worker has 128 MB.
 */
export async function openStoredStream(relative: string): Promise<{ body: ReadableStream; size: number }> {
  const bucket = shopBindings()?.FILES;
  if (bucket) {
    const object = await bucket.get(relative);
    if (!object) throw new Error("Not a file.");
    return { body: object.body as ReadableStream, size: object.size };
  }
  const { stream, size } = await openStorageFile(relative);
  return { body: Readable.toWeb(stream) as ReadableStream, size };
}

/** Content type from the customer filename's extension. */
export function contentTypeFor(filename: string): string {
  const ext = filename.toLowerCase().split(".").pop();
  if (ext === "zip") return "application/zip";
  if (ext === "pdf") return "application/pdf";
  return "application/octet-stream";
}
