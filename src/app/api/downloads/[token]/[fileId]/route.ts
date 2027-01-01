import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { fileMatchesAgeGroup } from "@/lib/locales";
import { allow, clientIp } from "@/lib/rate-limit";
import { sha256 } from "@/lib/secrets";
import { contentTypeFor, openStoredStream } from "@/lib/storage";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ token: string; fileId: string }> },
) {
  if (!allow(`download:${clientIp(request)}`, 60, 60_000)) {
    return NextResponse.json({ error: "rate" }, { status: 429 });
  }
  const { token, fileId } = await context.params;
  const grant = await prisma.downloadGrant.findUnique({
    where: { tokenHash: sha256(token) },
    include: { order: { include: { items: true } } },
  });
  if (!grant || grant.order.status !== "paid") {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  if (grant.expiresAt < new Date() || grant.downloads >= grant.maxDownloads) {
    return NextResponse.json({ error: "expired" }, { status: 403 });
  }
  const file = await prisma.productFile.findUnique({ where: { id: fileId } });
  if (!file) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const entitled = grant.order.items.some(
    (item) =>
      item.productId === file.productId &&
      item.locale === file.locale &&
      fileMatchesAgeGroup(file.role, item.ageGroup),
  );
  if (!entitled) return NextResponse.json({ error: "not_found" }, { status: 404 });

  let stored: { body: ReadableStream; size: number };
  try {
    stored = await openStoredStream(file.storagePath);
  } catch {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  await prisma.downloadGrant.update({
    where: { id: grant.id },
    data: { downloads: { increment: 1 } },
  });
  const filename = file.filename.replace(/[^A-Za-z0-9._-]/g, "_");
  return new NextResponse(stored.body, {
    headers: {
      "Content-Type": contentTypeFor(filename),
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": String(stored.size),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
