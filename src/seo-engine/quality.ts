/** Automatic checks of one guide. Pure: everything it needs from the database comes in through QualityContext. */
import { documentLinks, documentTexts, similarity, usedImageIds, wordCount } from "./document";
import { GUIDE_LOCALES, shopLocale, type GuideLocale } from "./locales";
import type { GuideDocument } from "./schema";
import { linkAllowed, parseInline } from "./text";

export type Level = "error" | "warning" | "info";
/** `code` picks the sentence in admin/labels.ts, `values` fill its blanks. */
export type Issue = { level: Level; code: IssueCode; where?: string; values?: Record<string, string | number> };

export const ISSUE_CODES = [
  "meta-title-missing",
  "meta-title-long",
  "meta-title-duplicate",
  "meta-description-missing",
  "meta-description-length",
  "meta-description-duplicate",
  "placeholder",
  "content-thin",
  "content-similar",
  "image-hero-missing",
  "image-unknown",
  "image-file-missing",
  "image-alt-missing",
  "image-credit-missing",
  "image-small",
  "photos-few",
  "link-broken",
  "link-guide-offline",
  "translation-missing",
  "translation-not-published",
  "language-link",
  "price-typed",
  "price-unknown-product",
  "product-missing",
  "product-unknown",
  "product-offline",
  "product-other-city",
  "teaser-unavailable",
  "city-unavailable",
  "place-unknown",
  "place-far",
  "source-unknown",
  "source-old",
  "sources-missing",
  "review-due",
  "faq-few",
  "game-block-missing",
  "map-missing",
  "overlap",
  "claim",
] as const;
export type IssueCode = (typeof ISSUE_CODES)[number];

export type QualityContext = {
  /** YYYY-MM-DD */
  today: string;
  pageKey: string;
  pageType: string;
  citySlug: string;
  locale: GuideLocale;
  translationId: string;
  liveSlug: string | null;
  products: { slug: string; kind: string; citySlug: string; priceCents: number; published: boolean }[];
  cities: { slug: string; countrySlug: string; available: boolean; lat?: number; lng?: number }[];
  /** Paths without language that exist in the shop in this language, apart from games and cities. */
  knownPaths: ReadonlySet<string>;
  /** Articles of the existing blog about this city in this language. */
  blog: { path: string; citySlug?: string }[];
  /** Is there a free trial for this city in this language? */
  teaser: boolean;
  guides: {
    id: string;
    key: string;
    citySlug: string;
    locale: string;
    slug: string;
    liveSlug: string | null;
    title: string;
    metaTitle: string;
    metaDescription: string;
    signature: string;
  }[];
};

const SIMILAR = 0.35;
const SOURCE_MAX_DAYS = 180;
/** Sentences the shop must never use: reviews, visitor numbers, scarcity, tested routes. */
const CLAIMS = [
  /\b\d[\d.,]*\s*(?:tevreden|happy|satisfied|clients satisfaits|zufriedene)\b/i,
  /\b(?:nog maar|only|plus que|nur noch)\s+\d+\s+(?:beschikbaar|left|disponibles?|verf[üu]gbar)\b/i,
  /★|\b[45][.,]\d\s*(?:\/|op|out of|sur|von)\s*5\b/i,
  /\b(?:route|spel|game|jeu|spiel)\b[^.]{0,40}\b(?:getest|gewandeld door ons|tested|walked by us|test[ée]e?|getestet)\b/i,
];

