/** Import packages: check, preview, apply and undo. Nothing is published by an import. */
import { prisma } from "@/lib/db";
import { storedImages } from "./image-store";
import { isGuideLocale, type GuideLocale } from "./locales";
import { isPageType } from "./page-types";
import { buildGuides, exportPackage, packageProblems, parsePackage, type BuiltGuide, type StoredImage } from "./package-build";
import { countLevels, type Issue } from "./quality";
import { qualityBase, type QualityBase } from "./quality-context";
import { guideDocumentSchema, type GuideDocument, type Problem } from "./schema";
import { createTranslation, GuideError, inspect, readDocument, saveDraft } from "./store";

export type PlannedChange = {
  key: string;
  locale: GuideLocale;
  slug: string;
  title: string;
  /** create: new. update: exists and differs. same: nothing to do. */
  action: "create" | "update" | "same";
  /** The existing guide is online. The import changes its working copy only. */
  published: boolean;
  /** Changed by hand after the last import: overwriting would lose that work. */
  editedByHand: boolean;
  changed: string[];
  issues: Issue[];
  errors: number;
  warnings: number;
};
export type ImportPlan = { problems: Problem[]; packageId: string; citySlug: string; changes: PlannedChange[]; missingImages: string[] };

const stable = (value: unknown): string =>
  JSON.stringify(value, (_key, item) => (item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b))) : item));

function changedFields(before: GuideDocument | null, after: GuideDocument): string[] {
  if (!before) return [];
  return (Object.keys(guideDocumentSchema.shape) as (keyof GuideDocument)[]).filter((name) => stable(before[name] ?? null) !== stable(after[name] ?? null));
}

async function prepare(input: unknown, uploaded: ReadonlySet<string>) {
  const { data: pkg, problems } = parsePackage(input);
  if (!pkg) return { problems, pkg: null, built: [] as BuiltGuide[], base: null as QualityBase | null, stored: new Map<string, StoredImage>() };
  const [base, stored] = await Promise.all([qualityBase(), storedImages(pkg.citySlug)]);
  const found: Problem[] = base.cities.some((row) => row.slug === pkg.citySlug) ? [] : [{ path: "citySlug", message: `the city "${pkg.citySlug}" does not exist in the shop` }];
  found.push(...packageProblems(pkg, new Set([...stored.keys(), ...uploaded]), base.products));
  if (found.length > 0) return { problems: found, pkg, built: [], base, stored };
  return { problems: [], pkg, built: buildGuides(pkg, stored, base.products), base, stored };
}

const existingRow = (key: string, locale: string) => prisma.seoTranslation.findFirst({ where: { locale, page: { key } }, include: { revisions: { orderBy: { createdAt: "desc" }, take: 1, select: { action: true } } } });

/** What the browser needs to check a whole package itself before sending it guide by guide. */
export async function importContext(citySlug: string) {
  const [base, stored] = await Promise.all([qualityBase(), storedImages(citySlug)]);
  return {
    cityExists: base.cities.some((row) => row.slug === citySlug),
    products: base.products.map(({ id, slug, sku, citySlug: city }) => ({ id, slug, sku, citySlug: city })),
    images: [...stored.keys()],
  };
}

export type PackageGuide = { key: string; locale: string; slug: string };

/**
 * Everything the admin sees before anything is written. `uploaded` names the images in the ZIP and
 * `together` the other guides of the same package, which may be linked to before they exist.
 */
