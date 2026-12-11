import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerLoginForm } from "@/components/partner-forms";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { partnerSalesThisMonth } from "@/lib/commission";
import { nextTier, tierBpsForSale } from "@/lib/finance";
import { partnerIdFromSession } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";
import { PartnerKit } from "@/components/partner-kit";
import { isLocale, type Locale } from "@/lib/locales";
import { PLACEMENTS } from "@/lib/places";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "—";
  return `${user.slice(0, 1)}***@${domain}`;
}

function parseDay(value: string | undefined, end: boolean): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  return new Date(`${value}T${end ? "23:59:59.999" : "00:00:00.000"}Z`);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/partners/dashboard", title: t("dashboardTitle"), description: t("dashboardDescription"), noindex: true });
}

export default async function PartnerDashboard({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ from?: string; to?: string; kit?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("partners");
  const id = await partnerIdFromSession();
  if (!id) {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="font-serif text-4xl">{t("loginTitle")}</h1>
        <div className="mt-6">
          <PartnerLoginForm />
        </div>
      </div>
    );
  }
  const from = parseDay(query.from, false);
  const to = parseDay(query.to, true);
  const createdAt = from || to ? { gte: from, lte: to } : undefined;
  const partner = await prisma.partner.findUnique({
    where: { id },
    include: {
      commissions: {
        where: createdAt ? { createdAt } : undefined,
        include: { order: true },
        orderBy: { createdAt: "desc" },
      },
      orders: {
        where: { status: "paid", ...(createdAt ? { createdAt } : {}) },
        orderBy: { createdAt: "desc" },
        take: 50,
      },
      properties: true,
    },
  });
  // A suspended partner loses the dashboard at once, even with a valid cookie.
  if (!partner || partner.status !== "active") {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <p>{t("badLogin")}</p>
      </div>
    );
  }
  const sessions = await prisma.referralSession.findMany({
    where: { partnerId: id, ...(createdAt ? { createdAt } : {}) },
  });
  const orderSessions = await prisma.referralSession.findMany({
    where: { id: { in: partner.orders.map((order) => order.referralSessionId).filter((value): value is string => Boolean(value)) } },
  });
  const sessionById = new Map(orderSessions.map((session) => [session.id, session]));
  const uiLocale = await getLocale();
  const salesThisMonth = await partnerSalesThisMonth(partner.id);
  const upcoming = nextTier(salesThisMonth);
  const openRows = await prisma.commission.findMany({
    where: { partnerId: id, status: { not: "paid" } },
    include: { order: true },
  });
  const payable = openRows
    .filter((row) => !row.order.isTest)
    .reduce((sum, row) => sum + (row.entryType === "reversal" ? -row.amountCents : row.amountCents), 0);
  const kitLocale: Locale = isLocale(query.kit ?? "") ? (query.kit as Locale) : isLocale(uiLocale) ? uiLocale : "en";
  const places = [...PLACEMENTS];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-sea">{partner.status === "active" ? t("statusActive") : partner.status}</p>
          <h1 className="font-serif text-4xl">{partner.name}</h1>
        </div>
        <LogoutButton action="/api/partners/logout" label={t("logout")} />
      </div>
      {partner.isExample ? <p className="mt-4 rounded-2xl bg-stamp/10 px-4 py-3 text-sm text-stamp">{t("exampleNote")}</p> : null}
      <form className="mt-6 flex flex-wrap items-end gap-3 text-sm" action="">
        <label>
          {t("dateFrom")}
          <input className="mt-1 block h-10 rounded-xl border border-line bg-foam px-3" type="date" name="from" defaultValue={query.from ?? ""} />
        </label>
        <label>
          {t("dateTo")}
          <input className="mt-1 block h-10 rounded-xl border border-line bg-foam px-3" type="date" name="to" defaultValue={query.to ?? ""} />
        </label>
        <Button type="submit" size="sm">{t("applyFilter")}</Button>
      </form>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-line bg-foam p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-ink/65">{t("code")}</p>
          <p className="mt-2 font-serif text-3xl">{partner.code}</p>
        </article>
        <article className="rounded-3xl border border-line bg-foam p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-ink/65">{t("rate")}</p>
          <p className="mt-2 font-serif text-3xl">{tierBpsForSale(salesThisMonth + 1) / 100}%</p>
          <p className="text-xs text-ink/65">{t("rateNote", { sales: salesThisMonth })}</p>
          <p className="mt-1 text-xs text-ink/65">
            {upcoming ? t("rateNext", { count: upcoming.salesLeft, rate: upcoming.bps / 100 }) : t("rateMax")}
          </p>
        </article>
        <article className="rounded-3xl border border-line bg-ink p-5 text-foam">
          <p className="text-xs uppercase tracking-[0.14em] text-brass">{t("payable")}</p>
          <p className="mt-2 font-serif text-3xl">{formatMoney(payable, uiLocale)}</p>
          <p className="text-xs text-foam/60">{t("payableNote")}</p>
        </article>
      </div>
      <p className="mt-4 flex flex-wrap gap-4 text-sm">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline decoration-brass underline-offset-4" href="/api/partners/export">{t("csvLedger")}</a>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline decoration-brass underline-offset-4" href="/api/partners/export?kind=statement">{t("csvStatement")}</a>
      </p>
      <h2 className="mt-10 font-serif text-3xl">{t("placements")}</h2>
      <p className="mt-2 text-sm text-ink/65">{t("placementLead")}</p>
      <div className="mt-4 overflow-x-auto rounded-3xl border border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-ink/65">
              <th className="px-5 py-3">{t("place")}</th>
              <th className="px-3 py-3 text-right">{t("visits")}</th>
              <th className="px-3 py-3 text-right">{t("purchases")}</th>
              <th className="px-5 py-3 text-right">{t("conversion")}</th>
            </tr>
          </thead>
          <tbody>
            {[...places, "other" as const].map((place) => {
              const visits = place === "other" ? null : sessions.filter((session) => session.placementCode === place).length;
              const purchases = partner.orders.filter((order) => {
                const code = sessionById.get(order.referralSessionId ?? "")?.placementCode ?? "";
                return place === "other" ? !(places as string[]).includes(code) : code === place;
              }).length;
              return (
                <tr key={place} className="border-b border-line/70 last:border-0">
                  <td className="px-5 py-2.5">{t(`placeName.${place}`)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{visits ?? "–"}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{purchases}</td>
                  <td className="px-5 py-2.5 text-right tabular-nums">
                    {visits ? `${Math.round((purchases / visits) * 100)}%` : "–"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div id="kit">
        {partner.properties.map((property) => (
          <PartnerKit key={property.id} property={property} kitLocale={kitLocale} uiLocale={uiLocale} />
        ))}
      </div>
      <h2 className="mt-10 font-serif text-3xl">{t("ledger")}</h2>
      {partner.commissions.length === 0 ? (
        <p className="mt-3 rounded-3xl border border-dashed border-line px-5 py-10 text-sm text-ink/70">{t("ledgerEmpty")}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line">
          {partner.commissions.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>
                {row.order.number}
                <span className="ml-2 text-ink/65">{row.order.isTest ? t("testAccrual") : row.status === "paid" ? t("settled") : t("liveAccrual")}</span>
              </span>
              <span className="tabular-nums">{formatMoney(row.entryType === "reversal" ? -row.amountCents : row.amountCents, uiLocale)}</span>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-10 font-serif text-3xl">{t("orders")}</h2>
      {partner.orders.length === 0 ? (
        <p className="mt-3 text-sm text-ink/70">{t("noOrders")}</p>
      ) : (
        <ul className="mt-4 space-y-2 text-sm">
          {partner.orders.map((order) => (
            <li key={order.id} className="flex justify-between gap-3 rounded-2xl border border-line px-4 py-3">
              <span>
                {order.number} · {maskEmail(order.email)} · {order.countryCode}
                {order.isTest ? ` · ${t("testAccrual")}` : ""}
              </span>
              <span>{formatMoney(order.netCents, uiLocale)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
