import { readFile } from "node:fs/promises";
import path from "node:path";
import type { GameHighlights } from "@/content/game-highlights-types";
import { isLocale, type Locale } from "@/lib/locales";

export type { GameHighlights };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type AssetFetcher = {
  fetch(input: URL, init?: { redirect?: RequestRedirect }): Promise<Response>;
};

function highlightsPath(slug: string, locale: Locale): string {
  return `/game-highlights/${locale}/${slug}.json`;
}

function assetBinding(): AssetFetcher | null {
  try {
    // Loaded only when a request asks. The package throws outside a Worker.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getCloudflareContext } = require("@opennextjs/cloudflare") as typeof import("@opennextjs/cloudflare");
    const assets = getCloudflareContext().env.ASSETS;
    return assets ?? null;
  } catch {
    return null;
  }
}

async function fromAssets(assets: AssetFetcher, slug: string, locale: Locale): Promise<GameHighlights | null> {
  const response = await assets.fetch(new URL(highlightsPath(slug, locale), "https://assets.local"), { redirect: "manual" });
  if (!response.ok) {
    await response.body?.cancel();
    return null;
  }
  return (await response.json()) as GameHighlights;
}

async function fromDisk(slug: string, locale: Locale): Promise<GameHighlights | null> {
  const roots = [
    path.join(process.cwd(), "public", "game-highlights"),
    path.join(process.cwd(), ".open-next", "assets", "game-highlights"),
  ];
  for (const root of roots) {
    try {
      const raw = await readFile(path.join(root, locale, `${slug}.json`), "utf8");
      return JSON.parse(raw) as GameHighlights;
    } catch {
      // Try the next location: `next build` uses public/, a local Worker preview uses the OpenNext assets copy.
    }
  }
  return null;
}

/**
 * Story copy for one game in one language. On the Worker this reads a single
 * static JSON file; `next dev` and `next build` read the same file from disk.
 * The full catalogue in src/content/game-highlights.ts stays out of the Worker.
 */
export async function getGameHighlights(slug: string, locale: string): Promise<GameHighlights | null> {
  if (!isLocale(locale) || !SLUG.test(slug)) return null;
  const assets = assetBinding();
  if (assets) return fromAssets(assets, slug, locale);
  return fromDisk(slug, locale);
}
