import type { Metadata } from "next";
import { withAssetVersion } from "@/content/previews";
import { company, siteUrl } from "@/lib/company";
import { LOCALES } from "@/lib/locales";
import { ORGANIZATION_SAME_AS } from "@/lib/social";

export const OG_LOCALE: Record<string, string> = { nl: "nl_BE", en: "en_GB", fr: "fr_BE", de: "de_DE", es: "es_ES", it: "it_IT" };

/** Brand suffix applied by the locale layout title template. */
export const TITLE_SUFFIX = " · City Adventures";
export const TITLE_TEMPLATE = `%s${TITLE_SUFFIX}`;
/** Google truncates titles around 60 characters. */
export const TITLE_MAX_CHARS = 60;
/** Google truncates meta descriptions around 155 characters. */
export const DESCRIPTION_MAX_CHARS = 155;

/** Count Unicode characters, not UTF-16 code units. */
export function seoCharCount(value: string): number {
  return [...value].length;
}

export function brandedTitle(title: string): string {
  return `${title}${TITLE_SUFFIX}`;
}

/** The `<title>` Google would see, including the brand suffix when the template applies. */
export function renderedSeoTitle(title: string, absoluteTitle = false): string {
  if (absoluteTitle) return title;
  const branded = brandedTitle(title);
  return seoCharCount(branded) <= TITLE_MAX_CHARS ? branded : title;
}

/**
 * Prefer the first candidate whose branded title still fits in 60 characters.
 * If none fit with the suffix, use the first candidate that fits on its own.
 */
export function chooseSeoTitle(candidates: string[]): { title: string; absoluteTitle: boolean } {
  const usable = candidates.map((item) => item.trim()).filter(Boolean);
  for (const title of usable) {
    if (seoCharCount(brandedTitle(title)) <= TITLE_MAX_CHARS) return { title, absoluteTitle: false };
  }
  for (const title of usable) {
    if (seoCharCount(title) <= TITLE_MAX_CHARS) return { title, absoluteTitle: true };
  }
  return { title: usable.at(-1) ?? "", absoluteTitle: true };
}

/** Keep a meta description within 155 characters, cutting on a word boundary when needed. */
export function clipMetaDescription(text: string, max = DESCRIPTION_MAX_CHARS): string {
  if (seoCharCount(text) <= max) return text;
  const sliced = [...text].slice(0, max).join("");
  const trimmed = sliced.replace(/\s+\S*$/u, "").trim();
  return seoCharCount(trimmed) >= 80 ? trimmed : sliced.trim();
}

/** Absolute URL for a path that starts with "/". */
export function absoluteUrl(path: string): string {
  return `${siteUrl()}${path}`;
}

/** Locale used for hreflang x-default. Always a prefixed URL that returns HTTP 200. */
export const X_DEFAULT_LOCALE = "en";

/** hreflang alternates for a path without locale prefix ("" for the home page). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((code) => [code, absoluteUrl(`/${code}${path}`)])),
    "x-default": absoluteUrl(`/${X_DEFAULT_LOCALE}${path}`),
  };
}

/** Sitemap hreflang map: every locale plus x-default pointing at the English URL. */
export function sitemapLanguageAlternates(base: string, path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((code) => [code, `${base}/${code}${path}`])),
    "x-default": `${base}/${X_DEFAULT_LOCALE}${path}`,
  };
}

/** Content date written to sitemap lastmod. Bump when public catalog pages change. */
export const SITEMAP_LAST_MODIFIED = new Date("2026-12-22T00:00:00.000Z");

export function ogImage(locale: string, city?: string): string {
  return absoluteUrl(withAssetVersion(city ? `/og/${city}-${locale}.jpg` : `/og/site-${locale}.jpg`));
}

/**
 * Metadata for one page in one language: title, description, canonical, hreflang,
 * Open Graph and Twitter card. Pages that should not be in search results pass noindex.
 */
export function pageMetadata(input: {
  locale: string;
  /** Path without locale prefix, "" for the home page. */
  path: string;
  title: string;
  description?: string;
  /** Use the title as is, without " · City Adventures". */
  absoluteTitle?: boolean;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** Override hreflang when not every locale has this URL (blog translations). */
  languages?: Record<string, string>;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = absoluteUrl(`/${input.locale}${input.path}`);
  const image = input.image ?? ogImage(input.locale);
  const absoluteTitle = Boolean(input.absoluteTitle) || seoCharCount(brandedTitle(input.title)) > TITLE_MAX_CHARS;
  const fullTitle = renderedSeoTitle(input.title, absoluteTitle);
  const languages = input.languages ?? languageAlternates(input.path);
  const alternateLocales = Object.keys(languages)
    .filter((code) => code !== "x-default" && code !== input.locale && OG_LOCALE[code])
    .map((code) => OG_LOCALE[code]);
  return {
    title: absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: input.noindex ? undefined : { canonical: url, languages },
    robots: input.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: input.type ?? "website",
      siteName: "City Adventures",
      title: fullTitle,
      description: input.description,
      url,
      locale: OG_LOCALE[input.locale],
      alternateLocale: alternateLocales,
      images: [{ url: image, width: 1200, height: 630, alt: input.imageAlt ?? fullTitle }],
      ...(input.type === "article"
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: input.description, images: [image] },
  };
}

export function organizationJsonLd() {
  const seller = company();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: "City Adventures",
    url: siteUrl(),
    logo: absoluteUrl("/logo.png"),
    email: seller.email || undefined,
    legalName: seller.legalName,
    vatID: seller.vatNumber || undefined,
    address: { "@type": "PostalAddress", streetAddress: "Lippenslaan 278", postalCode: "8300", addressLocality: "Knokke-Heist", addressCountry: "BE" },
    sameAs: [...ORGANIZATION_SAME_AS],
  };
}

/** TouristTrip for a catalog game whose start and finish are stated. Intermediate stops are not invented. */
export function touristTripJsonLd(input: {
  name: string;
  description: string;
  url: string;
  city: string;
  stops: number;
  routeFrom: string;
  routeTo: string;
}) {
  if (!input.routeFrom || !input.routeTo || input.routeFrom === "not stated" || input.routeTo === "not stated") {
    return null;
  }
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: input.name,
    description: input.description,
    url: input.url,
    touristType: input.city,
    itinerary: {
      "@type": "ItemList",
      numberOfItems: input.stops,
      itemListElement: [
        { "@type": "ListItem", position: 1, item: { "@type": "Place", name: input.routeFrom } },
        { "@type": "ListItem", position: input.stops, item: { "@type": "Place", name: input.routeTo } },
      ],
    },
  };
}

export function websiteJsonLd(locale: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl(`/${locale}#website`),
    url: absoluteUrl(`/${locale}`),
    name,
    description,
    inLanguage: locale,
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function absoluteImageUrl(image: string): string {
  return /^https?:\/\//.test(image) ? image : absoluteUrl(image);
}

/**
 * Product JSON-LD for one adventure or bundle in one language.
 * Ratings and reviews are omitted unless they come from real customer data.
 */
export function productJsonLd(input: {
  name: string;
  description: string;
  image: string | string[];
  url: string;
  priceCents: number;
  sku?: string;
}) {
  const images = (Array.isArray(input.image) ? input.image : [input.image]).map(absoluteImageUrl).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    image: images.length <= 1 ? (images[0] ?? "") : images,
    url: input.url,
    brand: { "@type": "Brand", name: "City Adventures" },
    offers: {
      "@type": "Offer",
      price: (input.priceCents / 100).toFixed(2),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: input.url,
    },
    ...(input.sku ? { sku: input.sku } : {}),
  };
}
