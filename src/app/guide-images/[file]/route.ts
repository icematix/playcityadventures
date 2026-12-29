import { IMAGE_TYPES, readImageFile } from "@/seo-engine/image-store";

/** Photos of the guides. The file name holds a fingerprint of the content, so a copy never goes stale. */
export async function GET(_request: Request, context: { params: Promise<{ file: string }> }) {
  const { file } = await context.params;
  const body = await readImageFile(file);
  if (!body) return new Response("Not found", { status: 404, headers: { "Cache-Control": "public, max-age=60" } });
  return new Response(body as BodyInit, {
    headers: {
      "Content-Type": IMAGE_TYPES[file.split(".").pop()!],
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
