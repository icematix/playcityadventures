import { cache } from "react";
import indexJson from "@/content/blog/index.generated.json";
import { withAssetVersion } from "@/content/previews";
import { LOCALES } from "@/lib/locales";
import { absoluteUrl } from "@/lib/seo";
import { readStaticJson } from "@/lib/static-asset";
import type { BlogIndexEntry, BlogPost } from "@/lib/blog-markdown";

const INDEX = indexJson as BlogIndexEntry[];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type { BlogFaq, BlogIndexEntry, BlogPost } from "@/lib/blog-markdown";

export function listBlogPosts(locale: string): BlogIndexEntry[] {
  return INDEX.filter((post) => post.locale === locale);
}

export function getBlogIndexEntry(locale: string, slug: string): BlogIndexEntry | undefined {
  return INDEX.find((post) => post.locale === locale && post.slug === slug);
}

export function blogTranslations(translationKey: string): BlogIndexEntry[] {
  return INDEX.filter((post) => post.translationKey === translationKey);
}

export function blogStaticParams(): { locale: string; slug: string }[] {
  return INDEX.map((post) => ({ locale: post.locale, slug: post.slug }));
}

/** hreflang map for one article: only locales that actually have this translationKey. */
export function blogArticleLanguages(translationKey: string): Record<string, string> {
  const versions = blogTranslations(translationKey);
  const languages: Record<string, string> = {};
  for (const post of versions) {
    languages[post.locale] = absoluteUrl(`/${post.locale}/blog/${post.slug}`);
  }
  const fallback = versions.find((post) => post.locale === "en") ?? versions[0];
  if (fallback) languages["x-default"] = absoluteUrl(`/${fallback.locale}/blog/${fallback.slug}`);
  return languages;
}

export function blogIndexLanguages(): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((code) => [code, absoluteUrl(`/${code}/blog`)])),
    "x-default": absoluteUrl("/en/blog"),
  };
}

export function blogCoverUrl(post: Pick<BlogIndexEntry, "coverImage" | "citySlug" | "locale">, fallback: string): string {
  if (!post.coverImage) return fallback;
  if (/^https?:\/\//.test(post.coverImage)) return post.coverImage;
  const path = post.coverImage.startsWith("/") ? post.coverImage : `/${post.coverImage}`;
  return absoluteUrl(withAssetVersion(path));
}

export function latestBlogDate(locale?: string): Date | undefined {
  const dates = INDEX.filter((post) => !locale || post.locale === locale).map((post) => post.updatedAt);
  if (dates.length === 0) return undefined;
  return new Date(`${dates.sort().at(-1)}T00:00:00.000Z`);
}

export function blogSitemapEntries(base: string): {
  url: string;
  lastModified: Date;
  alternates: { languages: Record<string, string> };
}[] {
  const indexLast = latestBlogDate() ?? new Date("2026-12-20T00:00:00.000Z");
  const indexes = LOCALES.map((locale) => ({
    url: `${base}/${locale}/blog`,
    lastModified: latestBlogDate(locale) ?? indexLast,
    alternates: {
      languages: {
        ...Object.fromEntries(LOCALES.map((code) => [code, `${base}/${code}/blog`])),
        "x-default": `${base}/en/blog`,
      },
    },
  }));

  const articles = INDEX.map((post) => {
    const versions = INDEX.filter((item) => item.translationKey === post.translationKey);
    const fallback = versions.find((item) => item.locale === "en") ?? versions[0];
    return {
      url: `${base}/${post.locale}/blog/${post.slug}`,
      lastModified: new Date(`${post.updatedAt}T00:00:00.000Z`),
      alternates: {
        languages: {
          ...Object.fromEntries(versions.map((item) => [item.locale, `${base}/${item.locale}/blog/${item.slug}`])),
          "x-default": `${base}/${fallback.locale}/blog/${fallback.slug}`,
        },
      },
    };
  });

  return [...indexes, ...articles];
}

function blogPostPath(locale: string, slug: string): string {
  return `/blog-posts/${locale}/${slug}.json`;
}

/**
 * Full article (HTML + FAQs) for one locale and slug. The Worker loads a single
 * static JSON file; cart, checkout and every other route never parse the catalogue.
 */
export const getBlogPost = cache(async (locale: string, slug: string): Promise<BlogPost | undefined> => {
  if (!SLUG.test(slug) || !getBlogIndexEntry(locale, slug)) return undefined;
  const post = await readStaticJson<BlogPost>(blogPostPath(locale, slug));
  return post ?? undefined;
});
