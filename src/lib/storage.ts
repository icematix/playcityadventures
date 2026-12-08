import { createReadStream } from "node:fs";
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
