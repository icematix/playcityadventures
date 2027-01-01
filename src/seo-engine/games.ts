/** The games a guide shows, with every fact read from the shop at the moment of rendering. */
import { getTranslations } from "next-intl/server";
import { distanceLabel, formatHours, getProduct } from "@/lib/catalog";
import { productRequiresAgeGroup } from "@/lib/locales";
import { formatMoney } from "@/lib/money";
import { routeExtras } from "@/lib/route-facts";
import { GUIDE_LOCALE_TAG, type GuideLocale } from "./locales";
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
  /** The buyer has to choose an age level first, on the game page. */
  chooseAge: boolean;
  citySlug: string;
  cityName: string;
  countryCode: string;
  facts: { id: "age" | "duration" | "distance" | "stops" | "players" | "languages" | "format"; label: string; value: string }[];
};

export async function guideGames(slugs: string[], locale: GuideLocale, l: GuideLabels): Promise<GuideGame[]> {
  const products = (await Promise.all(slugs.map((slug) => getProduct(slug, locale)))).filter((product) => product !== null);
  const t = await getTranslations({ locale, namespace: "product" });
  const names = new Intl.DisplayNames([GUIDE_LOCALE_TAG[locale]], { type: "language" });
  return products.map((product) => {
    const kind = product.kind === "bundle" ? "bundle" : product.kind === "adult" ? "adult" : "kids";
    const languages = [...new Set(product.files.map((file) => file.locale))].sort();
    const mobile = product.files.some((file) => file.role.endsWith("-mobile") || (file.role === "companions" && /mobile/i.test(file.filename)));
    const duration =
      product.durationMax > 0
        ? t("hoursValue", { range: formatHours(product.durationMin, product.durationMax, locale) })
        : product.textInEnglish
          ? null
          : (routeExtras(product.detail, product).duration?.split(" · ")[0] ?? null);
    const age = kind === "bundle" ? l.ageFamily : product.ageMax ? fill(l.ageRange, { min: product.ageMin, max: product.ageMax }) : fill(l.ageFrom, { min: product.ageMin });
    const facts: GuideGame["facts"] = [
      { id: "age", label: l.age, value: age },
      ...(duration ? [{ id: "duration" as const, label: l.duration, value: duration }] : []),
      ...(kind !== "bundle" && product.distanceKm > 0 ? [{ id: "distance" as const, label: l.distance, value: distanceLabel(product.distanceKm, locale) }] : []),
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
      fileLocale: languages.includes(locale) ? locale : (languages[0] ?? "en"),
      chooseAge: productRequiresAgeGroup(product.slug),
      citySlug: product.destinationSlug,
      cityName: product.destinationName,
      countryCode: product.countryCode,
      facts,
    };
  });
}

export const priceText = (cents: number, locale: GuideLocale) => formatMoney(cents, locale);
