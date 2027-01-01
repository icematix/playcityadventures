import { Empty, Panel } from "@/components/admin-ui";
import { prisma } from "@/lib/db";
import { ExportButton, Importer, RollbackButton } from "@/seo-engine/admin/importer";
import { adminCities, guideRows } from "@/seo-engine/admin/queries";
import { guideAdmin, Shell } from "@/seo-engine/admin/shell";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = await guideAdmin(locale);
  if (!l) return null;
  const [imports, rows, cities] = await Promise.all([prisma.seoImport.findMany({ orderBy: { createdAt: "desc" }, take: 20 }), guideRows(), adminCities(locale)]);
  const when = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Brussels" });
  const used = new Set(rows.map((row) => row.citySlug));
  return (
    <Shell locale={locale} l={l} tab="import">
      <Panel title={l.importTitle}>
        <Importer l={l} locale={locale} />
      </Panel>
      <Panel title={l.imports}>
        {imports.length === 0 ? (
          <Empty>–</Empty>
        ) : (
          <ul className="divide-y divide-line/70 text-sm">
            {imports.map((row) => {
              const done = ((row.summary as { done?: { action: string }[] } | null)?.done ?? []).filter((item) => item.action === "created" || item.action === "updated").length;
              return (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                  <span>
                    <strong>{row.packageId}</strong> · {when.format(row.createdAt)} · {done} · {row.filename}
                  </span>
                  {row.status === "rolled_back" ? <span className="text-ink/65">{l.rolledBack}</span> : <RollbackButton l={l} importId={row.id} />}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
      <Panel title={l.exportTitle}>
        <p className="mb-3 max-w-2xl text-sm leading-6 text-ink/75">{l.exportText}</p>
        <ExportButton l={l} cities={cities.filter((city) => used.has(city.slug))} />
      </Panel>
    </Shell>
  );
}
