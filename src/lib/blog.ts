import postsJson from "@/content/blog/posts.generated.json";
import { LOCALES } from "@/lib/locales";
import { absoluteUrl } from "@/lib/seo";
import type { BlogPost } from "@/lib/blog-markdown";

const POSTS = postsJson as BlogPost[];

export type { BlogFaq, BlogIndexEntry, BlogPost } from "@/lib/blog-markdown";

export function listBlogPosts(locale: string): BlogPost[] {
  return POSTS.filter((post) => post.locale === locale);
}

export function getBlogPost(locale: string, slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.locale === locale && post.slug === slug);
}

export function blogTranslations(translationKey: string): BlogPost[] {
  return POSTS.filter((post) => post.translationKey === translationKey);
}

export function blogStaticParams(): { locale: string; slug: string }[] {
  return POSTS.map((post) => ({ locale: post.locale, slug: post.slug }));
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

export function blogCoverUrl(post: Pick<BlogPost, "coverImage" | "citySlug" | "locale">, fallback: string): string {
  if (!post.coverImage) return fallback;
  if (/^https?:\/\//.test(post.coverImage)) return post.coverImage;
  return absoluteUrl(post.coverImage.startsWith("/") ? post.coverImage : `/${post.coverImage}`);
}

export function latestBlogDate(locale?: string): Date | undefined {
  const dates = POSTS.filter((post) => !locale || post.locale === locale).map((post) => post.updatedAt);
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

  const articles = POSTS.map((post) => {
    const versions = POSTS.filter((item) => item.translationKey === post.translationKey);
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
