/** What the admin pages of the module read. */
import { prisma } from "@/lib/db";
import { GUIDE_LOCALES, type GuideLocale } from "../locales";
import { isPageType, PAGE_TYPES, shownStatus, TYPES_WITH_TOPIC, type MatrixStatus, type PageType } from "../page-types";

export type GuideRow = {
  id: string;
  key: string;
  citySlug: string;
  type: PageType;
  topic: string;
  locale: GuideLocale;
  slug: string;
  liveSlug: string | null;
  title: string;
  status: MatrixStatus;
  dirty: boolean;
  errors: number;
  warnings: number;
  updatedAt: Date;
};

export async function guideRows(): Promise<GuideRow[]> {
  const today = new Date().toISOString().slice(0, 10);
  const rows = await prisma.seoTranslation.findMany({
    select: { id: true, locale: true, slug: true, liveSlug: true, title: true, status: true, dirty: true, reviewBy: true, errorCount: true, warningCount: true, updatedAt: true, page: true },
    orderBy: { updatedAt: "desc" },
  });
  return rows.flatMap((row) =>
    isPageType(row.page.type)
      ? [
          {
            id: row.id,
            key: row.page.key,
            citySlug: row.page.citySlug,
            type: row.page.type,
            topic: row.page.topic,
            locale: row.locale as GuideLocale,
            slug: row.slug,
            liveSlug: row.liveSlug,
            title: row.title,
            status: shownStatus(row, today),
            dirty: row.dirty,
            errors: row.errorCount,
            warnings: row.warningCount,
            updatedAt: row.updatedAt,
          },
        ]
      : [],
  );
}

export async function adminCities(locale: string): Promise<{ slug: string; name: string }[]> {
  const rows = await prisma.destination.findMany({ select: { slug: true, translations: { select: { locale: true, name: true } } } });
  return rows
    .map((row) => ({ slug: row.slug, name: (row.translations.find((item) => item.locale === locale) ?? row.translations.find((item) => item.locale === "en"))?.name ?? row.slug }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
}

/** Languages the shop itself has. Spanish and Italian guides are extra, so their absence is not a gap. */
const WANTED: GuideLocale[] = ["nl", "en", "fr", "de"];

export function missingTranslations(rows: GuideRow[]): { key: string; locale: GuideLocale }[] {
  return [...new Set(rows.map((row) => row.key))].flatMap((key) => WANTED.filter((locale) => !rows.some((row) => row.key === key && row.locale === locale)).map((locale) => ({ key, locale })));
}

export type MatrixLine = { type: PageType; topic: string; cells: { locale: GuideLocale; row: GuideRow | null }[] };

/** The seven kinds of guide for one city. A kind with topics gets one line per topic. */
export function cityMatrix(rows: GuideRow[], citySlug: string): MatrixLine[] {
  const mine = rows.filter((row) => row.citySlug === citySlug);
  return PAGE_TYPES.flatMap((type) => {
    const topics = [...new Set(mine.filter((row) => row.type === type).map((row) => row.topic))];
    return (topics.length > 0 ? topics : [""]).map((topic) => ({
      type,
      topic,
      cells: GUIDE_LOCALES.map((locale) => ({ locale, row: mine.find((row) => row.type === type && row.topic === topic && row.locale === locale) ?? null })),
    }));
  });
}
export const needsTopic = (type: PageType) => TYPES_WITH_TOPIC.includes(type);
