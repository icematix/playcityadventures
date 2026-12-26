import { cache } from "react";
import { localizeBundleCopy, productName } from "@/content/product-names";
import { staticDestination, staticDestinations, staticProduct, staticProducts } from "./catalog-static";
import { catalogDestinationSummary } from "./destination-copy";
import { prisma } from "./db";
import { formatKm } from "./money";
import { isLocale, localeTag } from "./locales";

/** Live D1/SQLite first. The checked-in catalog is only for local, test and build setups without a database. */
async function fromDatabaseOrCatalog<T>(read: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    console.error("catalog_db_unavailable", error instanceof Error ? error.message : error);
    return fallback();
  }
}

export function asList(value: unknown): string[] {
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) return value;
  return [];
}

export function pickLocale<T extends { locale: string }>(rows: T[], locale: string): T {
  const found = rows.find((row) => row.locale === locale) ?? rows.find((row) => row.locale === "en");
  if (!found) throw new Error("Missing translation.");
  return found;
}

const SOURCE_NOTE = / \((?:Brontekst Engels\.|Texte source en anglais\.|Quelltext auf Englisch\.|English source)\)$/;

/** Seeded text in a missing language carries an "English source" note. Split it off for display. */
export function splitSource(text: string): { text: string; english: boolean } {
  return SOURCE_NOTE.test(text) ? { text: text.replace(SOURCE_NOTE, ""), english: true } : { text, english: false };
}

const productInclude = {
  translations: true,
  files: true,
  etsyListings: true,
  destination: { include: { translations: true } },
} as const;

/** The subtitle, unless it is still English on another language's page or names other ages than the product. */
function visibleSubtitle(source: string, locale: string, product: { ageMin: number; ageMax: number | null }): string {
  const { text, english } = splitSource(source);
  if (english && locale !== "en") return "";
  const ages = /(\d+)\s*(?:–|-|à|to|tot|bis)\s*(\d+)/.exec(text);
  if (ages && product.ageMax && (Number(ages[1]) !== product.ageMin || Number(ages[2]) !== product.ageMax)) return "";
  return text;
}

export function routeCaption(
  product: { routeFrom: string; routeTo: string; distanceKm: number; durationMin: number; durationMax: number },
  locale: string,
  hoursWord: string,
): string {
  const parts: string[] = [];
  if (product.routeFrom && product.routeFrom !== "not stated") {
    parts.push(`${product.routeFrom} → ${product.routeTo}`);
  }
  if (product.distanceKm > 0) parts.push(distanceLabel(product.distanceKm, locale));
  if (product.durationMin > 0 || product.durationMax > 0) {
    parts.push(`${formatHours(product.durationMin, product.durationMax, locale)} ${hoursWord}`);
  }
  return parts.join(" · ");
}

export const getDestinations = cache(async (locale: string) => {
  return fromDatabaseOrCatalog(async () => {
    const rows = await prisma.destination.findMany({
      include: { translations: true, products: { where: { published: true } } },
      orderBy: [{ sortOrder: "asc" }, { slug: "asc" }],
    });
    return rows
      .map((row) => {
        const copy = pickLocale(row.translations, locale);
        const catalog = catalogDestinationSummary(row.slug, locale);
        const stored = splitSource(copy.summary);
        return {
          slug: row.slug,
          countryCode: row.countryCode,
          status: row.status,
          isExample: row.isExample,
          productCount: row.products.length,
          name: copy.name,
          tagline: copy.tagline,
          summary: catalog?.text ?? stored.text,
          summaryInEnglish: catalog ? catalog.english : stored.english,
        };
      })
      .sort((a, b) => Number(a.status === "planned") - Number(b.status === "planned"));
  }, () => staticDestinations(locale));
});

export const getDestination = cache(async (slug: string, locale: string) => {
  return fromDatabaseOrCatalog(async () => {
    const row = await prisma.destination.findUnique({
      where: { slug },
      include: { translations: true },
    });
    if (!row) return null;
    const copy = pickLocale(row.translations, locale);
    const catalog = catalogDestinationSummary(row.slug, locale);
    const stored = splitSource(copy.summary);
    return {
      slug: row.slug,
      countryCode: row.countryCode,
      status: row.status,
      isExample: row.isExample,
      name: copy.name,
      tagline: copy.tagline,
      summary: catalog?.text ?? stored.text,
      summaryInEnglish: catalog ? catalog.english : stored.english,
    };
  }, () => staticDestination(slug, locale));
});

