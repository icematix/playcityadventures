/** Reading and writing guides. Every query of the module on its own tables is in this folder's *store files. */
import { cache } from "react";
import { prisma } from "@/lib/db";
import { textSignature } from "./document";
import { seoEngineEnabled } from "./flag";
import { GUIDE_LOCALES, isGuideLocale, type GuideLocale } from "./locales";
import { isPageType, pageKey, type PageType, type Status } from "./page-types";
import { checkGuide, checkSimilar, countLevels, type Issue } from "./quality";
import { qualityContext, type QualityBase } from "./quality-context";
import { guideDocumentSchema, type GuideDocument } from "./schema";

/** Saved versions kept per translation. */
const REVISIONS_KEPT = 40;

export function readDocument(value: unknown): GuideDocument | null {
  const parsed = guideDocumentSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

/* ------------------------------------------------------------ public side */

export type LiveSibling = { locale: GuideLocale; slug: string };
export type LiveGuide = {
  id: string;
  key: string;
  citySlug: string;
  type: PageType;
  locale: GuideLocale;
  slug: string;
  document: GuideDocument;
  publishedAt: Date;
  updatedAt: Date;
  siblings: LiveSibling[];
};

async function liveSiblings(pageId: string): Promise<LiveSibling[]> {
  const rows = await prisma.seoTranslation.findMany({ where: { pageId, liveSlug: { not: null } }, select: { locale: true, liveSlug: true } });
  return GUIDE_LOCALES.flatMap((locale) => {
    const row = rows.find((item) => item.locale === locale);
    return row?.liveSlug ? [{ locale, slug: row.liveSlug }] : [];
  });
}

export const getLiveGuide = cache(async (locale: GuideLocale, slug: string): Promise<LiveGuide | null> => {
  if (!seoEngineEnabled()) return null;
  const row = await prisma.seoTranslation.findFirst({ where: { locale, liveSlug: slug }, include: { page: true } });
  const document = readDocument(row?.live);
  if (!row || !document || !isPageType(row.page.type)) return null;
  const publishedAt = row.publishedAt ?? row.updatedAt;
  return {
    id: row.id,
    key: row.page.key,
    citySlug: row.page.citySlug,
    type: row.page.type,
    locale,
    slug,
    document,
    publishedAt,
    updatedAt: row.liveUpdatedAt ?? publishedAt,
    siblings: await liveSiblings(row.pageId),
  };
});

/**
 * Where an address without a guide should go: an old slug to the new one, and the slug of another
 * language (the shop's language menu keeps the last part of the address) to the guide in this language.
 */
export async function guideRedirect(locale: GuideLocale, slug: string): Promise<{ guide: LiveSibling } | { citySlug: string } | null> {
  if (!seoEngineEnabled()) return null;
  const old = await prisma.seoSlugHistory.findUnique({ where: { locale_slug: { locale, slug } } });
  if (old) {
    const row = await prisma.seoTranslation.findUnique({ where: { id: old.translationId }, select: { liveSlug: true } });
    if (row?.liveSlug) return { guide: { locale, slug: row.liveSlug } };
  }
  const other = await prisma.seoTranslation.findFirst({ where: { liveSlug: slug, locale: { not: locale } }, include: { page: true } });
  if (!other) return null;
  const sibling = (await liveSiblings(other.pageId)).find((row) => row.locale === locale);
  return sibling ? { guide: sibling } : { citySlug: other.page.citySlug };
}

export type GuideCard = { key: string; citySlug: string; type: string; locale: GuideLocale; slug: string; title: string; description: string; updatedAt: Date };

/** Published guides without their text, for lists and links. */
export const listLiveGuides = cache(async (locale: GuideLocale, citySlug?: string): Promise<GuideCard[]> => {
  if (!seoEngineEnabled()) return [];
  const rows = await prisma.seoTranslation.findMany({
    where: { locale, liveSlug: { not: null }, ...(citySlug ? { page: { citySlug } } : {}) },
    select: { liveSlug: true, title: true, metaDescription: true, liveUpdatedAt: true, updatedAt: true, page: { select: { key: true, citySlug: true, type: true } } },
    orderBy: { publishedAt: "asc" },
    take: 1000,
  });
  return rows.map((row) => ({
    key: row.page.key,
    citySlug: row.page.citySlug,
    type: row.page.type,
    locale,
    slug: row.liveSlug!,
    title: row.title,
    description: row.metaDescription,
    updatedAt: row.liveUpdatedAt ?? row.updatedAt,
  }));
});

export type SitemapGuide = { pageId: string; locale: GuideLocale; slug: string; updatedAt: Date };

export async function sitemapGuides(): Promise<SitemapGuide[]> {
  if (!seoEngineEnabled()) return [];
  const rows = await prisma.seoTranslation.findMany({
    where: { liveSlug: { not: null } },
    select: { pageId: true, locale: true, liveSlug: true, liveUpdatedAt: true, updatedAt: true },
    orderBy: [{ pageId: "asc" }, { locale: "asc" }],
  });
  return rows.flatMap((row) => (isGuideLocale(row.locale) ? [{ pageId: row.pageId, locale: row.locale, slug: row.liveSlug!, updatedAt: row.liveUpdatedAt ?? row.updatedAt }] : []));
}

/** The published guide that took over an existing page, chosen by the admin per guide. */
export async function guideReplacing(locale: string, path: string): Promise<LiveSibling | null> {
  if (!seoEngineEnabled() || !isGuideLocale(locale)) return null;
  const row = await prisma.seoTranslation.findFirst({ where: { locale, replacesPath: path, liveSlug: { not: null } }, select: { liveSlug: true } });
  return row?.liveSlug ? { locale, slug: row.liveSlug } : null;
}

export async function replacedPaths(): Promise<Set<string>> {
  if (!seoEngineEnabled()) return new Set();
  const rows = await prisma.seoTranslation.findMany({ where: { liveSlug: { not: null }, replacesPath: { not: "" } }, select: { locale: true, replacesPath: true } });
  return new Set(rows.map((row) => `/${row.locale}${row.replacesPath}`));
}

/* ------------------------------------------------------------- admin side */

export class GuideError extends Error {
  constructor(
    public code: "not_found" | "slug_taken" | "exists" | "invalid" | "blocked" | "published" | "conflict" | "city",
    public status = 400,
    public details?: unknown,
  ) {
    super(code);
  }
}

export async function getTranslation(id: string) {
  const row = await prisma.seoTranslation.findUnique({ where: { id }, include: { page: true } });
  if (!row || !isGuideLocale(row.locale) || !isPageType(row.page.type)) return null;
  return { ...row, locale: row.locale as GuideLocale, page: { ...row.page, type: row.page.type as PageType } };
}
type TranslationRow = NonNullable<Awaited<ReturnType<typeof getTranslation>>>;

/** Runs every check on a document. Passing `base` avoids loading the shop data again for each page of a batch. */
export async function inspect(row: { id: string; locale: GuideLocale; liveSlug: string | null; page: { key: string; type: string; citySlug: string } }, doc: GuideDocument, base?: QualityBase): Promise<{ issues: Issue[]; signature: string }> {
  const ctx = await qualityContext({ translationId: row.id, liveSlug: row.liveSlug, locale: row.locale, pageKey: row.page.key, pageType: row.page.type, citySlug: row.page.citySlug }, base);
  const signature = textSignature(doc);
  return { issues: [...checkGuide(doc, ctx), ...checkSimilar(signature, ctx)], signature };
}

/** The columns that mirror the document, so lists and checks do not have to open it. */
function mirror(doc: GuideDocument, issues: Issue[], signature: string) {
  const { errors, warnings } = countLevels(issues);
  return {
    slug: doc.slug,
    title: doc.h1,
    metaTitle: doc.metaTitle,
    metaDescription: doc.metaDescription,
    draft: doc,
    signature,
    quality: issues,
    errorCount: errors,
    warningCount: warnings,
    reviewBy: doc.reviewBy,
    updatedAt: new Date(),
  };
}

async function addRevision(input: { translationId: string; action: string; status: string; document: GuideDocument; note?: string; importId?: string | null }) {
  await prisma.seoRevision.create({ data: { ...input, note: input.note ?? "", importId: input.importId ?? null } });
  const old = await prisma.seoRevision.findMany({ where: { translationId: input.translationId }, orderBy: { createdAt: "desc" }, skip: REVISIONS_KEPT, select: { id: true } });
  if (old.length > 0) await prisma.seoRevision.deleteMany({ where: { id: { in: old.map((row) => row.id) } } });
}

async function assertSlugFree(locale: string, slug: string, id: string) {
  const [taken, history] = await Promise.all([
    prisma.seoTranslation.findFirst({ where: { locale, OR: [{ slug }, { liveSlug: slug }], NOT: { id } }, select: { id: true } }),
    prisma.seoSlugHistory.findUnique({ where: { locale_slug: { locale, slug } } }),
  ]);
  if (taken || (history && history.translationId !== id)) throw new GuideError("slug_taken", 409);
}

export async function ensurePage(citySlug: string, type: PageType, topic: string) {
  const city = await prisma.destination.findUnique({ where: { slug: citySlug }, select: { slug: true } });
  if (!city) throw new GuideError("city", 400);
  const key = pageKey(citySlug, type, topic);
  return (await prisma.seoPage.findUnique({ where: { key } })) ?? prisma.seoPage.create({ data: { key, citySlug, type, topic } });
}

export async function createTranslation(input: {
  citySlug: string;
  type: PageType;
  topic: string;
  locale: GuideLocale;
  document: GuideDocument;
  action?: string;
  importId?: string;
  base?: QualityBase;
}): Promise<string> {
  const page = await ensurePage(input.citySlug, input.type, input.topic);
  if (await prisma.seoTranslation.findUnique({ where: { pageId_locale: { pageId: page.id, locale: input.locale } }, select: { id: true } })) throw new GuideError("exists", 409);
  await assertSlugFree(input.locale, input.document.slug, "");
  const { issues, signature } = await inspect({ id: "", locale: input.locale, liveSlug: null, page }, input.document, input.base);
  const row = await prisma.seoTranslation.create({
    data: { pageId: page.id, locale: input.locale, status: "draft", importId: input.importId ?? null, ...mirror(input.document, issues, signature) },
  });
  await addRevision({ translationId: row.id, action: input.action ?? "save", status: "draft", document: input.document, importId: input.importId });
  return row.id;
}

/** Saves the working copy. What visitors see only changes by publishing. */
export async function saveDraft(id: string, input: unknown, options: { action?: string; note?: string; importId?: string; expected?: string; base?: QualityBase } = {}) {
  const row = await getTranslation(id);
  if (!row) throw new GuideError("not_found", 404);
  // Two people in the same guide: the second one gets a message instead of overwriting the first.
  if (options.expected && row.updatedAt.toISOString() !== options.expected) throw new GuideError("conflict", 409);
  const parsed = guideDocumentSchema.safeParse(input);
  if (!parsed.success) throw new GuideError("invalid", 400, parsed.error.issues.slice(0, 30).map((issue) => ({ path: issue.path.join("."), message: issue.message })));
  const doc = parsed.data;
  if (doc.slug !== row.slug) await assertSlugFree(row.locale, doc.slug, id);
  const { issues, signature } = await inspect(row, doc, options.base);
  // An edited page has to be looked at again before it counts as approved.
  const status = row.status === "approved" || row.status === "review" ? "draft" : row.status;
  const data = mirror(doc, issues, signature);
  await prisma.seoTranslation.update({ where: { id }, data: { ...data, status, dirty: row.liveSlug !== null, ...(options.importId ? { importId: options.importId } : {}) } });
  await addRevision({ translationId: id, action: options.action ?? "save", status, document: doc, note: options.note, importId: options.importId });
  return { issues, status, updatedAt: data.updatedAt.toISOString() };
}

export async function setStatus(id: string, status: Status) {
  const row = await getTranslation(id);
  if (!row) throw new GuideError("not_found", 404);
  if (status === "published" || (row.liveSlug && status !== "update" && status !== "review" && status !== "approved")) throw new GuideError("invalid", 400);
  if (!row.liveSlug && status === "update") throw new GuideError("invalid", 400);
  await prisma.seoTranslation.update({ where: { id }, data: { status, updatedAt: new Date() } });
}

/** Puts the working copy online. Refuses as long as the quality check finds errors. */
export async function publish(id: string) {
  const row = await getTranslation(id);
  if (!row) throw new GuideError("not_found", 404);
  const doc = readDocument(row.draft);
  if (!doc) throw new GuideError("invalid", 400);
  const { issues, signature } = await inspect(row, doc);
  const errors = issues.filter((issue) => issue.level === "error");
  await prisma.seoTranslation.update({ where: { id }, data: { quality: issues, ...(({ errors: errorCount, warnings }) => ({ errorCount, warningCount: warnings }))(countLevels(issues)) } });
  if (errors.length > 0) throw new GuideError("blocked", 409, errors);
  if (row.status !== "approved" && row.status !== "published" && row.status !== "update") throw new GuideError("blocked", 409, []);
  const now = new Date();
  if (row.liveSlug && row.liveSlug !== doc.slug) {
    await prisma.seoSlugHistory.upsert({
      where: { locale_slug: { locale: row.locale, slug: row.liveSlug } },
      create: { locale: row.locale, slug: row.liveSlug, translationId: id },
      update: { translationId: id },
    });
  }
  await prisma.seoSlugHistory.deleteMany({ where: { locale: row.locale, slug: doc.slug } });
  await prisma.seoTranslation.update({
    where: { id },
    data: {
      ...mirror(doc, issues, signature),
      live: doc,
      liveSlug: doc.slug,
      status: "published",
      dirty: false,
      replacesPath: doc.overlap?.decision === "redirect-existing" ? doc.overlap.path : "",
      publishedAt: row.publishedAt ?? now,
      liveUpdatedAt: now,
    },
  });
  await addRevision({ translationId: id, action: "publish", status: "published", document: doc });
}

export async function unpublish(id: string) {
  const row = await getTranslation(id);
  if (!row) throw new GuideError("not_found", 404);
  const doc = readDocument(row.draft);
  await prisma.seoTranslation.update({ where: { id }, data: { liveSlug: null, status: "draft", dirty: false, replacesPath: "", updatedAt: new Date() } });
  if (doc) await addRevision({ translationId: id, action: "unpublish", status: "draft", document: doc });
}

export async function restoreRevision(id: string, revisionId: string) {
  const revision = await prisma.seoRevision.findUnique({ where: { id: revisionId } });
  if (!revision || revision.translationId !== id) throw new GuideError("not_found", 404);
  return saveDraft(id, revision.document, { action: "restore", note: revision.createdAt.toISOString() });
}

/** Only a guide that is not online can be deleted. */
export async function deleteTranslation(id: string) {
  const row = await getTranslation(id);
  if (!row) throw new GuideError("not_found", 404);
  if (row.liveSlug) throw new GuideError("published", 409);
  await prisma.seoRevision.deleteMany({ where: { translationId: id } });
  await prisma.seoSlugHistory.deleteMany({ where: { translationId: id } });
  await prisma.seoTranslation.delete({ where: { id } });
  if ((await prisma.seoTranslation.count({ where: { pageId: row.pageId } })) === 0) await prisma.seoPage.delete({ where: { id: row.pageId } });
}

export async function recheck(row: TranslationRow, base?: QualityBase): Promise<Issue[]> {
  const doc = readDocument(row.draft);
  if (!doc) return [];
  const { issues, signature } = await inspect(row, doc, base);
  const { errors, warnings } = countLevels(issues);
  await prisma.seoTranslation.update({ where: { id: row.id }, data: { quality: issues, signature, errorCount: errors, warningCount: warnings } });
  return issues;
}
