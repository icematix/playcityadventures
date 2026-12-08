import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerLoginForm } from "@/components/partner-forms";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { siteUrl } from "@/lib/company";
import { partnerIdFromSession } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";
import { KIT_PIECES } from "@/content/kit";
import { summariseGuestCode } from "@/lib/guest-code";
import { PLACEMENTS } from "@/lib/places";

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

export default async function PartnerDashboard({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ from?: string; to?: string }>;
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
  if (!partner) {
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
  const openRows = await prisma.commission.findMany({
    where: { partnerId: id, status: { not: "paid" } },
    include: { order: true },
  });
  const payable = openRows
    .filter((row) => !row.order.isTest)
    .reduce((sum, row) => sum + (row.entryType === "reversal" ? -row.amountCents : row.amountCents), 0);
  const guestOrders = await prisma.order.findMany({
    where: { partnerId: id, discountCode: partner.guestCode, ...(createdAt ? { createdAt } : {}) },
    include: { commissions: true },
  });
  const guestSummary = summariseGuestCode(
    guestOrders.map((order) => ({
      status: order.status,
      isTest: order.isTest,
      grossCents: order.grossCents,
      netCents: order.netCents,
      discountCode: order.discountCode,
      commissionCents: order.commissions.reduce(
        (sum, entry) => sum + (entry.entryType === "reversal" ? -entry.amountCents : entry.amountCents),
        0,
      ),
    })),
    partner.guestCode,
  );
  const link = `${siteUrl()}/${uiLocale}?ref=${partner.code}`;
  const places = [...PLACEMENTS];
  const commissionOn = partner.commissionEnabled && partner.commissionBps > 0;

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
          <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{t("code")}</p>
          <p className="mt-2 font-serif text-3xl">{partner.code}</p>
        </article>
        {commissionOn ? (
          <>
            <article className="rounded-3xl border border-line bg-foam p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{t("rate")}</p>
              <p className="mt-2 font-serif text-3xl">{partner.commissionBps / 100}%</p>
              <p className="text-xs text-ink/55">{t("rateNote")}</p>
            </article>
            <article className="rounded-3xl border border-line bg-ink p-5 text-foam">
              <p className="text-xs uppercase tracking-[0.14em] text-brass">{t("payable")}</p>
              <p className="mt-2 font-serif text-3xl">{formatMoney(payable, uiLocale)}</p>
              <p className="text-xs text-foam/60">{t("payableNote")}</p>
            </article>
          </>
        ) : null}
      </div>
      <article className="mt-4 rounded-3xl border border-line bg-foam p-5">
        <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{t("guestCode")}</p>
        <p className="mt-2 font-serif text-3xl">{partner.guestCode || "—"}</p>
        <p className="text-sm text-ink/70">
          {partner.guestCodeActive ? t("guestOn", { percent: Math.round(partner.guestDiscountBps / 100) }) : t("guestOff")}
        </p>
        <p className="mt-2 text-sm">
          {t("guestUses", { count: guestSummary.uses })} · {t("guestOrders", { count: guestSummary.orders })} · {t("guestRevenue")} {formatMoney(guestSummary.grossCents, uiLocale)} · {formatMoney(guestSummary.netCents, uiLocale)}
          {commissionOn ? ` · ${formatMoney(guestSummary.commissionCents, uiLocale)}` : ""}
        </p>
      </article>
      {commissionOn ? (
        <p className="mt-4 flex flex-wrap gap-4 text-sm">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="underline decoration-brass underline-offset-4" href="/api/partners/export">{t("csvLedger")}</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="underline decoration-brass underline-offset-4" href="/api/partners/export?kind=statement">{t("csvStatement")}</a>
        </p>
      ) : (
        <p className="mt-4 text-sm">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="underline decoration-brass underline-offset-4" href="/api/partners/export?kind=activity">{t("csvActivity")}</a>
        </p>
      )}
      <h2 className="mt-10 font-serif text-3xl">{t("placements")}</h2>
      <p className="mt-2 text-sm text-ink/60">{t("placementLead")}</p>
      <table className="mt-4 w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-[0.12em] text-ink/50">
            <th className="py-2">{t("place")}</th>
            <th>{t("visits")}</th>
            <th>{t("purchases")}</th>
          </tr>
        </thead>
        <tbody>
          {places.map((place) => {
            const visits = sessions.filter((session) => session.placementCode === place).length;
            const purchases = partner.orders.filter((order) => sessionById.get(order.referralSessionId ?? "")?.placementCode === place).length;
            return (
              <tr key={place} className="border-b border-line/70">
                <td className="py-2">{t(`placeName.${place}`)}</td>
                <td>{visits}</td>
                <td>{purchases}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {partner.properties.length > 0 ? (
        <div className="mt-10">
          <h2 className="font-serif text-3xl">{t("kitTitle")}</h2>
          <p className="mt-2 text-sm text-ink/70">{t("kitLead")}</p>
          {partner.properties.map((property) => (
            <div key={property.id} className="mt-4 rounded-2xl border border-line p-4">
              <p className="font-medium">{property.name}{property.isExample ? ` · ${t("exampleBadge")}` : ""}</p>
              <p className="mt-1 break-all text-sm text-ink/70">
                {t("guestLink")}: /{uiLocale}/p/{property.slug}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                <li>
                  <a className="text-sm underline decoration-brass underline-offset-4" href={`/api/properties/${property.publicId}/qr?format=png&place=website&locale=${uiLocale}`}>
                    {t("qrImage")}
                  </a>
                </li>
                {KIT_PIECES.map((piece) => (
                  <li key={piece}>
                    <a className="text-sm underline decoration-brass underline-offset-4" href={`/api/properties/${property.publicId}/kit?piece=${piece}&locale=${uiLocale}`}>
                      {t(`kitPiece.${piece}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
      {commissionOn ? (
        <>
          <h2 className="mt-10 font-serif text-3xl">{t("ledger")}</h2>
          {partner.commissions.length === 0 ? (
            <p className="mt-3 rounded-3xl border border-dashed border-line px-5 py-10 text-sm text-ink/70">{t("ledgerEmpty")}</p>
          ) : (
            <ul className="mt-4 divide-y divide-line rounded-3xl border border-line">
              {partner.commissions.map((row) => (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                  <span>
                    {row.order.number}
                    <span className="ml-2 text-ink/50">{row.order.isTest ? t("testAccrual") : row.status === "paid" ? t("settled") : t("liveAccrual")}</span>
                  </span>
                  <span className="tabular-nums">{formatMoney(row.entryType === "reversal" ? -row.amountCents : row.amountCents, uiLocale)}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : null}
      <h2 className="mt-10 font-serif text-3xl">{t("orders")}</h2>
      {partner.orders.length === 0 ? (
        <p className="mt-3 text-sm text-ink/70">{t("noOrders")}</p>
      ) : (
        <ul className="mt-4 space-y-2 text-sm">
          {partner.orders.map((order) => (
            <li key={order.id} className="flex justify-between gap-3 rounded-2xl border border-line px-4 py-3">
              <span>
                {order.number} · {maskEmail(order.email)} · {order.countryCode}
                {order.isTest ? ` · ${commissionOn ? t("testAccrual") : t("testOrder")}` : ""}
              </span>
              <span>{formatMoney(order.netCents, uiLocale)}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 break-all text-sm">{t("link")}: {link}</p>
    </div>
  );
}