function chars(value: string): number {
  return [...value].length;
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Amounts such as €9,95, 9.95 €, € 15 in cents. */
export function typedPrices(text: string): number[] {
  return [...text.matchAll(/€\s?(\d{1,3})(?:[.,](\d{2}))?|(\d{1,3})(?:[.,](\d{2}))?\s?(?:€|euros?\b)/gi)].map(
    (match) => Number(match[1] ?? match[3]) * 100 + Number(match[2] ?? match[4] ?? 0),
  );
}

export function checkGuide(doc: GuideDocument, ctx: QualityContext): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Level, code: IssueCode, where?: string, values?: Issue["values"]) => issues.push({ level, code, where, values });
  const others = ctx.guides.filter((row) => row.id !== ctx.translationId);
  const sameLocale = others.filter((row) => row.locale === ctx.locale);

  /* Metadata */
  if (!doc.metaTitle.trim()) add("error", "meta-title-missing");
  else {
    if (chars(doc.metaTitle) > 60) add("warning", "meta-title-long", undefined, { count: chars(doc.metaTitle) });
    const twin = sameLocale.find((row) => same(row.metaTitle, doc.metaTitle));
    if (twin) add("error", "meta-title-duplicate", undefined, { other: twin.slug });
  }
  if (!doc.metaDescription.trim()) add("error", "meta-description-missing");
  else {
    const length = chars(doc.metaDescription);
    if (length > 155 || length < 70) add("warning", "meta-description-length", undefined, { count: length });
    const twin = sameLocale.find((row) => same(row.metaDescription, doc.metaDescription));
    if (twin) add("error", "meta-description-duplicate", undefined, { other: twin.slug });
  }

  /* Text */
  const words = wordCount(doc);
  if (words < 700) add("warning", "content-thin", undefined, { count: words });
  const texts = documentTexts(doc);
  for (const { where, text } of texts) {
    if (/(?:^|: )…$|lorem ipsum|\bTODO\b|\[(?:…|\.\.\.)\]/.test(text)) add("error", "placeholder", where);
    if (CLAIMS.some((claim) => claim.test(text))) add("error", "claim", where);
  }

  /* Images */
  const used = usedImageIds(doc);
  if (!doc.heroImageId) add("error", "image-hero-missing");
  for (const imageId of used) {
    const image = doc.images[imageId];
    if (!image) {
      add("error", "image-unknown", imageId, { image: imageId });
      continue;
    }
    if (image.files.length === 0) add("error", "image-file-missing", imageId, { image: imageId });
    if (!image.alt.trim()) add("error", "image-alt-missing", imageId, { image: imageId });
    if (!image.credit.trim() || !image.license.trim()) add("error", "image-credit-missing", imageId, { image: imageId });
    if (imageId === doc.heroImageId && image.width > 0 && image.width < 1200) add("warning", "image-small", imageId, { image: imageId, width: image.width });
  }
  if (used.length < 3) add("warning", "photos-few", undefined, { count: used.length });

  /* Links */
  const productPaths = new Set(ctx.products.filter((row) => row.published).map((row) => `/adventures/${row.slug}`));
  const cityPaths = new Set(ctx.cities.filter((row) => row.available).flatMap((row) => [`/destinations/${row.countrySlug}/${row.slug}`, `/destinations/${row.countrySlug}`]));
  for (const { where, to } of documentLinks(doc)) {
    if (to.startsWith("guide:")) {
      const key = to.slice(6);
      const target = ctx.guides.filter((row) => row.key === key);
      if (target.length === 0) add("error", "link-broken", where, { to });
      else if (!target.some((row) => row.locale === ctx.locale && row.liveSlug)) add("info", "link-guide-offline", where, { to: key });
    } else if (to.startsWith("#")) {
      if (!doc.sections.some((section) => `#${section.id}` === to)) add("error", "link-broken", where, { to });
    } else if (to.startsWith("/")) {
      const path = to.replace(/#.*$/, "");
      const first = path.split("/")[1] ?? "";
      if ((GUIDE_LOCALES as readonly string[]).includes(first)) add("error", "language-link", where, { to });
      else if (!productPaths.has(path) && !cityPaths.has(path) && !ctx.knownPaths.has(path)) add("error", "link-broken", where, { to });
    } else {
      const own = /^https:\/\/(?:www\.)?playcityadventures\.com(\/[a-z]{2})?(?:\/|$)/i.exec(to);
      if (own) add("error", own[1] && own[1] !== `/${shopLocale(ctx.locale)}` ? "language-link" : "link-broken", where, { to });
      else if (!linkAllowed(to)) add("error", "link-broken", where, { to });
    }
  }

  /* Translations */
  const siblings = others.filter((row) => row.key === ctx.pageKey);
  for (const locale of ["nl", "en", "fr", "de"] as const) {
    if (locale === ctx.locale) continue;
    const sibling = siblings.find((row) => row.locale === locale);
    if (!sibling) add("info", "translation-missing", undefined, { language: locale });
    else if (!sibling.liveSlug) add("info", "translation-not-published", undefined, { language: locale });
  }

  /* Prices and products */
  const prices = new Map(ctx.products.map((row) => [row.priceCents, row]));
  for (const { where, text } of texts) {
    for (const part of parseInline(text)) {
      if (part.kind === "price" && !doc.products.includes(part.slug)) {
        add("error", "price-unknown-product", where, { product: part.slug });
      }
    }
    for (const cents of typedPrices(text)) {
      const product = cents % 100 === 95 ? (prices.get(cents) ?? { slug: `${ctx.citySlug}-…` }) : null;
      if (product) add("error", "price-typed", where, { price: (cents / 100).toFixed(2), product: product.slug });
    }
  }
  if (doc.products.length === 0) add("error", "product-missing");
  for (const slug of doc.products) {
    const product = ctx.products.find((row) => row.slug === slug);
    if (!product) add("error", "product-unknown", undefined, { product: slug });
    else if (!product.published) add("error", "product-offline", undefined, { product: slug });
    else if (product.citySlug !== ctx.citySlug) add("error", "product-other-city", undefined, { product: slug });
  }
  const games = doc.sections.flatMap((section) => section.blocks.filter((block) => block.type === "game"));
  if (!games.some((block) => block.variant !== "teaser")) add("warning", "game-block-missing");
  if (games.some((block) => block.variant === "teaser") && !ctx.teaser) add("info", "teaser-unavailable");

  /* City, places */
  const city = ctx.cities.find((row) => row.slug === ctx.citySlug);
  if (!city?.available) add("error", "city-unavailable", undefined, { city: ctx.citySlug });
  const placeIds = new Set(doc.places.map((place) => place.id));
  const wanted = [...doc.sections.flatMap((section) => section.blocks.flatMap((block) => (block.type === "place" ? [block.placeId] : []))), ...(doc.route?.placeIds ?? [])];
  for (const id of new Set(wanted)) if (!placeIds.has(id)) add("error", "place-unknown", undefined, { place: id });
  if (doc.places.length > 1) {
    const middle = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
    const lat = middle(doc.places.map((place) => place.lat));
    const lng = middle(doc.places.map((place) => place.lng));
    for (const place of doc.places) if (Math.abs(place.lat - lat) > 0.35 || Math.abs(place.lng - lng) > 0.5) add("error", "place-far", undefined, { place: place.name });
  }
  if (doc.places.length === 0 || !doc.sections.some((section) => section.blocks.some((block) => block.type === "map"))) add("warning", "map-missing");

  /* Sources */
  const sourceIds = new Set(doc.sources.map((source) => source.id));
  const cited = [
    ...doc.places.flatMap((place) => place.sourceIds ?? []),
    ...doc.practical.flatMap((row) => row.sourceIds ?? []),
    ...doc.sections.flatMap((section) => section.blocks.flatMap((block) => (block.type === "place" ? (block.facts ?? []).flatMap((fact) => (fact.sourceId ? [fact.sourceId] : [])) : []))),
  ];
  for (const id of new Set(cited)) if (!sourceIds.has(id)) add("error", "source-unknown", undefined, { source: id });
  if (doc.sources.length === 0) add("error", "sources-missing");
  for (const source of doc.sources) {
    const days = daysBetween(source.lastVerified, ctx.today);
    if (days > SOURCE_MAX_DAYS) add("warning", "source-old", undefined, { source: source.title, days });
  }
  if (doc.reviewBy && doc.reviewBy < ctx.today) add("warning", "review-due", undefined, { date: doc.reviewBy });
  if (doc.faqs.length < 3) add("info", "faq-few", undefined, { count: doc.faqs.length });

  /* Our own pages competing for the same search */
  if (ctx.pageType === "family-guide" || ctx.pageType === "city-guide") {
    const twin = ctx.blog.find((post) => post.citySlug === ctx.citySlug && (ctx.pageType === "city-guide" ? !/-with-kids$/.test(post.path) : /-with-kids$/.test(post.path)));
    if (twin && doc.overlap?.path !== twin.path) add("error", "overlap", undefined, { path: twin.path });
  }
  if (ctx.pageType === "treasure-hunt") {
    const game = ctx.products.find((row) => row.citySlug === ctx.citySlug && row.kind === "kids" && row.published);
    if (game && !doc.overlap) add("error", "overlap", undefined, { path: `/adventures/${game.slug}` });
  }

  return issues;
}

/** The checks that compare fingerprints; apart from checkGuide because the fingerprint is made on saving. */
export function checkSimilar(signature: string, ctx: QualityContext): Issue[] {
  return ctx.guides
    .filter((row) => row.id !== ctx.translationId && row.locale === ctx.locale)
    .map((row) => ({ row, share: similarity(signature, row.signature) }))
    .filter(({ share }) => share >= SIMILAR)
    .map(({ row, share }) => ({ level: "error" as const, code: "content-similar" as const, values: { other: row.slug, share: Math.round(share * 100) } }));
}

export function countLevels(issues: Issue[]): { errors: number; warnings: number } {
  return { errors: issues.filter((issue) => issue.level === "error").length, warnings: issues.filter((issue) => issue.level === "warning").length };
}
