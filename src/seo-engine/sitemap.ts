import type { MetadataRoute } from "next";
import { guidePath } from "./locales";
import { replacedPaths, sitemapGuides, type SitemapGuide } from "./store";

type Entry = MetadataRoute.Sitemap[number];

export function guideEntries(base: string, guides: SitemapGuide[]): Entry[] {
  const pages = new Map<string, SitemapGuide[]>();
  for (const guide of guides) pages.set(guide.pageId, [...(pages.get(guide.pageId) ?? []), guide]);
  return guides.map((guide) => {
    const siblings = pages.get(guide.pageId)!;
    const fallback = siblings.find((row) => row.locale === "en") ?? siblings[0];
    return {
      url: `${base}${guidePath(guide.locale, guide.slug)}`,
      lastModified: guide.updatedAt,
      alternates: {
        languages: {
          ...Object.fromEntries(siblings.map((row) => [row.locale, `${base}${guidePath(row.locale, row.slug)}`])),
          "x-default": `${base}${guidePath(fallback.locale, fallback.slug)}`,
        },
      },
    };
  });
}

/** Published guides. A problem here never breaks the sitemap of the shop. */
export async function guideSitemapEntries(base: string): Promise<Entry[]> {
  try {
    return guideEntries(base, await sitemapGuides());
  } catch (error) {
    console.error("guide_sitemap", error instanceof Error ? error.message : error);
    return [];
  }
}

/** Leaves out addresses that now redirect to a guide. */
export async function withoutReplaced(base: string, entries: Entry[]): Promise<Entry[]> {
  const replaced = await replacedPaths().catch(() => new Set<string>());
  return replaced.size === 0 ? entries : entries.filter((entry) => !replaced.has(entry.url.slice(base.length)));
}
