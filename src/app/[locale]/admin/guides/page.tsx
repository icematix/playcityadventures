import Link from "next/link";
import { Empty, Kpi, Panel, ShareList } from "@/components/admin-ui";
import { formatMoney } from "@/lib/money";
import { adminCities, guideRows, missingTranslations } from "@/seo-engine/admin/queries";
import { guideAdmin, Shell, StatusMark } from "@/seo-engine/admin/shell";
import { CHANNELS } from "@/seo-engine/journey";
import { fill } from "@/seo-engine/labels";
import { GUIDE_LOCALE_NAME, GUIDE_LOCALES } from "@/seo-engine/locales";
import { guideNumbers } from "@/seo-engine/metrics-store";

export const dynamic = "force-dynamic";
const RANGES = [7, 30, 90, 365];

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ days?: string }> }) {
  const { locale } = await params;
  const l = await guideAdmin(locale);
  if (!l) return null;
  const wanted = Number((await searchParams).days);
  const days = RANGES.includes(wanted) ? wanted : 30;
  const [rows, numbers, cities] = await Promise.all([guideRows(), guideNumbers(days), adminCities(locale)]);
  const n = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  const money = (cents: number) => formatMoney(cents, locale);
  const show = (value: number | null | undefined) => (value === null || value === undefined ? l.na : n.format(value));
  const none = <span className="text-ink/55" title={l.na}>–</span>;
  const cell = (value: number | null | undefined) => (value === null || value === undefined ? none : n.format(value));
  const live = rows.filter((row) => row.liveSlug);
  const missing = missingTranslations(rows);
  const stats = [...numbers.guides.values()];
  const total = (pick: (row: (typeof stats)[number]) => number | null) => (numbers.measured ? stats.reduce((sum, row) => sum + (pick(row) ?? 0), 0) : null);
  const entries = total((row) => row.entries);
  const event = (name: string) => stats.reduce((sum, row) => sum + (row.events[name] ?? 0), 0);
  const counted = stats.some((row) => Object.keys(row.events).length > 0);
  const channels = CHANNELS.map((id) => ({ id, count: stats.reduce((sum, row) => sum + (row.channels[id] ?? 0), 0) }));
  const steps = [
    [l.views, event("guide_view")],
    [l.clicks, event("guide_product_click")],
    [l.trial, event("guide_free_trial_click")],
    [l.cart, event("guide_add_to_cart")],
    [l.checkout, event("guide_checkout_started")],
    [l.sales, event("guide_purchase")],
  ] as const;
  const group = (name: string, list: typeof rows) => {
    const orders = list.reduce((sum, row) => sum + (numbers.guides.get(`${row.key}/${row.locale}`)?.directCents ?? 0), 0);
    return (
      <tr key={name} className="border-b border-line/60 last:border-0">
        <td className="py-2 font-medium">{name}</td>
        <td className="py-2 text-right tabular-nums">{list.filter((row) => row.liveSlug).length}</td>
        <td className="py-2 text-right tabular-nums">{list.filter((row) => !row.liveSlug).length}</td>
        <td className="py-2 text-right tabular-nums">{money(orders)}</td>
      </tr>
    );
  };
  const head = (labels: string[]) => (
    <tr className="border-b border-line text-xs text-ink/65">
      {labels.map((label, i) => (
        <th key={label} className={`py-2 font-semibold ${i > 0 ? "text-right" : ""}`}>
          {label}
        </th>
      ))}
    </tr>
  );
  return (
    <Shell locale={locale} l={l} tab="dashboard">
      <nav className="flex gap-1 text-sm">
        {RANGES.map((value) => (
          <Link key={value} href={`?days=${value}`} prefetch={false} aria-current={value === days ? "page" : undefined} className={`rounded-full px-3 py-1.5 font-medium ${value === days ? "bg-sea-night text-paper" : "text-ink/75 hover:bg-sand"}`}>
            {fill(l.range, { days: value })}
          </Link>
        ))}
      </nav>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label={l.published} value={n.format(live.length)} href="/admin/guides/pages?status=published" />
        <Kpi label={l.concepts} value={n.format(rows.length - live.length)} href="/admin/guides/pages?status=draft" />
        <Kpi label={l.missing} value={n.format(missing.length)} note={l.missingNote} href="/admin/guides/matrix" />
        <Kpi label={l.needsUpdate} value={n.format(rows.filter((row) => row.status === "update").length)} href="/admin/guides/pages?status=update" />
        <Kpi label={l.organic} value={show(total((row) => row.organic))} note={l.organicNote} />
        <Kpi label={l.sales} value={n.format(numbers.orders)} note={fill(l.salesNote, { amount: money(numbers.revenueCents) })} />
        <Kpi label={l.assisted} value={n.format(numbers.assistedOrders)} note={fill(l.assistedNote, { amount: money(numbers.assistedCents) })} />
        <Kpi label={l.conversion} value={entries ? percent.format(numbers.orders / entries) : l.na} note={l.conversionNote} />
      </div>
      <Panel title={l.perPage}>
        {rows.length === 0 ? (
          <Empty>{l.empty}</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] text-left text-sm">
              <thead>{head([l.page, l.status, l.views, l.organic, l.clicks, l.sales, l.revenue, l.conversion])}</thead>
              <tbody>
                {rows.map((row) => {
                  const item = row.liveSlug ? numbers.guides.get(`${row.key}/${row.locale}`) : undefined;
                  return (
                    <tr key={row.id} className="border-b border-line/60 last:border-0">
                      <td className="py-2 pr-4">
                        <Link href={`/${locale}/admin/guides/pages/${row.id}`} prefetch={false} className="font-medium text-sea hover:underline">
                          {row.title}
                        </Link>
                        <span className="block text-xs text-ink/65">
                          {GUIDE_LOCALE_NAME[row.locale]} · {row.slug}
                        </span>
                      </td>
                      <td className="py-2 text-right">
                        <StatusMark status={row.status} l={l} />
                      </td>
                      <td className="py-2 text-right tabular-nums">{cell(item?.views)}</td>
                      <td className="py-2 text-right tabular-nums">{cell(item?.organic)}</td>
                      <td className="py-2 text-right tabular-nums">{cell(item && counted ? (item.events.guide_product_click ?? 0) : null)}</td>
                      <td className="py-2 text-right tabular-nums">{item ? `${item.directOrders}${item.assistedOrders ? ` + ${item.assistedOrders}` : ""}` : none}</td>
                      <td className="py-2 text-right tabular-nums">{item ? money(item.directCents) : none}</td>
                      <td className="py-2 text-right tabular-nums">{item?.entries ? percent.format(item.directOrders / item.entries) : none}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-3 text-xs leading-5 text-ink/65">{l.measuring} {l.dash}</p>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={l.perCity}>
          <table className="w-full text-left text-sm">
            <thead>{head([l.city, l.published, l.concepts, l.revenue])}</thead>
            <tbody>{[...new Set(rows.map((row) => row.citySlug))].map((slug) => group(cities.find((city) => city.slug === slug)?.name ?? slug, rows.filter((row) => row.citySlug === slug)))}</tbody>
          </table>
        </Panel>
        <Panel title={l.perLanguage}>
          <table className="w-full text-left text-sm">
            <thead>{head([l.language, l.published, l.concepts, l.revenue])}</thead>
            <tbody>{GUIDE_LOCALES.map((code) => group(GUIDE_LOCALE_NAME[code], rows.filter((row) => row.locale === code)))}</tbody>
          </table>
        </Panel>
        <Panel title={l.channels}>
          {entries ? <ShareList rows={channels.map((row) => ({ label: l.channel[row.id], value: n.format(row.count), share: row.count / entries }))} /> : <Empty>{l.na}</Empty>}
        </Panel>
        <Panel title={l.events}>
          {counted ? <ShareList rows={steps.map(([label, count]) => ({ label, value: n.format(count), share: count / Math.max(1, steps[0][1]) }))} /> : <Empty>{l.na}</Empty>}
        </Panel>
      </div>
      <Panel title={l.searchConsole}>
        <p className="max-w-3xl text-sm leading-6 text-ink/75">{l.searchConsoleText}</p>
      </Panel>
    </Shell>
  );
}
