import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { pickLocale } from "@/lib/catalog";
import { isLocale } from "@/lib/locales";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
  const locale = url.searchParams.get("locale") ?? "en";
  const safeLocale = isLocale(locale) ? locale : "en";
  if (q.length < 1) return NextResponse.json({ results: [] });

  const destinations = await prisma.destination.findMany({
    where: { status: "ready", products: { some: { published: true } } },
    include: { translations: true },
  });
  const products = await prisma.product.findMany({
    where: { published: true },
    include: { translations: true, destination: true },
  });

  const results: { type: "destination" | "adventure"; label: string; href: string }[] = [];
  for (const destination of destinations) {
    const copy = pickLocale(destination.translations, safeLocale);
    if (copy.name.toLowerCase().includes(q)) {
      const country = destination.countryCode === "US" ? "united-states" : destination.countryCode === "FR" ? "france" : destination.countryCode.toLowerCase();
      results.push({
        type: "destination",
        label: copy.name,
        href: `/${safeLocale}/destinations/${country}/${destination.slug}`,
      });
    }
  }
  for (const product of products) {
    const copy = pickLocale(product.translations, safeLocale);
    if (copy.name.toLowerCase().includes(q)) {
      results.push({
        type: "adventure",
        label: copy.name,
        href: `/${safeLocale}/adventures/${product.slug}`,
      });
    }
  }
  return NextResponse.json({ results: results.slice(0, 8) });
}
