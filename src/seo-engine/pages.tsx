/** The guide pages behind every address: /nl/gidsen, /en/guides, /fr/guides, /de/reisefuehrer, /es/guias and /it/guide. */
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { getDestination } from "@/lib/catalog";
import { countrySlug } from "@/lib/places";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, OG_LOCALE, ogImage, pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { GuideView } from "./components/guide-view";
import { imageUrl, shareFile } from "./components/photo";
import { GuideTracker } from "./components/tracking";
import { placesInText, wordCount } from "./document";
import { seoEngineEnabled } from "./flag";
import { guideGames, type GuideGame } from "./games";
import { GUIDE_LABELS, TYPE_LABELS } from "./labels";
import { GUIDE_LOCALE_TAG, GUIDE_SECTION, guideIndexPath, guidePath, guidePreviewPath, isGuideLocale, shopLocale, type GuideLocale } from "./locales";
import { isPageType, type PageType } from "./page-types";
import type { GuideDocument } from "./schema";
import { getLiveGuide, getTranslation, guideRedirect, listLiveGuides, readDocument, type LiveGuide } from "./store";
import { plainText } from "./text";

type Address = { locale: string; section: string; slug: string };

const LOCALE_TAG_OG: Record<GuideLocale, string> = { nl: OG_LOCALE.nl, en: OG_LOCALE.en, fr: OG_LOCALE.fr, de: OG_LOCALE.de, es: "es_ES", it: "it_IT" };

/** hreflang of the published languages only. x-default is English, or else the first language there is. */
export function guideLanguages(siblings: { locale: GuideLocale; slug: string }[]): Record<string, string> {
  const fallback = siblings.find((row) => row.locale === "en") ?? siblings[0];
  return {
    ...Object.fromEntries(siblings.map((row) => [row.locale, absoluteUrl(guidePath(row.locale, row.slug))])),
    ...(fallback ? { "x-default": absoluteUrl(guidePath(fallback.locale, fallback.slug)) } : {}),
  };
}

export async function guideMetadata({ locale, section, slug }: Address): Promise<Metadata> {
  if (!isGuideLocale(locale) || GUIDE_SECTION[locale] !== section) return {};
  const guide = await getLiveGuide(locale, slug);
  if (!guide) return {};
  const doc = guide.document;
  const hero = doc.images[doc.heroImageId ?? ""];
  const share = hero ? shareFile(hero) : undefined;
  const largest = hero?.files.at(-1)?.file;
  const base = pageMetadata({
    locale,
    path: `/${section}/${slug}`,
    title: doc.metaTitle,
    description: doc.metaDescription,
    absoluteTitle: true,
    image: share || largest ? absoluteUrl(imageUrl(share ?? largest!)) : ogImage(shopLocale(locale), guide.citySlug),
    imageAlt: hero?.alt ?? doc.h1,
    type: "article",
    languages: guideLanguages(guide.siblings),
    publishedTime: guide.publishedAt.toISOString(),
    modifiedTime: guide.updatedAt.toISOString(),
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      title: doc.ogTitle ?? doc.metaTitle,
      description: doc.ogDescription ?? doc.metaDescription,
      locale: LOCALE_TAG_OG[locale],
      alternateLocale: guide.siblings.filter((row) => row.locale !== locale).map((row) => LOCALE_TAG_OG[row.locale]),
    },
    twitter: { ...base.twitter, title: doc.ogTitle ?? doc.metaTitle, description: doc.ogDescription ?? doc.metaDescription },
  };
}

async function cityOf(citySlug: string, locale: GuideLocale) {
  const city = await getDestination(citySlug, shopLocale(locale));
  return { slug: citySlug, name: city?.name ?? citySlug, countryCode: city?.countryCode ?? "" };
}

