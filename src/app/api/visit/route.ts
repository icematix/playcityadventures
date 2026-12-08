import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { siteUrl } from "@/lib/company";
import { isLocale } from "@/lib/locales";
import { isPlacement } from "@/lib/places";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const slug = url.searchParams.get("slug") ?? "";
  const locale = url.searchParams.get("locale") ?? "en";
  const placeRaw = url.searchParams.get("place") ?? "";
  if (!isLocale(locale) || !/^[a-z0-9-]{3,80}$/.test(slug)) {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }
  const property = await prisma.property.findUnique({
    where: { slug },
    include: { partner: true },
  });
  if (!property || property.partner.status !== "active") {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const place = isPlacement(placeRaw) ? placeRaw : "";
  const session = await prisma.referralSession.create({
    data: { propertyId: property.id, partnerId: property.partnerId, placementCode: place },
  });
  const target = new URL(`/${locale}/p/${property.slug}`, siteUrl());
  if (place) target.searchParams.set("place", place);
  const response = NextResponse.redirect(target);
  const cookie = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  };
  response.cookies.set("ca_sid", session.id, cookie);
  response.cookies.set("ca_ref", property.partner.code, cookie);
  if (property.partner.guestCodeActive && property.partner.guestCode) {
    response.cookies.set("ca_guest", property.partner.guestCode, cookie);
  }
  return response;
}
