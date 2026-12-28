import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MarkPaid, MarkUnpaid, PartnerActions, PartnerNote, PayoutDetails } from "@/components/admin-actions";
import { Kpi, OrderStatus, Panel, partnerTone, StatusPill } from "@/components/admin-ui";
import { CommissionRate, TrackingLinkBuilder } from "@/components/tracking-admin";
import { Link } from "@/i18n/navigation";
import { monthStartUtc } from "@/lib/admin-stats";
import { listProducts } from "@/lib/catalog";
import { partnerSalesThisMonth } from "@/lib/commission";
import { prisma } from "@/lib/db";
import { tierBpsForSale } from "@/lib/finance";
import { countryName, formatMoney } from "@/lib/money";
import { belgianDay } from "@/lib/pageview";
import { PLACEMENTS } from "@/lib/places";
import { isAdmin } from "@/lib/session";
import { isPlaceholderPartnerEmail, isTrackingPartner } from "@/lib/tracking";

export const dynamic = "force-dynamic";

export default async function AdminPartner({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const partner = await prisma.partner.findUnique({
    where: { id },
    include: {
      properties: true,
      orders: { orderBy: { createdAt: "desc" }, take: 30, include: { items: true } },
      commissions: { include: { order: { select: { number: true, isTest: true } }, settlementItem: true }, orderBy: { createdAt: "desc" }, take: 40 },
      settlements: { orderBy: [{ year: "desc" }, { month: "desc" }] },
    },
  });
  if (!partner) notFound();
  const tracking = isTrackingPartner(partner);
  const monthDay = belgianDay(monthStartUtc(0));
  const [sessions, products, pageVisits, pageVisitsMonth] = await Promise.all([
    prisma.referralSession.findMany({
      where: { partnerId: partner.id },
      select: { id: true, placementCode: true, createdAt: true },
    }),
    listProducts(locale),
    prisma.pageView.count({
      where: { isEntry: true, source: `partner:${partner.code}` },
    }),
    prisma.pageView.count({
      where: { isEntry: true, source: `partner:${partner.code}`, day: { gte: monthDay } },
    }),
  ]);
  const liveOrders = partner.orders.filter((order) => order.status === "paid" && !order.isTest);
  const sessionById = new Map(sessions.map((s) => [s.id, s]));
  const salesMonth = tracking
    ? liveOrders.filter((order) => order.createdAt >= monthStartUtc(0)).length
    : await partnerSalesThisMonth(partner.id);
  const thisMonth = monthStartUtc(0);
  const open = tracking
    ? 0
    : partner.commissions
        .filter((row) => !row.settlementItem && !row.order.isTest)
        .reduce((sum, row) => sum + (row.entryType === "reversal" ? -row.amountCents : row.amountCents), 0);
  const paidOut = partner.settlements.reduce((sum, row) => sum + (row.paidAt ? (row.paidCents ?? 0) : 0), 0);
  const due = partner.settlements.reduce((sum, row) => sum + (row.paidAt ? 0 : row.amountCents), 0);
  const today = belgianDay(new Date());
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Europe/Brussels" });
  const places = [...PLACEMENTS, "other"] as const;
  const visitTotal = sessions.length + pageVisits;
  const visitMonth = sessions.filter((s) => s.createdAt >= thisMonth).length + pageVisitsMonth;
  const targets = [
    { path: "/adventures", label: t("tracking.adventures") },
    ...products.map((product) => ({ path: `/adventures/${product.slug}`, label: product.name })),
  ];
  const hideLogin = tracking || isPlaceholderPartnerEmail(partner.email);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/admin/partners" className="text-sm text-ink/65 underline underline-offset-4">
            ← {t("nav.partners")}
          </Link>
          <h2 className="mt-2 flex flex-wrap items-center gap-3 font-serif text-3xl">
            {partner.name}
            <StatusPill tone={partnerTone(partner.status)}>{t(`pstatus.${partner.status}`)}</StatusPill>
            <StatusPill tone={tracking ? "muted" : "good"}>{tracking ? t("tracking.badge") : t("tracking.commissionBadge")}</StatusPill>
            {partner.isExample ? <StatusPill tone="muted">{t("example")}</StatusPill> : null}
          </h2>
          <p className="mt-1 text-sm text-ink/65">
            {partner.code} · {partner.kind} · {partner.city}, {countryName(partner.countryCode, locale)}
          </p>
        </div>
        <PartnerActions id={partner.id} status={partner.status} tracking={hideLogin} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          label={t("kpi.salesMonth")}
          value={String(salesMonth)}
          note={tracking ? t("tracking.rateZero") : t("kpi.rate", { rate: tierBpsForSale(salesMonth + 1) / 100 })}
        />
        <Kpi label={t("kpi.salesTotal")} value={String(liveOrders.length)} note={formatMoney(liveOrders.reduce((s, o) => s + o.grossCents - o.refundedCents, 0), locale)} />
        <Kpi label={t("kpi.openCommission")} value={formatMoney(open, locale)} note={`${t("kpi.paidOut", { amount: formatMoney(paidOut, locale) })}${due > 0 ? ` · ${t("kpi.due", { amount: formatMoney(due, locale) })}` : ""}`} href="/admin/payouts" />
        <Kpi label={t("kpi.visitsTotal")} value={String(visitTotal)} note={t("kpi.visitsMonth", { count: visitMonth })} />
      </div>

      <Panel title={t("tracking.builderTitle")}>
        <TrackingLinkBuilder
          code={partner.code}
          kind={partner.kind}
          commissionBps={partner.commissionBps}
          targets={targets}
          defaultLocale={locale}
        />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {tracking ? null : (
          <Panel title={t("channelsTitle")}>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink/65">
                  <th className="py-2">{t("col.channel")}</th>
                  <th className="py-2 text-right">{t("col.visits")}</th>
                  <th className="py-2 text-right">{t("col.sales")}</th>
                  <th className="py-2 text-right">{t("col.conversion")}</th>
                </tr>
              </thead>
              <tbody>
                {places.map((place) => {
                  const visits = sessions.filter((s) =>
                    place === "other" ? !(PLACEMENTS as readonly string[]).includes(s.placementCode) : s.placementCode === place,
                  ).length;
                  const sales = liveOrders.filter((order) => {
                    const code = sessionById.get(order.referralSessionId ?? "")?.placementCode ?? "";
                    return place === "other" ? !(PLACEMENTS as readonly string[]).includes(code) : code === place;
                  }).length;
                  return (
                    <tr key={place} className="border-b border-line/60 last:border-0">
                      <td className="py-2">{t(`channel.${place}`)}</td>
                      <td className="py-2 text-right tabular-nums">{visits}</td>
                      <td className="py-2 text-right tabular-nums">{sales}</td>
                      <td className="py-2 text-right tabular-nums">{visits ? `${Math.round((sales / visits) * 100)}%` : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Panel>
          )}

          <Panel title={t("partnerOrders")}>
            {partner.orders.length === 0 ? (
              <p className="text-sm text-ink/65">{t("noOrders")}</p>
            ) : (
              <ul className="divide-y divide-line text-sm">
                {partner.orders.map((order) => (
                  <li key={order.id}>
                    <Link href={`/admin/orders/${order.number}`} className="flex flex-wrap items-center justify-between gap-2 py-2.5 hover:text-sea">
                      <span>
                        <span className="font-medium">{order.number}</span>
                        <span className="ml-2 text-ink/65">{date.format(order.createdAt)}</span>
                        {order.isTest ? <span className="ml-2"><StatusPill tone="warn">{t("test")}</StatusPill></span> : null}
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
            <p className="mt-3 text-sm">
              <Link href={`/admin/orders?partner=${partner.code}&test=all`} className="underline decoration-brass underline-offset-4">
                {t("allPartnerOrders")}
              </Link>
            </p>
          </Panel>

          <Panel title={t("commissionTitle")}>
            {tracking ? (
              <p className="text-sm text-ink/65">{t("tracking.noPayout")}</p>
            ) : partner.commissions.length === 0 ? (
              <p className="text-sm text-ink/65">{t("noCommission")}</p>
            ) : (
              <ul className="divide-y divide-line text-sm">
                {partner.commissions.map((row) => (
                  <li key={row.id} className="flex flex-wrap justify-between gap-2 py-2">
                    <span>
                      {row.order.number}
                      <span className="ml-2 text-ink/65">
                        {date.format(row.createdAt)} · {row.entryType === "reversal" ? t("commissionReversal") : t("commissionAccrual")}
                        {row.settlementItem ? ` · ${t("settled")}` : ""}
                        {row.order.isTest ? ` · ${t("test")}` : ""}
                      </span>
                    </span>
                    <span className="tabular-nums">{row.entryType === "reversal" ? "−" : ""}{formatMoney(row.amountCents, locale)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title={t("contactTitle")}>
            <dl className="space-y-2 text-sm">
              {[
                [t("f.contact"), partner.contactName],
                [
                  t("f.email"),
                  hideLogin ? (
                    t("tracking.internalEmail")
                  ) : (
                    <a key="m" href={`mailto:${partner.email}`} className="underline underline-offset-4">{partner.email}</a>
                  ),
                ],
                [t("f.since"), date.format(partner.createdAt)],
                [t("f.login"), partner.passwordHash ? t("yes") : t("no")],
              ].map(([label, value]) => (
                <div key={String(label)} className="grid grid-cols-[7rem_1fr] gap-2">
                  <dt className="text-ink/65">{label}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title={t("tracking.rateTitle")}>
            <CommissionRate id={partner.id} commissionBps={partner.commissionBps} />
          </Panel>
          {partner.properties.length > 0 ? (
            <Panel title={t("placesTitle")}>
              <ul className="space-y-3 text-sm">
                {partner.properties.map((property) => (
                  <li key={property.id}>
                    <p className="font-medium">{property.name}</p>
                    <p className="text-ink/65">{property.city} · {property.destinationSlug}</p>
                    <Link href={`/p/${property.slug}`} className="text-xs underline decoration-brass underline-offset-4">
                      /p/{property.slug}
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}
          {tracking ? null : (
            <Panel title={t("payoutTitle")}>
              <PayoutDetails id={partner.id} payoutName={partner.payoutName} iban={partner.iban} bic={partner.bic} vatNumber={partner.vatNumber} />
            </Panel>
          )}
          {tracking ? null : (
            <Panel title={t("settlementsTitle")}>
              {partner.settlements.length === 0 ? (
                <p className="text-sm text-ink/65">{t("noSettlements")}</p>
              ) : (
                <ul className="divide-y divide-line text-sm">
                  {partner.settlements.map((row) => (
                    <li key={row.id} className="space-y-2 py-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span>
                          {row.year}-{String(row.month).padStart(2, "0")}
                          <span className="ml-2">
                            <StatusPill tone={row.paidAt ? "good" : "warn"}>{row.paidAt ? t("pay.paid") : t("pay.unpaid")}</StatusPill>
                          </span>
                        </span>
                        <span className="tabular-nums">{formatMoney(row.amountCents, locale)}</span>
                      </div>
                      {row.paidAt ? (
                        <p className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink/65">
                          <span>
                            {t("pay.paidOn", { date: date.format(row.paidAt) })} · {formatMoney(row.paidCents ?? 0, locale)}
                            {row.paidReference ? ` · ${row.paidReference}` : ""}
                            {row.paidIban ? ` · ${t("pay.toAccount", { last: row.paidIban.slice(-4) })}` : ""}
                          </span>
                          <MarkUnpaid id={row.id} />
                        </p>
                      ) : (
                        <MarkPaid id={row.id} amountCents={row.amountCents} today={today} hasIban={Boolean(partner.iban)} />
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          )}
          <Panel title={t("noteTitle")}>
            <PartnerNote id={partner.id} note={partner.note} />
          </Panel>
        </div>
      </div>
    </div>
  );
}
