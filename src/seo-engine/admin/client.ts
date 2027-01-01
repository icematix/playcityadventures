"use client";

import type { AdminLabels } from "./labels";

export class ApiError extends Error {
  constructor(
    public code: string,
    public details?: unknown,
  ) {
    super(code);
  }
}

/** Calls the guides API of the admin. Throws ApiError with the reason. */
export async function guideApi<T = unknown>(body: Record<string, unknown>): Promise<T> {
  const response = await fetch("/api/admin/guides", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  const data = await response?.json().catch(() => null);
  if (!response?.ok) throw new ApiError(data?.error ?? "generic", data?.details);
  return data as T;
}

export function errorMessage(error: unknown, l: AdminLabels): string {
  return (error instanceof ApiError && l.error[error.code]) || l.failed;
}

export function errorDetails(error: unknown): { path: string; message: string }[] {
  const details = error instanceof ApiError ? error.details : null;
  return Array.isArray(details) ? details.filter((row) => typeof row?.path === "string" && typeof row?.message === "string") : [];
}

const WIDTHS = [480, 960, 1600];
type Size = { width: number; height: number; blob: Blob };

function encode(source: ImageBitmap, box: { x: number; y: number; w: number; h: number }, width: number, height: number, type: string, quality: number): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("canvas"));
  context.imageSmoothingQuality = "high";
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(source, box.x, box.y, box.w, box.h, 0, 0, width, height);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("encode"))), type, quality));
}

/** Makes the sizes the site uses, plus a 1200 × 630 JPG for shared links. Also drops location data from the photo. */
export async function resizePhoto(file: Blob): Promise<Size[]> {
  const source = await createImageBitmap(file, { imageOrientation: "from-image" });
  const full = { x: 0, y: 0, w: source.width, h: source.height };
  const sizes: Size[] = [];
  for (const width of [...new Set(WIDTHS.map((value) => Math.min(value, source.width)))]) {
    const height = Math.round((source.height * width) / source.width);
    let blob = await encode(source, full, width, height, "image/webp", 0.8);
    // A browser that cannot write WebP answers with PNG; JPG is much smaller for photos.
    if (blob.type !== "image/webp") blob = await encode(source, full, width === 1200 ? 1199 : width, height, "image/jpeg", 0.82);
    sizes.push({ width: blob.type === "image/jpeg" && width === 1200 ? 1199 : width, height, blob });
  }
  if (source.width >= 900) {
    const ratio = 1200 / 630;
    const box = source.width / source.height > ratio ? { w: Math.round(source.height * ratio), h: source.height } : { w: source.width, h: Math.round(source.width / ratio) };
    const crop = { ...box, x: Math.round((source.width - box.w) / 2), y: Math.round((source.height - box.h) / 2) };
    sizes.push({ width: 1200, height: 630, blob: await encode(source, crop, 1200, 630, "image/jpeg", 0.82) });
  }
  source.close();
  return sizes;
}

export type PhotoInfo = { citySlug: string; ref: string; credit: string; license: string; licenseUrl: string; sourceUrl: string };

export async function uploadPhoto(file: Blob, info: PhotoInfo) {
  const form = new FormData();
  for (const [name, value] of Object.entries(info)) form.set(name, value);
  for (const size of await resizePhoto(file)) form.append("file", size.blob, `${size.width}x${size.height}`);
  const response = await fetch("/api/admin/guides/images", { method: "POST", body: form }).catch(() => null);
  const data = await response?.json().catch(() => null);
  if (!response?.ok) throw new ApiError(data?.error ?? "generic");
  return data as { ref: string; files: { w: number; file: string }[]; width: number; height: number; credit: string; license: string; licenseUrl: string; sourceUrl: string };
}
