import indexJson from "@/content/blog/index.generated.json";
import type { BlogIndexEntry } from "@/lib/blog-markdown";

const INDEX = indexJson as BlogIndexEntry[];

/**
 * Language-switch target for blog URLs. Article slugs can differ per locale;
 * missing translations fall back to that language's blog index.
 */
export function blogAlternatePath(pathname: string, targetLocale: string): string {
  const article = pathname.match(/^\/blog\/([^/]+)$/);
  if (!article) return pathname;
  const current = INDEX.find((post) => post.slug === article[1]);
  if (!current) return "/blog";
  const translated = INDEX.find((post) => post.translationKey === current.translationKey && post.locale === targetLocale);
  return translated ? `/blog/${translated.slug}` : "/blog";
}