function structuredData(guide: LiveGuide, games: GuideGame[], city: { name: string }): object[] {
  const { document: doc, locale } = guide;
  const l = GUIDE_LABELS[locale];
  const url = absoluteUrl(guidePath(locale, guide.slug));
  const hero = doc.images[doc.heroImageId ?? ""];
  const shop = shopLocale(locale);
  const out: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: doc.h1,
      description: doc.metaDescription,
      inLanguage: GUIDE_LOCALE_TAG[locale],
      url,
      mainEntityOfPage: url,
      datePublished: guide.publishedAt.toISOString(),
      dateModified: guide.updatedAt.toISOString(),
      wordCount: wordCount(doc),
      image: hero ? hero.files.map((file) => absoluteUrl(imageUrl(file.file))) : undefined,
      author: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "City Adventures" },
      publisher: { "@id": absoluteUrl("/#organization") },
      about: { "@type": "City", name: city.name },
      citation: doc.sources.map((source) => source.url),
      mentions: games.slice(0, 1).map((game) => ({
        "@type": "Product",
        name: game.name,
        sku: game.sku,
        description: game.summary,
        image: ogImage(shop, game.citySlug),
        url: absoluteUrl(`/${shop}/adventures/${game.slug}`),
        brand: { "@type": "Brand", name: "City Adventures" },
        offers: { "@type": "Offer", price: (game.priceCents / 100).toFixed(2), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: absoluteUrl(`/${shop}/adventures/${game.slug}`) },
      })),
    },
    breadcrumbJsonLd([
      { name: l.guides, path: guideIndexPath(locale) },
      { name: doc.h1, path: guidePath(locale, guide.slug) },
    ]),
  ];
  const listed = placesInText(doc);
  if (listed.length > 1) {
    const headings = new Map(doc.sections.flatMap((section) => section.blocks.flatMap((block) => (block.type === "place" ? [[block.placeId, block.heading] as const] : []))));
    out.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: doc.h1,
      itemListElement: listed.flatMap((id, i) => {
        const place = doc.places.find((row) => row.id === id);
        return place
          ? [{ "@type": "ListItem", position: i + 1, url: `${url}#place-${id}`, name: headings.get(id), item: { "@type": "Place", name: place.name, geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } } }]
          : [];
      }),
    });
  }
  if (doc.faqs.length > 0) out.push({ ...faqJsonLd(doc.faqs.map((row) => ({ q: row.q, a: visibleText(row.a, games) }))), inLanguage: GUIDE_LOCALE_TAG[locale] });
  return out;
}

const visibleText = (text: string, games: GuideGame[]) =>
  plainText(text.replace(/\{\{price:([a-z0-9-]+)\}\}/g, (_all, slug: string) => {
    const game = games.find((row) => row.slug === slug);
    return game ? `€ ${(game.priceCents / 100).toFixed(2)}` : "";
  }));

export async function GuideRoute({ locale, section, slug }: Address) {
  if (!seoEngineEnabled() || !isGuideLocale(locale)) notFound();
  setRequestLocale(shopLocale(locale));
  const guide = await getLiveGuide(locale, slug);
  if (guide && GUIDE_SECTION[locale] !== section) permanentRedirect(guidePath(locale, slug));
  if (!guide) {
    const target = await guideRedirect(locale, slug);
    if (target && "guide" in target) permanentRedirect(guidePath(target.guide.locale, target.guide.slug));
    if (target) {
      const city = await cityOf(target.citySlug, locale);
      if (city.countryCode) redirect(`/${shopLocale(locale)}/destinations/${countrySlug(city.countryCode)}/${city.slug}`);
    }
    notFound();
  }
  const l = GUIDE_LABELS[locale];
  const [games, city, others] = await Promise.all([guideGames(guide.document.products, locale, l), cityOf(guide.citySlug, locale), listLiveGuides(locale)]);
  const linked = new Set(guide.document.related.map((row) => row.to));
  return (
    <>
      <JsonLd data={structuredData(guide, games, city)} />
      <GuideTracker guide={guide.key} locale={locale} />
      <GuideView
        locale={locale}
        l={l}
        doc={guide.document}
        games={games}
        text={{
          locale,
          guides: new Map(others.map((row) => [row.key, guidePath(locale, row.slug)])),
          prices: new Map(games.map((game) => [game.slug, game.priceCents])),
        }}
        city={city}
        updatedAt={guide.updatedAt}
        siblings={guide.siblings}
        more={others
          .filter((row) => row.citySlug === guide.citySlug && row.key !== guide.key && !linked.has(`guide:${row.key}`))
          .slice(0, 4)
          .map((row) => ({ title: row.title, href: guidePath(locale, row.slug) }))}
      />
    </>
  );
}

/* ----------------------------------------------------------------- index */

export async function guideIndexMetadata({ locale, section }: Omit<Address, "slug">): Promise<Metadata> {
  if (!isGuideLocale(locale) || GUIDE_SECTION[locale] !== section || !seoEngineEnabled()) return {};
  const l = GUIDE_LABELS[locale];
  const live = await prisma.seoTranslation.findMany({ where: { liveSlug: { not: null } }, distinct: ["locale"], select: { locale: true } });
  const locales = live.map((row) => row.locale).filter(isGuideLocale);
  const fallback = locales.includes("en") ? "en" : locales[0];
  const base = pageMetadata({
    locale,
    path: `/${section}`,
    title: l.guides,
    description: l.guidesLead,
    image: ogImage(shopLocale(locale)),
    languages: {
      ...Object.fromEntries(locales.map((code) => [code, absoluteUrl(guideIndexPath(code))])),
      ...(fallback ? { "x-default": absoluteUrl(guideIndexPath(fallback)) } : {}),
    },
  });
  return { ...base, openGraph: { ...base.openGraph, locale: LOCALE_TAG_OG[locale] } };
}

