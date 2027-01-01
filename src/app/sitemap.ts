import type { MetadataRoute } from "next";
import { blogSitemapEntries } from "@/lib/blog";
import { siteUrl } from "@/lib/company";
import { prisma } from "@/lib/db";
import { LOCALES } from "@/lib/locales";
import { countrySlug } from "@/lib/places";
import { SITEMAP_LAST_MODIFIED, sitemapLanguageAlternates } from "@/lib/seo";
import { guideSitemapEntries, withoutReplaced } from "@/seo-engine/sitemap";
import { TEASER_LANGS, TEASER_PATH, teaserLanguageAlternates } from "@/lib/teaser";

export const dynamic = "force-dynamic";

const STATIC_PATHS = [
  "",
  "/adventures",
  "/destinations",
  "/how-it-works",
  "/faq",
  "/about",
  "/partners",
  "/collections",
  "/legal/terms",
  "/legal/privacy",
  "/legal/cookies",
  "/legal/partners",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const [products, destinations, collections] = await Promise.all([
    prisma.product.findMany({ where: { published: true }, select: { slug: true } }),
    prisma.destination.findMany({ where: { status: "ready", products: { some: { published: true } } }, select: { slug: true, countryCode: true } }),
    prisma.collection.findMany({ where: { isExample: false }, select: { slug: true } }),
  ]);

  const paths: { path: string }[] = [
    ...STATIC_PATHS.map((path) => ({ path })),
    ...[...new Set(destinations.map((d) => countrySlug(d.countryCode)))].map((slug) => ({ path: `/destinations/${slug}` })),
    ...destinations.map((d) => ({ path: `/destinations/${countrySlug(d.countryCode)}/${d.slug}` })),
    ...products.map((p) => ({ path: `/adventures/${p.slug}` })),
    ...collections.map((c) => ({ path: `/collections/${c.slug}` })),
  ];

  return [
    ...paths.flatMap(({ path }) =>
      LOCALES.map((locale) => ({
        url: `${base}/${locale}${path}`,
        lastModified: SITEMAP_LAST_MODIFIED,
        alternates: { languages: sitemapLanguageAlternates(base, path) },
      })),
    ),
    ...(await withoutReplaced(base, blogSitemapEntries(base))),
    ...TEASER_LANGS.map((locale) => ({
      url: `${base}/${locale}${TEASER_PATH[locale]}`,
      lastModified: SITEMAP_LAST_MODIFIED,
      alternates: { languages: teaserLanguageAlternates(base) },
    })),
    ...(await guideSitemapEntries(base)),
  ];
}
