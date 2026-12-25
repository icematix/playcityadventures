import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isLocale } from "@/lib/locales";
import { countryName } from "@/lib/money";
import { countrySlug } from "@/lib/places";
import { productName } from "@/content/product-names";

export type SearchEntry = { type: "destination" | "adventure"; label: string; href: string; terms: string };

/**
 * Every city and game name in one language, fetched once by the search field
 * and filtered in the browser. Cached at the edge (see src/lib/edge-cache.ts).
 */
export async function GET(_request: Request, context: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await context.params;
  const locale = isLocale(raw) ? raw : "en";
  const [destinations, products] = await Promise.all([
    prisma.destination.findMany({
      where: { status: "ready", products: { some: { published: true } } },
      orderBy: { sortOrder: "asc" },
      select: { slug: true, countryCode: true, translations: { select: { locale: true, name: true } } },
    }),
    prisma.product.findMany({
      where: { published: true },
      select: {
        slug: true,
        kind: true,
        translations: { select: { locale: true, name: true } },
        destination: { select: { translations: { select: { locale: true, name: true } } } },
      },
    }),
  ]);
  const pick = (rows: { locale: string; name: string }[]) =>
    (rows.find((row) => row.locale === locale) ?? rows.find((row) => row.locale === "en") ?? rows[0])?.name ?? "";
  const entries: SearchEntry[] = [
    ...destinations.map((destination) => {
      const label = pick(destination.translations);
      const country = countryName(destination.countryCode, locale);
      return {
        type: "destination" as const,
        label,
        href: `/destinations/${countrySlug(destination.countryCode)}/${destination.slug}`,
        terms: [label, country, ...destination.translations.map((row) => row.name)].join(" ").toLowerCase(),
      };
    }),
    ...products.map((product) => {
      // The same localized title the shop shows (catalog names in D1 are often English only).
      const city = pick(product.destination.translations);
      const label = productName(product.slug, product.kind, locale, pick(product.translations), city);
      return { type: "adventure" as const, label, href: `/adventures/${product.slug}`, terms: `${label} ${city}`.toLowerCase() };
    }),
  ];
  return NextResponse.json({ entries }, { headers: { "cache-control": "public, max-age=300" } });
}
