import navJson from "@/content/blog/nav.generated.json";
import { teaserAlternatePath } from "@/lib/teaser";

type BlogNavEntry = { slug: string; locale: string; translationKey: string };

const INDEX = navJson as BlogNavEntry[];

/**
 * Language-switch target for blog URLs. Article slugs can differ per locale;
 * missing translations fall back to that language's blog index.
 * Uses a slim slug map so the header does not ship titles, excerpts and meta copy.
 */
export function blogAlternatePath(pathname: string, targetLocale: string): string {
  const teaser = teaserAlternatePath(pathname, targetLocale);
  if (teaser) return teaser;
  const article = pathname.match(/^\/blog\/([^/]+)$/);
  if (!article) return pathname;
  const current = INDEX.find((post) => post.slug === article[1]);
  if (!current) return "/blog";
  const translated = INDEX.find((post) => post.translationKey === current.translationKey && post.locale === targetLocale);
  return translated ? `/blog/${translated.slug}` : "/blog";
}
