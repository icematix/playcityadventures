/**
 * The guide document and the import package, version 1.0.
 * docs/seo-engine/SEO_ENGINE_SCHEMA_V1.json is generated from this file (npm run seo:schema).
 * Text fields hold plain text with a small set of marks (see text.ts). HTML is refused.
 */
import { z } from "zod";
import { GUIDE_LOCALES } from "./locales";
import { PAGE_TYPES, TYPES_WITH_TOPIC } from "./page-types";

export const SCHEMA_VERSION = "1.0";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DAY = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
/** An HTML tag, comment or entity, or a script-like address. */
const HTML = /<\s*[a-z!/?][^>]*>?|&(?:#\d+|#x[\da-f]+|[a-z]{2,8});|javascript:|data:text/i;

const noHtml = (value: string) => !HTML.test(value);
const HTML_MESSAGE = "HTML is not allowed; use plain text with **bold**, *italic* and [link](address)";

const line = (max: number, what: string) => z.string().trim().min(1).max(max).refine(noHtml, HTML_MESSAGE).describe(what);
const text = (max: number, what: string) => z.string().trim().min(1).max(max).refine(noHtml, HTML_MESSAGE).describe(what);
const id = (what: string) => z.string().regex(SLUG, "use lower-case letters, digits and hyphens").max(60).describe(what);
const day = (what: string) => z.string().regex(DAY, "use YYYY-MM-DD").describe(what);
const webUrl = (what: string) =>
  z
    .string()
    .max(500)
    .url()
    .refine((value) => /^https:\/\//i.test(value) && !/["'<>\s]/.test(value), "use a full https:// address")
    .describe(what);

export const sourceSchema = z
  .object({
    id: id("Short name, used by sourceIds elsewhere in the page"),
    title: line(200, "Name of the page or document"),
    publisher: line(120, "Organisation behind the source"),
    url: webUrl("Address of the source"),
    lastVerified: day("Day the information was read at the source"),
  })
  .strict()
  .describe("Where a fact comes from");

const sourceIds = z.array(id("A source id")).max(10).optional();
const imageId = id("An image id from images");

const textBlock = z.object({ type: z.literal("text"), text: text(6000, "Paragraphs, separated by an empty line") }).strict();
const tipBlock = z.object({ type: z.literal("tip"), title: line(90, "Title of the tip"), text: text(900, "The local tip") }).strict();
const listBlock = z
  .object({ type: z.literal("list"), ordered: z.boolean().optional(), items: z.array(text(500, "One item")).min(2).max(20) })
  .strict();
const imageBlock = z.object({ type: z.literal("image"), imageId, caption: line(220, "Caption under the photo").optional() }).strict();
const placeBlock = z
  .object({
    type: z.literal("place"),
    placeId: id("A place id from places").describe("The place this entry is about; it links to the map"),
    heading: line(90, "Heading of this recommendation"),
    text: text(3000, "What to do there and why"),
    imageId: imageId.optional(),
    tip: text(500, "One concrete tip").optional(),
    facts: z
      .array(z.object({ label: line(40, "For example Address"), value: line(220, "The fact"), sourceId: id("A source id").optional() }).strict())
      .max(8)
      .optional(),
  })
  .strict();
const mapBlock = z.object({ type: z.literal("map") }).strict();
const routeBlock = z.object({ type: z.literal("route") }).strict();
export const GAME_VARIANTS = ["featured", "kids", "adult", "bundle", "compare", "teaser", "preview"] as const;
const gameBlock = z
  .object({
    type: z.literal("game"),
    variant: z.enum(GAME_VARIANTS).describe("featured, kids, adult, bundle: one game. compare: all games. teaser: free trial. preview: real pages"),
    text: text(600, "Bridge between the article and the game").optional(),
  })
  .strict();

export const blockSchema = z.discriminatedUnion("type", [textBlock, tipBlock, listBlock, imageBlock, placeBlock, mapBlock, routeBlock, gameBlock]);
export type Block = z.infer<typeof blockSchema>;
export const BLOCK_TYPES = ["text", "place", "tip", "list", "image", "map", "route", "game"] as const;

export const sectionSchema = z
  .object({
    id: id("Anchor of the section, unique in the page"),
    heading: line(110, "H2 of the section"),
    tocLabel: line(60, "Shorter text for the table of contents").optional(),
    blocks: z.array(blockSchema).min(1).max(30),
  })
  .strict();

export const placeSchema = z
  .object({
    id: id("Short name of the place"),
    name: line(90, "Name in the language of the page"),
    lat: z.number().min(-90).max(90).describe("GPS latitude, decimal degrees"),
    lng: z.number().min(-180).max(180).describe("GPS longitude, decimal degrees"),
    note: line(160, "One line for the map").optional(),
    sourceIds,
  })
  .strict();

export const documentImageSchema = z
  .object({
    alt: line(180, "What the photo shows, in the language of the page"),
    /** Filled in on import. */
    files: z.array(z.object({ w: z.number().int().positive(), file: z.string().regex(/^[a-f0-9]{16}-\d{2,4}\.(?:webp|avif|jpg|png)$/) }).strict()).default([]),
    width: z.number().int().nonnegative().default(0),
    height: z.number().int().nonnegative().default(0),
    credit: z.string().max(200).default(""),
    license: z.string().max(80).default(""),
    licenseUrl: z.string().max(500).default(""),
    sourceUrl: z.string().max(500).default(""),
  })
  .strict();
export type DocumentImage = z.infer<typeof documentImageSchema>;

/** The fields one language of a page has in an import file. */
const translationFields = {
  slug: id("Last part of the address, in the language of the page"),
  metaTitle: line(70, "Title in Google, 60 characters at most"),
  metaDescription: line(170, "Text in Google, 155 characters at most"),
  ogTitle: line(100, "Title when shared").optional(),
  ogDescription: line(220, "Text when shared").optional(),
  kicker: line(60, "Small line above the title").optional(),
  h1: line(110, "Title of the page"),
  intro: text(900, "Two or three sentences that open the guide"),
  heroImageId: imageId.optional().describe("Overrides the hero image for this language"),
  summary: z.array(z.object({ label: line(40, "Label"), value: line(220, "Value") }).strict()).min(3).max(8).describe("At a glance"),
  sections: z.array(sectionSchema).min(3).max(16),
  practical: z
    .array(z.object({ label: line(60, "Subject"), text: text(700, "Information"), sourceIds }).strict())
    .max(12)
    .default([]),
  faqs: z.array(z.object({ q: line(160, "Question"), a: text(900, "Answer") }).strict()).max(12).default([]),
  related: z
    .array(
      z
        .object({
          label: line(110, "Link text"),
          to: z
            .string()
            .max(200)
            .regex(/^(?:guide:[a-z0-9:-]+|\/[a-z0-9/-]*)$/, "use guide:<page key> or a path without language, such as /destinations/belgium/bruges")
            .describe("guide:<page key> or a site path without the language"),
        })
        .strict(),
    )
    .max(8)
    .default([]),
};

/** What is stored per language: the translation plus everything it needs to be shown. */
export const guideDocumentSchema = z
  .object({
    ...translationFields,
    images: z.record(z.string().regex(SLUG), documentImageSchema).default({}),
    places: z.array(placeSchema).max(40).default([]),
    route: z
      .object({ placeIds: z.array(id("A place id")).min(2).max(25), text: text(900, "Explanation of the walk").optional() })
      .strict()
      .optional(),
    /** Product.slug, the first one is the featured game. */
    products: z.array(id("Product slug")).max(6).default([]),
    sources: z.array(sourceSchema).max(40).default([]),
    /** What to do about an existing page with the same search intent. */
    overlap: z
      .object({
        path: z.string().max(200).regex(/^\/[a-z0-9/-]+$/),
        decision: z.enum(["different-intent", "redirect-existing"]),
        note: z.string().max(400).default(""),
      })
      .strict()
      .optional(),
    reviewBy: z.union([z.literal(""), day("Check the facts again after this day")]).default(""),
  })
  .strict();
export type GuideDocument = z.infer<typeof guideDocumentSchema>;

/* ------------------------------------------------------------------ import */

const localized = (value: z.ZodTypeAny) =>
  z.object(Object.fromEntries(GUIDE_LOCALES.map((code) => [code, value.optional()])) as Record<string, z.ZodOptional<z.ZodTypeAny>>).strict();

const packageImageSchema = z
  .object({
    id: id("Name of the image inside the package"),
    file: z
      .string()
      .max(120)
      .regex(/^images\/[A-Za-z0-9][A-Za-z0-9._-]*\.(?:webp|avif|jpe?g|png)$/, "use images/<name>.webp, .avif, .jpg or .png")
      .optional()
      .describe("File inside the ZIP. Leave out when the image is already in the library under this id"),
    alt: localized(line(180, "What the photo shows")).describe("Alt text per language"),
    credit: line(200, "Photographer"),
    license: line(80, "For example CC BY-SA 4.0, CC0 or Own photo"),
    licenseUrl: webUrl("Text of the licence").optional(),
    sourceUrl: webUrl("Page the photo comes from").optional(),
  })
  .strict();

const packagePlaceSchema = z
  .object({
    id: id("Name of the place inside the package"),
    name: localized(line(90, "Name")).describe("Name per language"),
    lat: placeSchema.shape.lat,
    lng: placeSchema.shape.lng,
    note: localized(line(160, "One line for the map")).optional(),
    sourceIds,
  })
  .strict();

export const packageTranslationSchema = z.object(translationFields).strict();
export type PackageTranslation = z.infer<typeof packageTranslationSchema>;

export const packagePageSchema = z
  .object({
    type: z.enum(PAGE_TYPES),
    topic: id("Needed for seasonal-guide and special-interest, for example christmas").optional(),
    heroImageId: imageId,
    products: z.array(id("Product slug or id")).max(6).default([]).describe("Existing products, the featured game first"),
    route: z.object({ placeIds: z.array(id("A place id")).min(2).max(25), text: localized(text(900, "Explanation")).optional() }).strict().optional(),
    placeIds: z.array(id("A place id")).max(40).optional().describe("Places for the map. Leave out to use the places in the text and the route"),
    overlap: guideDocumentSchema.shape.overlap,
    reviewBy: day("Check the facts again after this day").optional(),
    translations: z
      .object(Object.fromEntries(GUIDE_LOCALES.map((code) => [code, packageTranslationSchema.optional()])) as Record<string, z.ZodOptional<typeof packageTranslationSchema>>)
      .strict()
      .describe("One entry per language: nl, en, fr, de, es, it"),
  })
  .strict()
  .superRefine((page, ctx) => {
    if (TYPES_WITH_TOPIC.includes(page.type) && !page.topic) ctx.addIssue({ code: "custom", path: ["topic"], message: `${page.type} needs a topic` });
    if (!TYPES_WITH_TOPIC.includes(page.type) && page.topic) ctx.addIssue({ code: "custom", path: ["topic"], message: `${page.type} has no topic` });
    if (Object.values(page.translations).every((value) => !value)) ctx.addIssue({ code: "custom", path: ["translations"], message: "add at least one language" });
  });

export const packageSchema = z
  .object({
    schemaVersion: z.literal(SCHEMA_VERSION),
    packageId: id("Name of this package, for example bruges-2026-12"),
    citySlug: id("Slug of an existing city in the shop, for example bruges"),
    note: z.string().max(500).refine(noHtml, HTML_MESSAGE).optional(),
    sources: z.array(sourceSchema).min(1).max(80),
    images: z.array(packageImageSchema).max(60).default([]),
    places: z.array(packagePlaceSchema).max(80).default([]),
    pages: z.array(packagePageSchema).min(1).max(12),
  })
  .strict();
export type GuidePackage = z.infer<typeof packageSchema>;
export type PackageImage = z.infer<typeof packageImageSchema>;

export type Problem = { path: string; message: string };

export function zodProblems(error: z.ZodError, limit = 60): Problem[] {
  return error.issues.slice(0, limit).map((issue) => ({ path: issue.path.join(".") || "(file)", message: issue.message }));
}
