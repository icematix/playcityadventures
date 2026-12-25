// Real pages from the game files, rendered once from the A4 colour PDFs in R2 into public/previews/<game>/<lang>/<n>.webp.
// Page n always plays the same role (see PAGE_ROLES); a set without a certificate simply has one page fewer.
export const PREVIEW_SETS: Record<string, Record<string, number>> = {
  "amsterdam-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "amsterdam-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "barcelona-adult": { en: 6 },
  "barcelona-kids": { en: 6 },
  "bruges-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "bruges-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "london-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "london-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "new-york-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "new-york-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "paris-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "paris-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "rome-adult": { de: 6, en: 6, fr: 6, nl: 6 },
  "rome-kids": { de: 6, en: 6, fr: 6, nl: 6 },
  "venice-adult": { en: 6 },
  "venice-kids": { en: 6 },
  "edinburgh-adult": { en: 6 },
  "edinburgh-kids": { en: 6 },
  // Newer booklets: only the cover is shown (their last pages are answer keys).
  // Prague page 1 puts the art next to a route map, so its preview is the title band plus the art at full width.
  "prague-kids": { en: 1 },
  "prague-adult": { en: 1 },
  "florence-kids": { en: 1 },
  "florence-adult": { en: 1 },
  "berlin-kids": { en: 1 },
  "berlin-adult": { en: 1 },
  "porto-kids": { en: 1 },
  "porto-adult": { en: 1 },
};

export type PreviewKind = "kids" | "adult";

export const PAGE_ROLES: Record<PreviewKind, readonly string[]> = {
  kids: ["cover", "story", "map", "stop", "tools", "certificate"],
  adult: ["cover", "brief", "map", "stop", "suspects", "certificate"],
};

export type PreviewPage = { src: string; role: string; kind: PreviewKind; lang: string };

/** Pages of one game (city + kind) in the shop language, else English, else any language the game has. */
export function previewPages(citySlug: string, kind: PreviewKind, locale: string): PreviewPage[] {
  const set = PREVIEW_SETS[`${citySlug}-${kind}`];
  if (!set) return [];
  const lang = set[locale] ? locale : set.en ? "en" : Object.keys(set)[0];
  return Array.from({ length: set[lang] }, (_, index) => ({
    src: `/previews/${citySlug}-${kind}/${lang}/${index + 1}.webp`,
    role: PAGE_ROLES[kind][index],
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
  return src.replace(/\.webp$/, "-360.webp");
}

/** srcSet with the 360 px and 720 px copies of a preview page. */
export function previewSrcSet(src: string): string {
  return `${smallSrc(src)} 360w, ${src} 720w`;
}
