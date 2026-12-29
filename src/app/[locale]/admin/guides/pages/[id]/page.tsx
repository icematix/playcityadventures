import Link from "next/link";
import { notFound } from "next/navigation";
import { listProducts } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { GuideEditor } from "@/seo-engine/admin/editor";
import { issueText } from "@/seo-engine/admin/labels";
import { adminCities } from "@/seo-engine/admin/queries";
import { guideAdmin, Shell, StatusMark, tabPath } from "@/seo-engine/admin/shell";
import { storedImages } from "@/seo-engine/image-store";
import { GUIDE_LOCALE_NAME, guidePath, guidePreviewPath } from "@/seo-engine/locales";
import { shownStatus, type Status } from "@/seo-engine/page-types";
import type { Issue } from "@/seo-engine/quality";
import { getTranslation, readDocument } from "@/seo-engine/store";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const l = await guideAdmin(locale);
  if (!l) return null;
  const row = await getTranslation(id);
  const document = readDocument(row?.draft);
  if (!row || !document) notFound();
  const [products, library, revisions, cities] = await Promise.all([
    listProducts(locale),
    storedImages(row.page.citySlug),
    prisma.seoRevision.findMany({ where: { translationId: id }, orderBy: { createdAt: "desc" }, take: 25, select: { id: true, action: true, createdAt: true } }),
    adminCities(locale),
  ]);
  const when = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Brussels" });
  const issues = (Array.isArray(row.quality) ? row.quality : []) as unknown as Issue[];
  return (
    <Shell locale={locale} l={l} tab="pages">
      <div>
        <h3 className="font-serif text-2xl font-semibold">{row.title}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-ink/70">
          <StatusMark status={shownStatus(row, new Date().toISOString().slice(0, 10))} l={l} />
          {cities.find((city) => city.slug === row.page.citySlug)?.name} · {l.typeName[row.page.type]} · {GUIDE_LOCALE_NAME[row.locale]}
          {row.dirty ? ` · ${l.dirty}` : ""}
          <Link href={`${tabPath(locale, "matrix")}?city=${row.page.citySlug}`} prefetch={false} className="font-semibold text-sea underline underline-offset-4">
            {l.tabs.matrix}
          </Link>
        </p>
      </div>
      <GuideEditor
        l={l}
        id={id}
        citySlug={row.page.citySlug}
        initial={document}
        updatedAt={row.updatedAt.toISOString()}
        status={row.status as Status}
        live={row.liveSlug ? { path: guidePath(row.locale, row.liveSlug) } : null}
        dirty={row.dirty}
        previewPath={guidePreviewPath(row.locale, id)}
        publicPath={absoluteUrl(guidePath(row.locale, row.slug))}
        issues={issues.map((issue) => ({ level: issue.level, where: issue.where, text: issueText(locale, issue.code, issue.values) }))}
        products={products.filter((product) => product.destinationSlug === row.page.citySlug).map((product) => ({ slug: product.slug, name: product.name }))}
        library={[...library.values()].map(({ ref, files, width, height, credit, license, licenseUrl, sourceUrl }) => ({ ref, files, width, height, credit, license, licenseUrl, sourceUrl }))}
        revisions={revisions.map((revision) => ({ id: revision.id, action: revision.action, when: when.format(revision.createdAt) }))}
        listPath={tabPath(locale, "pages")}
      />
    </Shell>
  );
}