export async function GuideIndexRoute({ locale, section }: Omit<Address, "slug">) {
  if (!seoEngineEnabled() || !isGuideLocale(locale)) notFound();
  setRequestLocale(shopLocale(locale));
  const guides = await listLiveGuides(locale);
  if (guides.length === 0) notFound();
  if (GUIDE_SECTION[locale] !== section) permanentRedirect(guideIndexPath(locale));
  const l = GUIDE_LABELS[locale];
  const slugs = [...new Set(guides.map((guide) => guide.citySlug))];
  const cities = (await Promise.all(slugs.map((slug) => cityOf(slug, locale)))).sort((a, b) => a.name.localeCompare(b.name, locale));
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: l.guides, path: guideIndexPath(locale) }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: guides.map((guide, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(guidePath(locale, guide.slug)), name: guide.title })),
          },
        ]}
      />
      <h1 className="font-serif text-4xl font-semibold tracking-[-0.025em] text-sea-night sm:text-6xl">{l.guides}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/75">{l.guidesLead}</p>
      {cities.map((city) => (
        <section key={city.slug} className="mt-12">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-sea-night">{city.name}</h2>
          <GuideList guides={guides.filter((guide) => guide.citySlug === city.slug)} locale={locale} />
        </section>
      ))}
    </div>
  );
}

function GuideList({ guides, locale }: { guides: { key: string; type: string; slug: string; title: string; description: string }[]; locale: GuideLocale }) {
  return (
    <ul className="mt-4 divide-y divide-line border-y border-line">
      {guides.map((guide) => (
        <li key={guide.key}>
          <Link href={guidePath(locale, guide.slug)} prefetch={false} className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[9rem_1fr_auto] sm:items-center">
            <span className="text-sm font-semibold text-brass-deep">{isPageType(guide.type) ? TYPE_LABELS[locale][guide.type as PageType] : ""}</span>
            <span>
              <span className="block font-serif text-lg font-semibold leading-snug text-sea-night group-hover:text-sea">{guide.title}</span>
              <span className="mt-1 block text-sm leading-6 text-ink/70">{guide.description}</span>
            </span>
            <ArrowRight className="hidden h-4 w-4 text-brass-deep transition group-hover:translate-x-1 sm:block" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** On the existing city page: its published guides. Nothing at all while there are none or the module is off. */
export async function CityGuides({ locale, citySlug, cityName }: { locale: string; citySlug: string; cityName: string }) {
  if (!seoEngineEnabled() || !isGuideLocale(locale)) return null;
  const guides = await listLiveGuides(locale, citySlug).catch(() => []);
  if (guides.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-4xl">
        {GUIDE_LABELS[locale].guides}: {cityName}
      </h2>
      <GuideList guides={guides} locale={locale} />
    </section>
  );
}

/* --------------------------------------------------------------- preview */

/** The working copy of one guide, for a logged-in admin only. The caller checks the login. */
export async function GuidePreview({ locale, id }: { locale: string; id: string }) {
  if (!isGuideLocale(locale)) notFound();
  setRequestLocale(shopLocale(locale));
  const row = await getTranslation(id);
  const doc: GuideDocument | null = readDocument(row?.draft);
  if (!row || !doc || row.locale !== locale) notFound();
  const l = GUIDE_LABELS[locale];
  const [games, city, siblings] = await Promise.all([
    guideGames(doc.products, locale, l),
    cityOf(row.page.citySlug, locale),
    prisma.seoTranslation.findMany({ where: { locale }, select: { id: true, page: { select: { key: true } } } }),
  ]);
  return (
    <>
      <p className="bg-brass px-4 py-2 text-center text-sm font-semibold text-sea-night">{l.draftNote}</p>
      <GuideView
        locale={locale}
        l={l}
        doc={doc}
        games={games}
        text={{
          locale,
          guides: new Map(siblings.map((item) => [item.page.key, guidePreviewPath(locale, item.id)])),
          prices: new Map(games.map((game) => [game.slug, game.priceCents])),
        }}
        city={city}
        updatedAt={row.updatedAt}
        siblings={[]}
        more={[]}
      />
    </>
  );
}
