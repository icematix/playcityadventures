import Link from "next/link";
import { adminCities, cityMatrix, guideRows } from "@/seo-engine/admin/queries";
import { guideAdmin, Shell, StatusMark, tabPath } from "@/seo-engine/admin/shell";
import { GUIDE_LOCALE_NAME, GUIDE_LOCALES } from "@/seo-engine/locales";

export const dynamic = "force-dynamic";

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ city?: string }> }) {
  const { locale } = await params;
  const l = await guideAdmin(locale);
  if (!l) return null;
  const [rows, cities] = await Promise.all([guideRows(), adminCities(locale)]);
  const only = (await searchParams).city;
  const count = (slug: string) => rows.filter((row) => row.citySlug === slug).length;
  // Cities with guides first; the rest in alphabetical order.
  const shown = [...cities].filter((city) => !only || city.slug === only).sort((a, b) => Number(count(b.slug) > 0) - Number(count(a.slug) > 0));
  return (
    <Shell locale={locale} l={l} tab="matrix">
      <p className="max-w-2xl text-sm leading-6 text-ink/75">{l.matrixText}</p>
      {shown.map((city, i) => (
        <details key={city.slug} open={i === 0 || count(city.slug) > 0} className="rounded-3xl border border-line bg-white px-5">
          <summary className="flex min-h-14 cursor-pointer items-center gap-3 font-serif text-lg font-semibold">
            {city.name} <span className="text-sm font-normal text-ink/65">{count(city.slug)}</span>
          </summary>
          <div className="overflow-x-auto pb-5">
            <table className="w-full min-w-[52rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs text-ink/65">
                  <th className="py-2 font-semibold">{l.type}</th>
                  {GUIDE_LOCALES.map((code) => (
                    <th key={code} className="px-1 py-2 font-semibold">
                      {GUIDE_LOCALE_NAME[code]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cityMatrix(rows, city.slug).map((line) => (
                  <tr key={`${line.type}:${line.topic}`} className="border-b border-line/60 last:border-0">
                    <th className="py-2.5 pr-4 text-left font-medium">
                      {l.typeName[line.type]}
                      {line.topic ? <span className="block text-xs font-normal text-ink/65">{line.topic}</span> : null}
                    </th>
                    {line.cells.map(({ locale: code, row }) => (
                      <td key={code} className="px-1 py-2.5">
                        <Link
                          href={row ? `/${locale}/admin/guides/pages/${row.id}` : `${tabPath(locale, "pages")}?city=${city.slug}&type=${line.type}&language=${code}#new`}
                          prefetch={false}
                          title={row?.title}
                        >
                          <StatusMark status={row?.status ?? "todo"} l={l} />
                        </Link>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
    </Shell>
  );
}