export async function planImport(input: unknown, uploaded: string[] = [], together: PackageGuide[] = []): Promise<ImportPlan> {
  const { problems, pkg, built, base, stored } = await prepare(input, new Set(uploaded));
  const plan: ImportPlan = { problems, packageId: pkg?.packageId ?? "", citySlug: pkg?.citySlug ?? "", changes: [], missingImages: pkg ? pkg.images.filter((row) => !stored.has(row.id)).map((row) => row.id) : [] };
  if (!pkg || !base) return plan;
  const slugs = new Map<string, string>();
  for (const guide of built) {
    const mine = `${guide.locale}/${guide.slug}`;
    if (slugs.has(mine)) plan.problems.push({ path: guide.key, message: `the slug ${mine} is used by two pages in the package` });
    slugs.set(mine, guide.key);
    const taken = base.guides.find((row) => row.locale === guide.locale && row.key !== guide.key && (row.slug === guide.slug || row.liveSlug === guide.slug));
    if (taken) plan.problems.push({ path: guide.key, message: `the slug ${mine} already belongs to ${taken.key}` });
    const row = await existingRow(guide.key, guide.locale);
    const changed = changedFields(readDocument(row?.draft), guide.document);
    const [type] = guide.key.split(":").slice(1);
    // Guides that arrive together may link to each other.
    const blank = { citySlug: pkg.citySlug, liveSlug: null, title: "", metaTitle: "", metaDescription: "", signature: "" };
    const known = [
      ...built.map((other) => ({ ...blank, id: `new:${other.key}:${other.locale}`, key: other.key, locale: other.locale as string, slug: other.slug, metaTitle: other.document.metaTitle, metaDescription: other.document.metaDescription })),
      ...together.filter((other) => !built.some((item) => item.key === other.key && item.locale === other.locale)).map((other) => ({ ...blank, ...other, id: `new:${other.key}:${other.locale}` })),
    ];
    const others = base.guides.filter((item) => !known.some((other) => other.key === item.key && other.locale === item.locale) || (item.key !== guide.key && item.liveSlug));
    const { issues } = await inspect({ id: `new:${guide.key}:${guide.locale}`, locale: guide.locale, liveSlug: row?.liveSlug ?? null, page: { key: guide.key, type, citySlug: pkg.citySlug } }, guide.document, { ...base, guides: [...others, ...known] });
    // The files of a ZIP are stored at the moment of importing.
    const shown = issues.filter((issue) => !(issue.code === "image-file-missing" && uploaded.includes(String(issue.values?.image))));
    const { errors, warnings } = countLevels(shown);
    plan.changes.push({
      key: guide.key,
      locale: guide.locale,
      slug: guide.slug,
      title: guide.document.h1,
      action: !row ? "create" : changed.length > 0 ? "update" : "same",
      published: Boolean(row?.liveSlug),
      editedByHand: Boolean(row && row.revisions[0] && !["import", "publish", "unpublish"].includes(row.revisions[0].action)),
      changed,
      issues: shown,
      errors,
      warnings,
    });
  }
  return plan;
}

type DoneItem = { key: string; locale: string; slug: string; id: string; action: "created" | "updated" | "skipped" | "same" };
type UndoItem = { id: string; created: boolean; document?: GuideDocument; slug?: string; status?: string; dirty?: boolean };

/**
 * Writes the package as concepts. Existing guides are only touched when their name is in `overwrite`
 * ("bruges:family-guide/nl"); a published guide keeps showing its published text. The browser sends
 * one guide at a time with the same importId, so a large package stays within the limits of the server.
 */
