import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { siteUrl } from "@/lib/company";
import { isLocale, type Locale } from "@/lib/locales";
import { ASSET_PLACEMENT, isKitAsset } from "@/content/kit";
import { renderKitImage } from "@/lib/kit-images";

/**
 * Partner marketing images (PNG). Public on purpose: partners link to them from emails
 * and websites. They only show the venue name and the venue's own guest link.
 */
export async function GET(request: Request, context: { params: Promise<{ publicId: string }> }) {
  const { publicId } = await context.params;
  const url = new URL(request.url);
  const asset = url.searchParams.get("asset");
  const localeRaw = url.searchParams.get("locale") ?? "en";
  if (!isKitAsset(asset) || !isLocale(localeRaw)) {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }
  const locale = localeRaw as Locale;
  const property = await prisma.property.findUnique({ where: { publicId }, include: { partner: true } });
  if (!property || property.partner.status !== "active") {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const place = ASSET_PLACEMENT[asset];
  return renderKitImage({
    asset,
    locale,
    venue: property.name,
    city: property.city,
    targetUrl: `${siteUrl()}/${locale}/go/${property.publicId}?place=${place}`,
    download: url.searchParams.get("download") === "1" ? `${property.slug}-${asset}-${locale}.png` : undefined,
  });
}
