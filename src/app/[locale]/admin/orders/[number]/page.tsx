import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RefundForm, ResendMail } from "@/components/admin-actions";
import { OrderStatus, Panel, StatusPill } from "@/components/admin-ui";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { ageGroupLabel, gameLocaleLabel } from "@/lib/locales";
import { countryName, formatMoney } from "@/lib/money";
import { PLACEMENTS } from "@/lib/places";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminOrder({ params }: { params: Promise<{ locale: string; number: string }> }) {
  const { locale, number } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const order = await prisma.order.findUnique({
    where: { number: decodeURIComponent(number) },
    include: {
      partner: true,
      items: { include: { product: { select: { slug: true } } } },
      grants: { orderBy: { createdAt: "desc" } },
      refunds: { orderBy: { createdAt: "desc" } },
      commissions: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!order) notFound();
  const session = order.referralSessionId
    ? await prisma.referralSession.findUnique({ where: { id: order.referralSessionId }, include: { property: true } })
    : null;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Brussels" });
  const money = (cents: number) => formatMoney(cents, locale, order.currency === "USD" ? "USD" : "EUR");
  const refundable = order.grossCents - order.refundedCents;
  const now = new Date();

  const facts: [string, React.ReactNode][] = [
    [t("f.created"), date.format(order.createdAt)],
    [t("f.paid"), order.paidAt ? date.format(order.paidAt) : "—"],
    [t("f.buyer"), order.buyerName || "—"],
    [t("f.email"), <a key="e" className="underline underline-offset-4" href={`mailto:${order.email}`}>{order.email}</a>],
    [t("f.country"), countryName(order.countryCode, locale)],
    [t("f.language"), order.locale.toUpperCase()],
    ...(order.companyName ? [[t("f.company"), order.companyName] as [string, React.ReactNode]] : []),
    ...(order.vatNumber ? [[t("f.vatNumber"), order.vatNumber] as [string, React.ReactNode]] : []),
    [t("f.vat"), `${order.vatTreatment} · ${order.vatRateBps / 100}%`],
    [t("f.payment"), `${order.paymentMode}${order.stripeSessionId ? ` · ${order.stripeSessionId.slice(0, 18)}…` : ""}`],
    [t("f.withdrawal"), order.withdrawalConsent ? t("yes") : t("no")],
    ...(order.giftRecipientEmail
      ? [
          [
            t("f.gift"),
            <span key="g">
              {order.giftRecipientName} · {order.giftRecipientEmail} ·{" "}
              {order.giftSentAt
                ? t("giftSent", { date: date.format(order.giftSentAt) })
                : order.giftSendOn && order.giftSendOn > now
                  ? t("giftPlanned", { date: new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(order.giftSendOn) })
                  : t("giftWaiting")}
              {order.giftMessage ? <span className="mt-1 block whitespace-pre-line text-ink/65">“{order.giftMessage}”</span> : null}
            </span>,
          ] as [string, React.ReactNode],
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/orders" className="text-sm text-ink/65 underline underline-offset-4">
            ← {t("nav.orders")}
          </Link>
          <h2 className="mt-2 flex flex-wrap items-center gap-3 font-serif text-3xl">
            {order.number}
            <OrderStatus status={order.status} refunded={order.refundedCents} t={t} />
            {order.isTest ? <StatusPill tone="warn">{t("test")}</StatusPill> : null}
          </h2>
        </div>
        <p className="font-serif text-3xl tabular-nums">{money(order.grossCents)}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel title={t("itemsTitle")}>
            <ul className="divide-y divide-line text-sm">
              {order.items.map((item) => (
                <li key={item.id} className="flex flex-wrap justify-between gap-2 py-2.5">
                  <span>
                    {item.quantity}× {item.name}{" "}
                    <span className="text-xs text-ink/65">{gameLocaleLabel(item.locale)}{item.ageGroup ? ` · ${ageGroupLabel(item.ageGroup, locale) ?? item.ageGroup}` : ""}</span>{" "}
                    <Link href={`/adventures/${item.product.slug}`} className="text-xs text-ink/65 underline underline-offset-4">
                      {t("view")}
                    </Link>
                  </span>
                  <span className="tabular-nums">{money(item.grossCents)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1 border-t border-line pt-3 text-sm">
              <div className="flex justify-between"><dt className="text-ink/65">{t("net")}</dt><dd className="tabular-nums">{money(order.netCents)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink/65">{t("vatAmount")}</dt><dd className="tabular-nums">{money(order.vatCents)}</dd></div>
              <div className="flex justify-between font-medium"><dt>{t("gross")}</dt><dd className="tabular-nums">{money(order.grossCents)}</dd></div>
              {order.refundedCents > 0 ? (
                <div className="flex justify-between text-stamp"><dt>{t("refunded")}</dt><dd className="tabular-nums">−{money(order.refundedCents)}</dd></div>
              ) : null}
            </dl>
          </Panel>

          <Panel title={t("downloadsTitle")}>
            {order.grants.length === 0 ? (
              <p className="text-sm text-ink/65">{t("noGrants")}</p>
            ) : (
              <ul className="divide-y divide-line text-sm">
                {order.grants.map((grant) => {
                  const live = grant.expiresAt > now && grant.downloads < grant.maxDownloads;
                  return (
                    <li key={grant.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <span>
                        {t("grantLine", { downloads: grant.downloads, max: grant.maxDownloads })}
                        <span className="ml-2 text-ink/65">{t("validUntil", { date: date.format(grant.expiresAt) })}</span>
                      </span>
                      <StatusPill tone={live ? "good" : "muted"}>{live ? t("active") : t("expired")}</StatusPill>
                    </li>
                  );
                })}
              </ul>
            )}
            {order.status === "paid" ? (
              <div className="mt-4 border-t border-line pt-4">
                <p className="mb-3 text-xs text-ink/65">{t("resendLead")}</p>
                <ResendMail number={order.number} />
              </div>
            ) : null}
          </Panel>

          {order.status === "paid" ? (
            <Panel title={t("refundsTitle")}>
              {order.refunds.length > 0 ? (
                <ul className="mb-4 divide-y divide-line text-sm">
                  {order.refunds.map((refund) => (
                    <li key={refund.id} className="flex justify-between gap-2 py-2">
                      <span>
                        {date.format(refund.createdAt)} <span className="text-ink/65">{refund.reason}</span>
                      </span>
                      <span className="tabular-nums text-stamp">−{money(refund.amountCents)}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {refundable > 0 ? <RefundForm number={order.number} maxCents={refundable} /> : <p className="text-sm text-ink/65">{t("fullyRefunded")}</p>}
            </Panel>
          ) : null}
        </div>

        <div className="space-y-6">
          <Panel title={t("detailsTitle")}>
            <dl className="space-y-2 text-sm">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-2">
                  <dt className="text-ink/65">{label}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title={t("partnerTitle")}>
            {order.partner ? (
              <div className="space-y-3 text-sm">
                <p>
                  <Link href={`/admin/partners/${order.partner.id}`} className="font-medium underline decoration-brass underline-offset-4">
                    {order.partner.name}
                  </Link>{" "}
                  <span className="text-ink/65">{order.partner.code}</span>
                </p>
                {session ? (
                  <p className="text-ink/70">
                    {t("viaChannel", { channel: (PLACEMENTS as readonly string[]).includes(session.placementCode) ? t(`channel.${session.placementCode}`) : t("channel.other"), place: session.property?.name ?? "—" })}
                  </p>
                ) : null}
                <ul className="divide-y divide-line">
                  {order.commissions.map((row) => (
                    <li key={row.id} className="flex justify-between py-1.5">
                      <span className="text-ink/70">{row.entryType === "reversal" ? t("commissionReversal") : t("commissionAccrual")}</span>
                      <span className="tabular-nums">{row.entryType === "reversal" ? "−" : ""}{money(row.amountCents)}</span>
                    </li>
                  ))}
                </ul>
                {order.commissions.length === 0 ? <p className="text-ink/65">{t("noCommission")}</p> : null}
              </div>
            ) : (
              <p className="text-sm text-ink/65">{t("direct")}</p>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
