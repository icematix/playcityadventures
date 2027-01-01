import { productName } from "@/content/product-names";
import { destinations, products, SHELF_CENTS } from "../../prisma/games";
import { ageTexts, productTexts } from "../../prisma/translations";
import { catalogDestinationSummary } from "./destination-copy";
import { isLocale } from "./locales";

const SOURCE_NOTE: Record<string, string> = {
  nl: "Brontekst Engels.",
  fr: "Texte source en anglais.",
  de: "Quelltext auf Englisch.",
  es: "Texto fuente en inglés.",
  it: "Testo sorgente in inglese.",
};

function textFor(texts: { en: string; nl?: string; fr?: string; de?: string; es?: string; it?: string }, locale: string): string {
  const direct = texts[locale as "en" | "nl" | "fr" | "de" | "es" | "it"];
  if (direct) return direct;
  const note = SOURCE_NOTE[locale];
  return note ? `${texts.en} (${note})` : texts.en;
}

function cityName(slug: string, locale: string): string {
  const destination = destinations.find((city) => city.slug === slug);
  if (!destination) return slug;
  return textFor(destination.name, locale);
}

/** Destinations from the checked-in catalog, used when the database cannot be reached. */
export function staticDestinations(locale: string) {
  return destinations
    .map((city) => {
      const catalog = catalogDestinationSummary(city.slug, locale);
      const name = textFor(city.name, locale);
      return {
        slug: city.slug,
        countryCode: city.countryCode,
        status: "ready",
        isExample: false,
        productCount: products.filter((product) => product.destinationSlug === city.slug).length,
        name,
        tagline: name,
        summary: catalog?.text ?? city.summary.en,
        summaryInEnglish: catalog?.english ?? false,
      };
    })
    .sort((a, b) => Number(a.status === "planned") - Number(b.status === "planned"));
}

export function staticDestination(slug: string, locale: string) {
  return staticDestinations(locale).find((city) => city.slug === slug) ?? null;
}

function presentStaticProduct(product: (typeof products)[number], locale: string) {
  const city = cityName(product.destinationSlug, locale);
  const destination = destinations.find((item) => item.slug === product.destinationSlug);
  const summary = textFor({ ...productTexts[product.slug]?.summary, ...product.summary }, locale);
  const detail = textFor({ en: product.facts, ...productTexts[product.slug]?.facts }, locale);
  return {
    slug: product.slug,
    sku: product.sku,
    kind: product.kind,
    priceGrossBeCents: SHELF_CENTS[product.kind],
    stops: product.stops,
    distanceKm: product.distanceKm,
    durationMin: 0,
    durationMax: 0,
    ageMin: product.ageMin,
    ageMax: product.ageMax,
    playersMin: product.playersMin,
    playersMax: product.playersMax,
    shorterFromStop: null as number | null,
    shorterToStop: null as number | null,
    shorterDistanceKm: null as number | null,
    routeFrom: product.routeFrom,
    routeTo: product.routeTo,
    isExample: false,
    filesAreSample: true,
    priceUsdCents: 0,
    name: productName(product.slug, product.kind, locale, product.name, city),
    subtitle: textFor({ en: product.ages, ...ageTexts[product.ages] }, locale),
    summary,
    detail,
    textInEnglish: locale !== "en" && !product.summary[locale as "nl" | "fr" | "de"],
    includes: [] as string[],
    destinationSlug: product.destinationSlug,
    destinationName: city,
    countryCode: destination?.countryCode ?? "",
    files: [] as { id: string; locale: string; role: string; filename: string; bytes: number }[],
  };
}

export function staticProducts(locale: string) {
  const order = { bundle: 0, kids: 1, adult: 2 } as Record<string, number>;
  const sortLocale = isLocale(locale) ? locale : "en";
  return products
    .map((product) => presentStaticProduct(product, locale))
    .sort((a, b) => a.destinationName.localeCompare(b.destinationName, sortLocale) || (order[a.kind] ?? 9) - (order[b.kind] ?? 9));
}

export function staticProduct(slug: string, locale: string) {
  const product = products.find((item) => item.slug === slug);
  return product ? presentStaticProduct(product, locale) : null;
}
