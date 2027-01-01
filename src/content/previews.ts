// Real pages from the game files, rendered once from the A4 colour PDFs in R2 into public/previews/<game>/<lang>/<n>.webp.
// Page n plays the role in GAME_ROLES for that game, else in PAGE_ROLES.

/**
 * Bump when files under public/previews or public/og are replaced in place.
 * Those folders are cached for a week, so the query string forces browsers and
 * Cloudflare to fetch the new cover instead of a stale copy.
 */
export const ASSET_VERSION = "20270101d";

/** Append `?v=` to a preview or share-image path. Leaves other URLs unchanged. */
export function withAssetVersion(path: string): string {
  if (!path.startsWith("/previews/") && !path.startsWith("/og/")) return path;
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const queryIndex = withoutHash.indexOf("?");
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const params = new URLSearchParams(queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : "");
  params.set("v", ASSET_VERSION);
  return `${pathname}?${params.toString()}${hash}`;
}

export const PREVIEW_SETS: Record<string, Record<string, number>> = {
  "amsterdam-adult": { en: 3 },
  "amsterdam-kids": { en: 3 },
  "barcelona-adult": { en: 6 },
  "barcelona-kids": { en: 6 },
  "bruges-adult": { de: 7, en: 7, es: 7, fr: 7, it: 7, nl: 7 },
  "bruges-kids": { de: 9, en: 9, es: 9, fr: 9, it: 9, nl: 9 },
  "london-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "london-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "new-york-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "new-york-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "paris-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "paris-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "rome-adult": { de: 4, en: 4, es: 4, fr: 4, it: 4, nl: 4 },
  "rome-kids": { de: 6, en: 6, es: 6, fr: 6, it: 6, nl: 6 },
  "venice-adult": { en: 6 },
  "venice-kids": { en: 6 },
  "edinburgh-adult": { en: 6 },
  "edinburgh-kids": { en: 6 },
  // Newer booklets: three pages each (cover, route map or briefing, one stop). Pages with hints,
  // solutions, answer keys or a certificate that names an answer are never used.
  // Prague previews are A4 Premium Colour pages 1, 3 and 6 of the rebuilt English games.
  "prague-kids": { en: 3 },
  "prague-adult": { en: 3 },
  "florence-kids": { en: 3 },
  "florence-adult": { en: 3 },
  "berlin-kids": { en: 3 },
  "berlin-adult": { en: 3 },
  "porto-kids": { en: 3 },
  "porto-adult": { en: 3 },
  "lisbon-kids": { de: 7, en: 7, es: 7, fr: 7, it: 7, nl: 7, pt: 7 },
  "lisbon-adult": { de: 7, en: 7, es: 7, fr: 7, it: 7, nl: 7, pt: 7 },
};

export type PreviewKind = "kids" | "adult";

/** What each preview page shows, in order, for most games. */
export const PAGE_ROLES: Record<PreviewKind, readonly string[]> = {
  kids: ["cover", "story", "map", "stop", "tools", "certificate"],
  adult: ["cover", "brief", "map", "stop", "suspects", "certificate"],
};

/**
 * Games whose pages differ from PAGE_ROLES, checked page by page against the images.
 * The same order holds in every language a game has.
 */
export const GAME_ROLES: Record<string, readonly string[]> = {
  "bruges-kids": ["cover", "story", "map", "stop68", "stop912", "smartphone", "a4colour", "inksaver", "certificate"],
  "bruges-adult": ["cover", "brief", "map", "stop", "suspects", "smartphone", "inksaver"],
  "amsterdam-kids": ["cover", "map", "stop"],
  "amsterdam-adult": ["cover", "map", "stop"],
  "venice-kids": ["cover", "story", "map", "stop", "stop", "certificate"],
  "barcelona-adult": ["cover", "dossier", "map", "stop", "stop", "certificate"],
  "venice-adult": ["cover", "brief", "map", "stop", "stop", "certificate"],
  "edinburgh-adult": ["cover", "brief", "map", "stop", "evidence", "certificate"],
  "prague-kids": ["cover", "story", "stop"],
  "prague-adult": ["cover", "brief", "stop"],
  "florence-kids": ["cover", "map", "stop"],
  "florence-adult": ["cover", "brief", "suspects"],
  "berlin-kids": ["cover", "map", "stop"],
  "berlin-adult": ["cover", "map", "suspects"],
  "porto-kids": ["cover", "map", "stop"],
  "porto-adult": ["cover", "map", "stop"],
  "lisbon-kids": ["cover", "story", "stop68", "stop912", "smartphone", "a4colour", "inksaver"],
  "lisbon-adult": ["cover", "story", "brief", "map", "stop", "smartphone", "inksaver"],
  "rome-adult": ["cover", "map", "a4colour", "smartphone"],
};

/** The role of page `index` (0-based) of a game. */
export function pageRole(citySlug: string, kind: PreviewKind, index: number): string {
  return (GAME_ROLES[`${citySlug}-${kind}`] ?? PAGE_ROLES[kind])[index] ?? "stop";
}

export type PreviewPage = { src: string; role: string; kind: PreviewKind; lang: string };

/** Pages of one game (city + kind) in the shop language, else English, else any language the game has. */
export function previewPages(citySlug: string, kind: PreviewKind, locale: string): PreviewPage[] {
  const set = PREVIEW_SETS[`${citySlug}-${kind}`];
  if (!set) return [];
  const lang = set[locale] ? locale : set.en ? "en" : Object.keys(set)[0];
  return Array.from({ length: set[lang] }, (_, index) => ({
    src: withAssetVersion(`/previews/${citySlug}-${kind}/${lang}/${index + 1}.webp`),
    role: pageRole(citySlug, kind, index),
    kind,
    lang,
  }));
}

/** The kinds inside a product: a bundle holds both games. */
export function kindsOf(productKind: string): PreviewKind[] {
  if (productKind === "bundle") return ["kids", "adult"];
  return productKind === "adult" ? ["adult"] : ["kids"];
}

/** Covers for a product card or hero: one per game inside the product. */
export function productCovers(citySlug: string, productKind: string, locale: string): PreviewPage[] {
  return kindsOf(productKind)
    .map((kind) => previewPages(citySlug, kind, locale)[0])
    .filter((page): page is PreviewPage => Boolean(page));
}

/** The 360 px copy that sits next to every preview page, for small slots. */
export function smallSrc(src: string): string {
  return src.replace(/\.webp(?=$|\?)/, "-360.webp");
}

/** srcSet with the 360 px and 720 px copies of a preview page. */
export function previewSrcSet(src: string): string {
  return `${smallSrc(src)} 360w, ${src} 720w`;
}
