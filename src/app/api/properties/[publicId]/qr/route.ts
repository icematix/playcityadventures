import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { prisma } from "@/lib/db";
import { siteUrl } from "@/lib/company";
import { isPlacement } from "@/lib/places";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ publicId: string }> },
) {
  const { publicId } = await context.params;
  const property = await prisma.property.findUnique({ where: { publicId }, include: { partner: true } });
  if (!property || property.partner.status !== "active") {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const url = new URL(request.url);
  const place = url.searchParams.get("place") ?? "website";
  const locale = url.searchParams.get("locale") ?? "en";
  if (!isPlacement(place)) return NextResponse.json({ error: "validation" }, { status: 400 });
  const target = `${siteUrl()}/${locale}/go/${property.publicId}?place=${place}`;
  const format = url.searchParams.get("format") === "png" ? "png" : "svg";
  const attachment: Record<string, string> =
    url.searchParams.get("download") === "1"
      ? { "Content-Disposition": `attachment; filename="${property.slug}-qr-${place}.${format}"` }
      : {};
  if (format === "png") {
    const png = await QRCode.toBuffer(target, { type: "png", width: 1024, margin: 2, color: { dark: "#10241D", light: "#FFFFFF" } });
    return new NextResponse(new Uint8Array(png), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600",
        ...attachment,
      },
    });
  }
  const svg = await QRCode.toString(target, { type: "svg", margin: 2, color: { dark: "#10241D", light: "#FFFFFF" } });
  return new NextResponse(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600", ...attachment },
  });
}
