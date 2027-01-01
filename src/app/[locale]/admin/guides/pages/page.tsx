import Link from "next/link";
import { Empty, Panel } from "@/components/admin-ui";
import { CreateGuide } from "@/seo-engine/admin/list-actions";
import { adminCities, guideRows } from "@/seo-engine/admin/queries";
import { guideAdmin, Shell, StatusMark, tabPath } from "@/seo-engine/admin/shell";
import { GUIDE_LOCALE_NAME, isGuideLocale } from "@/seo-engine/locales";
import { isPageType, type MatrixStatus } from "@/seo-engine/page-types";

export const dynamic = "force-dynamic";
const FILTERS: MatrixStatus[] = ["draft", "review", "approved", "published", "update"];

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ status?: string; city?: string; type?: string; language?: string }> }) {
  const { locale } = await params;
  const l = await guideAdmin(locale);
  if (!l) return null;
  const query = await searchParams;
  const [all, cities] = await Promise.all([guideRows(), adminCities(locale)]);
  const rows = all.filter((row) => !query.status || row.status === query.status);
  const cityName = new Map(cities.map((city) => [city.slug, city.name]));
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Europe/Brussels" });
  const start = {
    city: cityName.has(query.city ?? "") ? query.city : undefined,
    type: isPageType(query.type ?? "") ? query.type : undefined,
    language: isGuideLocale(query.language ?? "") ? query.language : undefined,
  };
  return (
    <Shell locale={locale} l={l} tab="pages">
      <nav className="flex flex-wrap gap-1 text-sm">
        {[undefined, ...FILTERS].map((status) => (
          <Link key={status ?? "all"} href={status ? `?status=${status}` : tabPath(locale, "pages")} prefetch={false} aria-current={query.status === status ? "page" : undefined} className={`rounded-full px-3 py-1.5 font-medium ${query.status === status ? "bg-sea-night text-paper" : "text-ink/75 hover:bg-sand"}`}>
            {status ? l.statusName[status] : l.filterAll} {all.filter((row) => !status || row.status === status).length}
          </Link>
        ))}
      </nav>
      <Panel title={l.tabs.pages}>
        {rows.length === 0 ? (
          <Empty>{l.empty}</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-ink/65">
                  {[l.page, l.city, l.type, l.language, l.status, l.quality, l.updated].map((label) => (
                    <th key={label} className="py-2 pr-3 font-semibold">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-line/60 last:border-0">
                    <td className="py-2.5 pr-3">
                      <Link href={`/${locale}/admin/guides/pages/${row.id}`} prefetch={false} className="font-medium text-sea hover:underline">
                        {row.title}
                      </Link>
                      <span className="block text-xs text-ink/65">{row.slug}</span>
                    </td>
                    <td className="py-2.5 pr-3">{cityName.get(row.citySlug) ?? row.citySlug}</td>
                    <td className="py-2.5 pr-3">
                      {l.typeName[row.type]}
                      {row.topic ? ` · ${row.topic}` : ""}
                    </td>
                    <td className="py-2.5 pr-3">{GUIDE_LOCALE_NAME[row.locale]}</td>
                    <td className="py-2.5 pr-3">
                      <StatusMark status={row.status} l={l} />
                      {row.dirty ? <span className="block text-xs text-ink/65">{l.dirty}</span> : null}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums">
                      {row.errors} {l.errors}, {row.warnings} {l.warnings}
                    </td>
                    <td className="whitespace-nowrap py-2.5">{date.format(row.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
      <div id="new" className="scroll-mt-24">
        <Panel title={l.create}>
          <CreateGuide key={JSON.stringify(start)} l={l} locale={locale} cities={cities} start={start} />
        </Panel>
      </div>
    </Shell>
  );
}
