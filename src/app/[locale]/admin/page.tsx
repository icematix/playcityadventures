import { getTranslations, setRequestLocale } from "next-intl/server";
import { Empty, Kpi, OrderStatus, Panel, ShareList, StatusPill } from "@/components/admin-ui";
import { MonthBars } from "@/components/admin-chart";
import { Link } from "@/i18n/navigation";
import { byMonth, groupSum, kept, liveSales, monthStartUtc } from "@/lib/admin-stats";
import { readiness } from "@/lib/company";
import { prisma } from "@/lib/db";
import { countryName, formatMoney } from "@/lib/money";
import { belgianDay } from "@/lib/pageview";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

const LANG: Record<string, string> = { nl: "Nederlands", en: "English", fr: "Français", de: "Deutsch" };

export default async function AdminOverview({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const now = new Date();
  const thisMonth = monthStartUtc(0, now);
  const lastMonth = monthStartUtc(1, now);
  const yearAgo = monthStartUtc(11, now);
  const thirtyDays = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [all, recent, pendingPartners, testCount, openCommission, visits, unpaid, siteVisits] = await Promise.all([
    liveSales(),
    prisma.order.findMany({ include: { partner: true }, orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.partner.findMany({ where: { status: "pending" }, orderBy: { createdAt: "desc" } }),
    prisma.order.count({ where: { isTest: true } }),
    prisma.commission.findMany({
      where: { settlementItem: null, order: { isTest: false } },
      select: { amountCents: true, entryType: true },
    }),
    prisma.referralSession.count({ where: { createdAt: { gte: thirtyDays } } }),
    prisma.order.count({ where: { status: "pending", isTest: false, createdAt: { gte: thirtyDays } } }),
    prisma.pageView.count({ where: { isEntry: true, day: { gte: belgianDay(thirtyDays) } } }),
  ]);

  const month = all.filter((row) => row.createdAt >= thisMonth);
  const prev = all.filter((row) => row.createdAt >= lastMonth && row.createdAt < thisMonth);
  const year = all.filter((row) => row.createdAt >= yearAgo);
  const avg = all.length ? Math.round(kept(all) / all.length) : 0;
  const openCents = openCommission.reduce((sum, row) => sum + (row.entryType === "reversal" ? -row.amountCents : row.amountCents), 0);
  const monthName = new Intl.DateTimeFormat(locale, { month: "short", year: "2-digit", timeZone: "UTC" });
  const bars = byMonth(year, 12, now).map((bucket) => ({
    key: bucket.key,
    label: monthName.format(bucket.start),
    value: formatMoney(bucket.cents, locale),
    cents: bucket.cents,
    orders: t("orderCount", { count: bucket.orders }),
  }));

  const items = year.flatMap((row) => row.items);
  const products = groupSum(items, (item) => item.name, (item) => item.grossCents).slice(0, 8);
  const countries = groupSum(year, (row) => row.countryCode, (row) => row.grossCents - row.refundedCents).slice(0, 8);
  const languages = groupSum(items, (item) => item.locale, (item) => item.grossCents);
  const viaPartner = year.filter((row) => row.partnerId);
  const yearCents = Math.max(1, kept(year));
  const itemCents = Math.max(1, items.reduce((sum, item) => sum + item.grossCents, 0));
  const checks = readiness();
  const missing = checks.filter((item) => !item.ok);
  const change = kept(prev) > 0 ? Math.round(((kept(month) - kept(prev)) / kept(prev)) * 100) : null;

  return (
    <div className="space-y-6">
      {pendingPartners.length > 0 ? (
        <Link
          href="/admin/partners?status=pending"
          className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-brass bg-brass/15 px-5 py-4 text-sm"
        >
          <span>
            <strong>{t("pendingBanner", { count: pendingPartners.length })}</strong>{" "}
            {pendingPartners.map((partner) => partner.name).join(", ")}
          </span>
          <span className="font-medium underline underline-offset-4">{t("review")}</span>
        </Link>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label={t("kpi.month")}
          value={formatMoney(kept(month), locale)}
          note={`${t("orderCount", { count: month.length })}${change === null ? "" : ` · ${change >= 0 ? "+" : ""}${change}% ${t("kpi.vsLast")}`}`}
          href="/admin/orders"
        />
        <Kpi label={t("kpi.lastMonth")} value={formatMoney(kept(prev), locale)} note={t("orderCount", { count: prev.length })} />
        <Kpi label={t("kpi.year")} value={formatMoney(kept(year), locale)} note={t("orderCount", { count: year.length })} />
        <Kpi label={t("kpi.average")} value={formatMoney(avg, locale)} note={t("kpi.allTime", { amount: formatMoney(kept(all), locale) })} />
        <Kpi label={t("kpi.viaPartners")} value={`${Math.round((kept(viaPartner) / yearCents) * 100)}%`} note={t("orderCount", { count: viaPartner.length })} href="/admin/partners" />
        <Kpi label={t("kpi.openCommission")} value={formatMoney(openCents, locale)} note={t("kpi.openCommissionNote")} href="/admin/payouts" />
        <Kpi label={t("kpi.siteVisits")} value={String(siteVisits)} note={t("kpi.siteVisitsNote", { count: visits })} href="/admin/visitors" />
        <Kpi label={t("kpi.abandoned")} value={String(unpaid)} note={t("kpi.abandonedNote")} href="/admin/orders?status=pending" />
      </div>

      <Panel title={t("revenueTitle")}>
        <MonthBars data={bars} label={t("revenueNote")} />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title={t("topProducts")}>
          {products.length === 0 ? (
            <Empty>{t("noSales")}</Empty>
          ) : (
            <ShareList rows={products.map((row) => ({ label: `${row.key} · ${row.count}×`, value: formatMoney(row.cents, locale), share: row.cents / itemCents }))} />
          )}
        </Panel>
        <Panel title={t("countries")}>
          {countries.length === 0 ? (
            <Empty>{t("noSales")}</Empty>
          ) : (
            <ShareList rows={countries.map((row) => ({ label: `${countryName(row.key, locale)} · ${row.count}×`, value: formatMoney(row.cents, locale), share: row.cents / yearCents }))} />
          )}
        </Panel>
        <Panel title={t("languages")}>
          {languages.length === 0 ? (
            <Empty>{t("noSales")}</Empty>
          ) : (
            <ShareList rows={languages.map((row) => ({ label: `${LANG[row.key] ?? row.key} · ${row.count}×`, value: formatMoney(row.cents, locale), share: row.cents / itemCents }))} />
          )}
        </Panel>
      </div>

      <Panel
        title={t("recentOrders")}
        action={
          <Link href="/admin/orders" className="text-sm underline decoration-brass underline-offset-4">
            {t("allOrders")}
          </Link>
        }
      >
        {recent.length === 0 ? (
          <Empty>{t("noOrders")}</Empty>
        ) : (
          <ul className="divide-y divide-line text-sm">
            {recent.map((order) => (
              <li key={order.id}>
                <Link href={`/admin/orders/${order.number}`} className="flex flex-wrap items-center justify-between gap-2 py-2.5 hover:text-sea">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{order.number}</span>
                    <span className="text-ink/65">{order.email}</span>
                    {order.partner ? <StatusPill tone="muted">{order.partner.code}</StatusPill> : null}
                    {order.isTest ? <StatusPill tone="warn">{t("test")}</StatusPill> : null}
                  </span>
                  <span className="flex items-center gap-3">
                    <OrderStatus status={order.status} refunded={order.refundedCents} t={t} />
                    <span className="tabular-nums">{formatMoney(order.grossCents, locale)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {testCount > 0 ? <p className="mt-3 text-xs text-ink/65">{t("testNote", { count: testCount })}</p> : null}
      </Panel>

      <Panel title={t("readinessTitle")} action={missing.length === 0 ? <StatusPill tone="good">{t("allReady")}</StatusPill> : <StatusPill tone="bad">{t("missingCount", { count: missing.length })}</StatusPill>}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {checks.map((item) => (
            <li key={item.id} className="flex items-center justify-between rounded-2xl border border-line px-4 py-2.5 text-sm">
              <span>{t(`checks.${item.id}`)}</span>
              <StatusPill tone={item.ok ? "good" : "bad"}>{item.ok ? t("ready") : t("missing")}</StatusPill>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
