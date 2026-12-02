import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { prisma } from "@/lib/db";
import { siteUrl } from "@/lib/company";
import { isAdmin, partnerIdFromSession } from "@/lib/session";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ publicId: string }> },
) {
  const { publicId } = await context.params;
  const property = await prisma.property.findUnique({
    where: { publicId },
    include: { partner: true },
  });
  if (!property) return NextResponse.json({ error: "not_found" }, { status: 404 });
  const partnerId = await partnerIdFromSession();
  if (!(await isAdmin()) && partnerId !== property.partnerId) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const target = `${siteUrl()}/en/go/${property.publicId}?place=room`;
  const png = await QRCode.toBuffer(target, { type: "png", width: 600, margin: 1 });
  const doc = await PDFDocument.create();
  const page = doc.addPage([419.53, 595.28]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.14, 0.16, 0.14);
  const image = await doc.embedPng(png);
  page.drawText("CITY ADVENTURES", { x: 36, y: 550, size: 11, font: bold, color: ink });
  page.drawText(property.name, { x: 36, y: 510, size: 22, font: bold, color: ink });
  page.drawText("A game for your stay. Scan to begin.", { x: 36, y: 478, size: 12, font, color: ink });
  page.drawImage(image, { x: 110, y: 180, width: 200, height: 200 });
  page.drawText("Example kit — not a real property.", { x: 36, y: 48, size: 9, font, color: ink });
  const bytes = await doc.save();
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${property.slug}-room-card.pdf"`,
    },
  });
}
