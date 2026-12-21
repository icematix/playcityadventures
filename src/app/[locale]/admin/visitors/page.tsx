import { getTranslations, setRequestLocale } from "next-intl/server";
import { MonthBars } from "@/components/admin-chart";
import { Empty, Kpi, Panel, ShareList } from "@/components/admin-ui";
import { Link } from "@/i18n/navigation";
import { countryName } from "@/lib/money";
import { isAdmin } from "@/lib/session";
import { RANGES, rangeOf, visitorStats, weeklySeries, type Count } from "@/lib/visitor-stats";

export const dynamic = "force-dynamic";

const LANG: Record<string, string> = { nl: "Nederlands", en: "English", fr: "Français", de: "Deutsch" };

export default async function AdminVisitors({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ days?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin.visitors");
  const range = rangeOf((await searchParams).days);
  const stats = await visitorStats(range);
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  const dayLong = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const dayShort = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });
  const asDate = (day: string) => new Date(`${day}T12:00:00Z`);

  const weekly = range === 365;
  const series = weekly ? weeklySeries(stats.daily) : stats.daily;
  const every = series.length <= 10 ? 1 : series.length <= 31 ? 5 : series.length <= 60 ? 7 : 14;
  const bars = series.map((row, i) => ({
    key: row.day,
    label: weekly ? t("weekOf", { date: dayShort.format(asDate(row.day)) }) : dayLong.format(asDate(row.day)),
    value: t("visitCount", { count: row.visits }),
    cents: row.visits,
    orders: t("viewCount", { count: row.views }),
    tick: i % every === 0 ? dayShort.format(asDate(row.day)) : "",
  }));

  const change = stats.previousVisits > 0 ? (stats.visits - stats.previousVisits) / stats.previousVisits : null;
  const total = Math.max(1, stats.visits);
  const share = (rows: Count[], label: (key: string) => string, limit = 10) =>
    rows.slice(0, limit).map((row) => ({ label: label(row.key), value: number.format(row.count), share: row.count / total }));
  const pathLabel = (path: string) => (path === "/" ? t("home") : path);
  const viewsTotal = Math.max(1, stats.views);

  const lists: { title: string; rows: { label: string; value: string; share: number }[]; note?: string }[] = [
    { title: t("channels"), rows: share(stats.channels, (key) => t(`channel.${key}`)) },
    { title: t("referrers"), rows: share(stats.referrers, (key) => key), note: t("referrersNote") },
    { title: t("countries"), rows: share(stats.countries, (key) => (key ? countryName(key, locale) : t("unknown"))) },
    { title: t("landing"), rows: share(stats.landing, pathLabel) },
    {
      title: t("pages"),
      rows: stats.pages.slice(0, 10).map((row) => ({ label: pathLabel(row.key), value: number.format(row.count), share: row.count / viewsTotal })),
      note: t("pagesNote"),
    },
    { title: t("campaigns"), rows: share(stats.campaigns, (key) => key), note: t("campaignsNote") },
    { title: t("partners"), rows: share(stats.partners, (key) => key), note: t("partnersNote") },
    { title: t("devices"), rows: share(stats.devices, (key) => t(`device.${key}`)) },
    { title: t("languages"), rows: share(stats.locales, (key) => LANG[key] ?? key) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm text-ink/70">{t("lead")}</p>
        <nav aria-label={t("rangeLabel")}>
          <ul className="flex gap-1 rounded-full border border-line bg-white p-1 text-sm">
            {RANGES.map((days) => (
              <li key={days}>
                <Link
                  href={`/admin/visitors?days=${days}`}
                  aria-current={days === range ? "page" : undefined}
                  className={`block rounded-full px-3 py-1.5 font-medium ${days === range ? "bg-sea-night text-foam" : "text-ink/70 hover:bg-sand"}`}
                >
                  {t("range", { days })}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label={t("kpiVisits")}
          value={number.format(stats.visits)}
          note={change === null ? t("range", { days: range }) : t("vsPrevious", { change: `${change >= 0 ? "+" : ""}${percent.format(change)}` })}
        />
        <Kpi
          label={t("kpiViews")}
          value={number.format(stats.views)}
          note={t("perVisit", { pages: stats.visits ? (stats.views / stats.visits).toLocaleString(locale, { maximumFractionDigits: 1 }) : "–" })}
        />
        <Kpi label={t("kpiPerDay")} value={number.format(Math.round(stats.visits / stats.daily.length))} note={t("kpiPerDayNote")} />
        <Kpi
          label={t("kpiConversion")}
          value={stats.visits ? percent.format(stats.orders / stats.visits) : "–"}
          note={t("orders", { count: stats.orders })}
          href="/admin/orders"
        />
      </div>

      <Panel title={weekly ? t("perWeekTitle") : t("perDayTitle")}>
        {stats.views === 0 ? <Empty>{t("empty")}</Empty> : <MonthBars data={bars} label={t("chartNote")} />}
      </Panel>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {lists.map((list) => (
          <Panel key={list.title} title={list.title}>
            {list.rows.length === 0 ? <Empty>{t("none")}</Empty> : <ShareList rows={list.rows} />}
            {list.note ? <p className="mt-3 text-xs text-ink/65">{list.note}</p> : null}
          </Panel>
        ))}
      </div>

      <Panel title={t("tableTitle")}>
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink/65">
                <th className="py-2">{t("colDay")}</th>
                <th className="py-2 text-right">{t("colVisits")}</th>
                <th className="py-2 text-right">{t("colViews")}</th>
              </tr>
            </thead>
            <tbody>
              {[...stats.daily].reverse().map((row) => (
                <tr key={row.day} className="border-b border-line/60 last:border-0">
                  <td className="py-1.5">{dayLong.format(asDate(row.day))}</td>
                  <td className="py-1.5 text-right tabular-nums">{number.format(row.visits)}</td>
                  <td className="py-1.5 text-right tabular-nums">{number.format(row.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink/65">{t("privacyNote")}</p>
      </Panel>
    </div>
  );
}