function presentProduct(
  row: {
    slug: string;
    sku: string;
    kind: string;
    priceGrossBeCents: number;
    stops: number;
    distanceKm: number;
    durationMin: number;
    durationMax: number;
    ageMin: number;
    ageMax: number | null;
    playersMin: number;
    playersMax: number;
    shorterFromStop: number | null;
    shorterToStop: number | null;
    shorterDistanceKm: number | null;
    routeFrom: string;
    routeTo: string;
    isExample: boolean;
    filesAreSample?: boolean;
    priceUsdCents?: number;
    priceNote?: string;
    etsyListings?: { locale: string; etsyListingId: string; idStatus: string; note: string }[];
    translations: { locale: string; name: string; subtitle: string; summary: string; detail: string; includes: unknown }[];
    destination: { slug: string; countryCode: string; translations: { locale: string; name: string }[] };
    files?: { id: string; locale: string; role: string; filename: string; bytes: number }[];
  },
  locale: string,
) {
  const copy = pickLocale(row.translations, locale);
  const city = pickLocale(row.destination.translations, locale);
  return {
    slug: row.slug,
    sku: row.sku,
    kind: row.kind,
    priceGrossBeCents: row.priceGrossBeCents,
    stops: row.stops,
    distanceKm: row.distanceKm,
    durationMin: row.durationMin,
    durationMax: row.durationMax,
    ageMin: row.ageMin,
    ageMax: row.ageMax,
    playersMin: row.playersMin,
    playersMax: row.playersMax,
    shorterFromStop: row.shorterFromStop,
    shorterToStop: row.shorterToStop,
    shorterDistanceKm: row.shorterDistanceKm,
    routeFrom: row.routeFrom,
    routeTo: row.routeTo,
    isExample: row.isExample,
    filesAreSample: row.filesAreSample ?? true,
    priceUsdCents: row.priceUsdCents ?? 0,
    name: productName(row.slug, row.kind, locale, copy.name, city.name),
    subtitle: visibleSubtitle(copy.subtitle, locale, row),
    summary: row.kind === "bundle" ? localizeBundleCopy(row.slug, locale, splitSource(copy.summary).text) : splitSource(copy.summary).text,
    detail: row.kind === "bundle" ? localizeBundleCopy(row.slug, locale, splitSource(copy.detail).text) : splitSource(copy.detail).text,
    textInEnglish: splitSource(copy.summary).english || splitSource(copy.detail).english,
    includes: asList(copy.includes),
    destinationSlug: row.destination.slug,
    destinationName: city.name,
    countryCode: row.destination.countryCode,
    files: (row.files ?? []).map((file) => ({
      id: file.id,
      locale: file.locale,
      role: file.role,
      filename: file.filename,
      bytes: file.bytes,
    })),
  };
}

export const listProducts = cache(async (locale: string) => {
  return fromDatabaseOrCatalog(async () => {
    const rows = await prisma.product.findMany({
      where: { published: true },
      include: productInclude,
    });
    const order = { bundle: 0, kids: 1, adult: 2 } as Record<string, number>;
    const sortLocale = isLocale(locale) ? locale : "en";
    return rows
      .map((row) => presentProduct(row, locale))
      .sort((a, b) => a.destinationName.localeCompare(b.destinationName, sortLocale) || (order[a.kind] ?? 9) - (order[b.kind] ?? 9));
  }, () => staticProducts(locale));
});

export const getProduct = cache(async (slug: string, locale: string) => {
  return fromDatabaseOrCatalog(async () => {
    const row = await prisma.product.findUnique({
      where: { slug },
      include: productInclude,
    });
    if (!row || !row.published) return null;
    return presentProduct(row, locale);
  }, () => staticProduct(slug, locale));
});

export function formatHours(min: number, max: number, locale: string): string {
  const fmt = new Intl.NumberFormat(localeTag(locale), { maximumFractionDigits: 1 });
  if (min === max) return fmt.format(min);
  return `${fmt.format(min)}–${fmt.format(max)}`;
}

export function distanceLabel(km: number, locale: string): string {
  return formatKm(km, locale);
}
