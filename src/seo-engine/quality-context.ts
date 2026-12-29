/** Collects what the quality checks need from the shop: products, cities, articles and the other guides. */
import { prisma } from "@/lib/db";
import { listBlogPosts } from "@/lib/blog";
import { LOCALES } from "@/lib/locales";
import { countrySlug } from "@/lib/places";
import { isTeaserLang, showBrugesTeaser, TEASER_PATH } from "@/lib/teaser";
import { shopLocale, type GuideLocale } from "./locales";
import type { QualityContext } from "./quality";

const SHOP_PATHS = ["/", "/adventures", "/destinations", "/how-it-works", "/faq", "/about", "/partners", "/collections", "/indoor", "/blog", "/legal/terms", "/legal/privacy", "/legal/cookies", "/legal/partners"];

export type QualityBase = Awaited<ReturnType<typeof qualityBase>>;

export async function qualityBase() {
  const [products, cities, collections, rows] = await Promise.all([
    prisma.product.findMany({ select: { id: true, slug: true, sku: true, kind: true, priceGrossBeCents: true, published: true, destination: { select: { slug: true } } } }),
    prisma.destination.findMany({ select: { slug: true, countryCode: true, status: true, _count: { select: { products: { where: { published: true } } } } } }),
    prisma.collection.findMany({ select: { slug: true } }),
    prisma.seoTranslation.findMany({
      select: { id: true, locale: true, slug: true, liveSlug: true, title: true, metaTitle: true, metaDescription: true, signature: true, page: { select: { key: true, citySlug: true } } },
    }),
  ]);
  return {
    products: products.map((row) => ({ id: row.id, sku: row.sku, slug: row.slug, kind: row.kind, citySlug: row.destination.slug, priceCents: row.priceGrossBeCents, published: row.published })),
    cities: cities.map((row) => ({ slug: row.slug, countrySlug: countrySlug(row.countryCode), available: row.status === "ready" && row._count.products > 0 })),
    collections: collections.map((row) => `/collections/${row.slug}`),
    guides: rows.map(({ page, ...row }) => ({ ...row, key: page.key, citySlug: page.citySlug })),
  };
}

export async function qualityContext(
  row: { translationId: string; liveSlug: string | null; locale: GuideLocale; pageKey: string; pageType: string; citySlug: string },
  base?: QualityBase,
): Promise<QualityContext> {
  const data = base ?? (await qualityBase());
  const shop = shopLocale(row.locale);
  const posts = listBlogPosts(shop);
  const teaserPath = isTeaserLang(shop) ? [TEASER_PATH[shop]] : [];
  return {
    ...row,
    today: new Date().toISOString().slice(0, 10),
    products: data.products,
    cities: data.cities,
    guides: data.guides,
    knownPaths: new Set([...SHOP_PATHS, ...data.collections, ...teaserPath, ...posts.map((post) => `/blog/${post.slug}`)]),
    blog: (LOCALES as readonly string[]).includes(row.locale) ? posts.map((post) => ({ path: `/blog/${post.slug}`, citySlug: post.citySlug })) : [],
    teaser: showBrugesTeaser(row.locale, row.citySlug),
  };
}
