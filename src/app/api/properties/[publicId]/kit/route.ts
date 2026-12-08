import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { siteUrl } from "@/lib/company";
import { isLocale, type Locale } from "@/lib/locales";
import { isAdmin, partnerIdFromSession } from "@/lib/session";
import { isKitPiece, PIECE_PLACEMENT } from "@/content/kit";
import { renderKitPdf, widgetHtml } from "@/lib/kit-pdf";

export const runtime = "nodejs";

export async function GET(
  request: Request,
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
  const url = new URL(request.url);
  const piece = url.searchParams.get("piece") ?? "welcome-banner";
  const locale = isLocale(url.searchParams.get("locale") ?? "") ? (url.searchParams.get("locale") as Locale) : "en";
  if (!isKitPiece(piece)) return NextResponse.json({ error: "validation" }, { status: 400 });
  const place = PIECE_PLACEMENT[piece];
  const code =
    property.partner.guestCodeActive && property.partner.guestCode
      ? `&code=${encodeURIComponent(property.partner.guestCode)}`
      : "";
  const target = `${siteUrl()}/${locale}/go/${property.publicId}?place=${place}${code}`;
  const filename = `${property.slug}-${piece}-${locale}`;

  if (piece === "widget") {
    const html = widgetHtml({
      locale,
      propertyName: property.name,
      targetUrl: target,
      qrUrl: `${siteUrl()}/api/properties/${property.publicId}/qr?format=png&place=website&locale=${locale}`,
    });
    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}.html"`,
      },
    });
  }

  const pdf = await renderKitPdf({
    piece,
    locale,
    propertyName: property.name,
    city: property.city,
    targetUrl: target,
    example: property.isExample,
  });
  const disposition = url.searchParams.get("preview") === "1" ? "inline" : "attachment";
  return new NextResponse(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="${filename}.pdf"`,
    },
  });
}
