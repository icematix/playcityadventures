/** The games a guide shows, with every fact read from the shop at the moment of rendering. */
import { distanceLabel, getProduct } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { routeExtras } from "@/lib/route-facts";
import { GUIDE_LOCALE_TAG, shopLocale, type GuideLocale } from "./locales";
import { fill, type GuideLabels } from "./labels";

export type GuideGame = {
  slug: string;
  sku: string;
  kind: "kids" | "adult" | "bundle";
  name: string;
  subtitle: string;
  summary: string;
  priceCents: number;
  fileLocale: string;
  citySlug: string;
  cityName: string;
  countryCode: string;
  facts: { id: "age" | "duration" | "distance" | "stops" | "players" | "languages" | "format"; label: string; value: string }[];
};

export async function guideGames(slugs: string[], locale: GuideLocale, l: GuideLabels): Promise<GuideGame[]> {
  const shop = shopLocale(locale);
  const products = (await Promise.all(slugs.map((slug) => getProduct(slug, shop)))).filter((product) => product !== null);
  const names = new Intl.DisplayNames([GUIDE_LOCALE_TAG[locale]], { type: "language" });
  return products.map((product) => {
    const kind = product.kind === "bundle" ? "bundle" : product.kind === "adult" ? "adult" : "kids";
    const languages = [...new Set(product.files.map((file) => file.locale))].sort();
    const mobile = product.files.some((file) => file.role === "companions" && /mobile/i.test(file.filename));
    // The catalogue text is only there in the shop's languages, so Spanish and Italian leave the duration out.
    const duration = shop === locale && !product.textInEnglish ? routeExtras(product.detail, product).duration : null;
    const age = kind === "bundle" ? l.ageFamily : product.ageMax ? fill(l.ageRange, { min: product.ageMin, max: product.ageMax }) : fill(l.ageFrom, { min: product.ageMin });
    const facts: GuideGame["facts"] = [
      { id: "age", label: l.age, value: age },
      ...(duration ? [{ id: "duration" as const, label: l.duration, value: duration }] : []),
      ...(kind !== "bundle" && product.distanceKm > 0 ? [{ id: "distance" as const, label: l.distance, value: distanceLabel(product.distanceKm, shop) }] : []),
      ...(kind !== "bundle" && product.stops > 0 ? [{ id: "stops" as const, label: l.stops, value: String(product.stops) }] : []),
      ...(product.playersMax > 0 ? [{ id: "players" as const, label: l.players, value: product.playersMin === product.playersMax ? String(product.playersMax) : `${product.playersMin}–${product.playersMax}` }] : []),
      ...(languages.length > 0 ? [{ id: "languages" as const, label: l.languages, value: languages.map((code) => names.of(code) ?? code).join(", ") }] : []),
      { id: "format", label: l.format, value: mobile ? l.formatBoth : l.formatPrint },
    ];
    return {
      slug: product.slug,
      sku: product.sku,
      kind,
      name: product.name,
      subtitle: product.subtitle,
      summary: product.summary,
      priceCents: product.priceGrossBeCents,
      fileLocale: languages.includes(shop) ? shop : (languages[0] ?? "en"),
      citySlug: product.destinationSlug,
      cityName: product.destinationName,
      countryCode: product.countryCode,
      facts,
    };
  });
}

export const priceText = (cents: number, locale: GuideLocale) => formatMoney(cents, shopLocale(locale));
