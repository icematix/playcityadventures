import Link from "next/link";
import { Empty, Panel } from "@/components/admin-ui";
import { prisma } from "@/lib/db";
import { IssueList } from "@/seo-engine/admin/editor";
import { issueText } from "@/seo-engine/admin/labels";
import { RecheckAll } from "@/seo-engine/admin/list-actions";
import { guideRows } from "@/seo-engine/admin/queries";
import { guideAdmin, Shell, StatusMark } from "@/seo-engine/admin/shell";
import { GUIDE_LOCALE_NAME } from "@/seo-engine/locales";
import type { Issue } from "@/seo-engine/quality";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = await guideAdmin(locale);
  if (!l) return null;
  const [rows, stored] = await Promise.all([guideRows(), prisma.seoTranslation.findMany({ select: { id: true, quality: true } })]);
  const quality = new Map(stored.map((row) => [row.id, (Array.isArray(row.quality) ? row.quality : []) as unknown as Issue[]]));
  const sorted = [...rows].sort((a, b) => b.errors - a.errors || b.warnings - a.warnings);
  return (
    <Shell locale={locale} l={l} tab="quality">
      <RecheckAll l={l} ids={rows.map((row) => row.id)} />
      {rows.length === 0 ? <Empty>{l.empty}</Empty> : null}
      {sorted.map((row) => (
        <Panel key={row.id} title={row.title} action={<StatusMark status={row.status} l={l} />}>
          <p className="text-sm text-ink/70">
            {GUIDE_LOCALE_NAME[row.locale]} · {row.errors} {l.errors}, {row.warnings} {l.warnings} ·{" "}
            <Link href={`/${locale}/admin/guides/pages/${row.id}`} prefetch={false} className="font-semibold text-sea underline underline-offset-4">
              {l.edit}
            </Link>
          </p>
          {quality.get(row.id)?.length ? <IssueList l={l} issues={quality.get(row.id)!.map((issue) => ({ level: issue.level, where: issue.where, text: issueText(locale, issue.code, issue.values) }))} /> : <p className="mt-2 text-sm">{l.qualityOk}</p>}
        </Panel>
      ))}
    </Shell>
  );
}