export async function applyImport(input: unknown, options: { overwrite: string[]; filename: string; importId?: string }) {
  const { problems, pkg, built, base } = await prepare(input, new Set());
  if (problems.length > 0 || !pkg || !base) throw new GuideError("invalid", 400, problems);
  const earlier = options.importId ? await prisma.seoImport.findUnique({ where: { id: options.importId } }) : null;
  if (options.importId && (!earlier || earlier.packageId !== pkg.packageId || earlier.status === "rolled_back")) throw new GuideError("conflict", 409);
  const { undo, done } = (earlier?.summary ?? { undo: [], done: [] }) as unknown as { undo: UndoItem[]; done: DoneItem[] };
  const record =
    earlier ??
    (await prisma.seoImport.create({
      data: { packageId: pkg.packageId, citySlug: pkg.citySlug, filename: options.filename.slice(0, 160), status: "applying", summary: { done: [], undo: [] } },
    }));
  const before = done.length;
  // Written after each guide, so an import that stops halfway can still be undone.
  const note = (status: string) => prisma.seoImport.update({ where: { id: record.id }, data: { status, summary: JSON.parse(JSON.stringify({ done, undo })) } });
  for (const guide of built) {
    const name = `${guide.key}/${guide.locale}`;
    const row = await existingRow(guide.key, guide.locale);
    if (!row) {
      const id = await createTranslation({ citySlug: pkg.citySlug, type: guide.type, topic: guide.topic, locale: guide.locale, document: guide.document, action: "import", importId: record.id, base });
      undo.push({ id, created: true });
      done.push({ key: guide.key, locale: guide.locale, slug: guide.slug, id, action: "created" });
    } else if (stable(readDocument(row.draft)) === stable(guide.document)) {
      done.push({ key: guide.key, locale: guide.locale, slug: guide.slug, id: row.id, action: "same" });
    } else if (!options.overwrite.includes(name)) {
      done.push({ key: guide.key, locale: guide.locale, slug: guide.slug, id: row.id, action: "skipped" });
    } else {
      undo.push({ id: row.id, created: false, document: readDocument(row.draft) ?? undefined, status: row.status, dirty: row.dirty });
      await note("applying");
      await saveDraft(row.id, guide.document, { action: "import", importId: record.id, base });
      done.push({ key: guide.key, locale: guide.locale, slug: guide.slug, id: row.id, action: "updated" });
    }
    await note("applying");
  }
  await note("applied");
  return { importId: record.id, done: done.slice(before) };
}

/**
 * Undoes one import: new concepts disappear, changed concepts get their earlier text back.
 * Guides that were edited or published after the import are left alone and reported.
 */
export async function rollbackImport(importId: string) {
  const record = await prisma.seoImport.findUnique({ where: { id: importId } });
  if (!record) throw new GuideError("not_found", 404);
  if (record.status === "rolled_back") throw new GuideError("conflict", 409);
  const { undo, done } = record.summary as unknown as { undo: UndoItem[]; done: DoneItem[] };
  const kept: string[] = [];
  let removed = 0;
  let restored = 0;
  for (const item of undo) {
    const row = await prisma.seoTranslation.findUnique({ where: { id: item.id }, include: { revisions: { orderBy: { createdAt: "desc" }, take: 1 } } });
    if (!row) continue;
    const label = done.find((entry) => entry.id === item.id);
    if (row.revisions[0]?.importId !== importId || (item.created && row.liveSlug)) {
      kept.push(label ? `${label.key}/${label.locale}` : item.id);
      continue;
    }
    if (item.created) {
      await prisma.seoRevision.deleteMany({ where: { translationId: row.id } });
      await prisma.seoTranslation.delete({ where: { id: row.id } });
      if ((await prisma.seoTranslation.count({ where: { pageId: row.pageId } })) === 0) await prisma.seoPage.delete({ where: { id: row.pageId } });
      removed += 1;
    } else if (item.document) {
      await saveDraft(row.id, item.document, { action: "restore", note: `import ${importId}` });
      await prisma.seoTranslation.update({ where: { id: row.id }, data: { status: item.status ?? "draft", dirty: item.dirty ?? false } });
      restored += 1;
    }
  }
  await prisma.seoImport.update({ where: { id: importId }, data: { status: "rolled_back", rolledBackAt: new Date() } });
  return { removed, restored, kept };
}


/** All guides of a city as they are in the admin (the working copies), or null when there are none. */
export async function exportCity(citySlug: string) {
  const rows = await prisma.seoTranslation.findMany({ where: { page: { citySlug } }, include: { page: true }, orderBy: [{ pageId: "asc" }, { locale: "asc" }] });
  const guides = rows.flatMap((row) => {
    const document = readDocument(row.draft);
    return document && isPageType(row.page.type) && isGuideLocale(row.locale) ? [{ type: row.page.type, topic: row.page.topic, locale: row.locale, document }] : [];
  });
  if (guides.length === 0) return null;
  return exportPackage({ packageId: `${citySlug}-export-${new Date().toISOString().slice(0, 10)}`, citySlug, guides });
}
