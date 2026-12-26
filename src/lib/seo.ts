import type { Metadata } from "next";
import { company, siteUrl } from "@/lib/company";
import { LOCALES } from "@/lib/locales";
import { ORGANIZATION_SAME_AS } from "@/lib/social";

export const OG_LOCALE: Record<string, string> = { nl: "nl_BE", en: "en_GB", fr: "fr_BE", de: "de_DE" };

/** Absolute URL for a path that starts with "/". */
export function absoluteUrl(path: string): string {
  return `${siteUrl()}${path}`;
}

/** hreflang alternates for a path without locale prefix ("" for the home page). */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((code) => [code, absoluteUrl(`/${code}${path}`)])),
    "x-default": absoluteUrl(`/nl${path}`),
  };
}

/** Sitemap hreflang map: every locale plus x-default pointing at the English URL. */
export function sitemapLanguageAlternates(base: string, path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((code) => [code, `${base}/${code}${path}`])),
    "x-default": `${base}/en${path}`,
  };
}

/** Content date written to sitemap lastmod. Bump when public catalog pages change. */
export const SITEMAP_LAST_MODIFIED = new Date("2026-12-25T00:00:00.000Z");

export function ogImage(locale: string, city?: string): string {
  return absoluteUrl(city ? `/og/${city}-${locale}.jpg` : `/og/site-${locale}.jpg`);
}

/**
 * Metadata for one page in one language: title, description, canonical, hreflang,
 * Open Graph and Twitter card. Pages that should not be in search results pass noindex.
 */
const MAX_TITLE = 65;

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
  const fullTitle = input.absoluteTitle ? input.title : `${input.title} · City Adventures`;
  const languages = input.languages ?? languageAlternates(input.path);
  const alternateLocales = Object.keys(languages)
    .filter((code) => code !== "x-default" && code !== input.locale && OG_LOCALE[code])
    .map((code) => OG_LOCALE[code]);
  return {
    // Search results show about 60 characters: a long title goes out without the shop name.
    title: input.absoluteTitle || fullTitle.length > MAX_TITLE ? { absolute: input.title } : input.title,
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
