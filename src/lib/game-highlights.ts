import type { GameHighlights } from "@/content/game-highlights-types";
import { isLocale, type Locale } from "@/lib/locales";
import { readStaticJson } from "@/lib/static-asset";

export type { GameHighlights };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function highlightsPath(slug: string, locale: Locale): string {
  return `/game-highlights/${locale}/${slug}.json`;
}

/**
 * Story copy for one game in one language. On the Worker this reads a single
 * static JSON file; `next dev` and `next build` read the same file from disk.
 * The full catalogue in src/content/game-highlights.ts stays out of the Worker.
 */
export async function getGameHighlights(slug: string, locale: string): Promise<GameHighlights | null> {
  if (!isLocale(locale) || !SLUG.test(slug)) return null;
  const direct = await readStaticJson<GameHighlights>(highlightsPath(slug, locale));
  if (direct) return direct;
  return locale === "en" ? null : readStaticJson<GameHighlights>(highlightsPath(slug, "en"));
}
