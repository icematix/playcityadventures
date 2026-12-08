import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminLogin, ApprovePartner, CommissionEditor, GuestCodeEditor } from "@/components/admin-panel";
import { summariseGuestCode } from "@/lib/guest-code";
import { ConfirmSettlement } from "@/components/confirm-settlement";
import { LogoutButton } from "@/components/logout-button";
import { readiness } from "@/lib/company";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { draftStatement } from "@/lib/settlement";
import { holdingDays, minimumPayoutCents, statementOrders } from "@/lib/settlements";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  if (!(await isAdmin())) return <AdminLogin />;
  const t = await getTranslations("admin");
  const from = parseDay(query.from, false);
  const to = parseDay(query.to, true);
  const createdAt = from || to ? { gte: from, lte: to } : undefined;
  const orders = await prisma.order.findMany({
    include: { partner: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const partners = await prisma.partner.findMany({ orderBy: { createdAt: "desc" } });
  const coded = await prisma.order.findMany({
    where: { discountCode: { not: "" }, ...(createdAt ? { createdAt } : {}) },
    include: { commissions: true },
  });
  const checks = readiness();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-5xl">{t("title")}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink/70">{t("lead")}</p>
        </div>
        <LogoutButton action="/api/admin/logout" label={t("logout")} />
      </div>
      <h2 className="mt-10 font-serif text-3xl">{t("readinessTitle")}</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {checks.map((item) => (
          <li key={item.id} className="flex items-center justify-between rounded-2xl border border-line px-4 py-3 text-sm">
            <span>{t(`checks.${item.id}`)}</span>
            <span className={item.ok ? "text-sea-deep" : "text-stamp"}>{item.ok ? t("ready") : t("missing")}</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 font-serif text-3xl">{t("orders")}</h2>
      {orders.length === 0 ? (
        <p className="mt-3 rounded-3xl border border-dashed border-line px-5 py-10 text-sm text-ink/70">{t("noOrders")}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line text-sm">
          {orders.map((order) => (
            <li key={order.id} className="flex flex-wrap justify-between gap-2 px-4 py-3">
              <span>
                {order.number} · {order.email} · {order.countryCode}
                {order.partner ? ` · ${order.partner.code}` : ""}
                {order.isTest ? ` · ${t("test")}` : ""}
              </span>
              <span>
                {order.status} · {formatMoney(order.grossCents, locale)}
              </span>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-10 font-serif text-3xl">{t("settlements")}</h2>
      <p className="mt-2 max-w-2xl text-sm text-ink/70">{t("settlementLead")}</p>
      <p className="mt-2 text-sm">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports">{t("csvLedger")}</a>
        {" · "}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports?kind=statements">{t("csvStatements")}</a>
      </p>
      <SettlementTable locale={locale} />
      <h2 className="mt-10 font-serif text-3xl">{t("partners")}</h2>
      <form className="mt-4 flex flex-wrap items-end gap-3 text-sm" action="">
        <label>
          {t("dateFrom")}
          <input className="mt-1 block h-10 rounded-xl border border-line bg-foam px-3" type="date" name="from" defaultValue={query.from ?? ""} />
        </label>
        <label>
          {t("dateTo")}
          <input className="mt-1 block h-10 rounded-xl border border-line bg-foam px-3" type="date" name="to" defaultValue={query.to ?? ""} />
        </label>
        <button className="h-10 rounded-xl border border-line px-3" type="submit">{t("applyFilter")}</button>
      </form>
      <ul className="mt-4 divide-y divide-line rounded-3xl border border-line text-sm">
        {partners.map((partner) => {
          const summary = summariseGuestCode(
            coded
              .filter((order) => order.partnerId === partner.id && order.discountCode === partner.guestCode)
              .map((order) => ({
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
          return (
            <li key={partner.id} className="px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>
                  {partner.name} · {partner.city} · {partner.code} · {partner.status}
                  {partner.isExample ? ` · ${t("example")}` : ""}
                </span>
                {partner.status === "pending" ? <ApprovePartner id={partner.id} /> : null}
              </div>
              <GuestCodeEditor
                id={partner.id}
                code={partner.guestCode}
                percent={Math.round(partner.guestDiscountBps / 100)}
                active={partner.guestCodeActive}
                uses={summary.uses}
                orders={summary.orders}
                gross={formatMoney(summary.grossCents, locale)}
                net={formatMoney(summary.netCents, locale)}
                commission={
                  partner.commissionEnabled && partner.commissionBps > 0
                    ? formatMoney(summary.commissionCents, locale)
                    : `${formatMoney(0, locale)} · ${t("commissionOff")}`
                }
              />
              <CommissionEditor
                id={partner.id}
                enabled={partner.commissionEnabled}
                percent={Math.round(partner.commissionBps / 100)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function parseDay(value: string | undefined, end: boolean): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  return new Date(`${value}T${end ? "23:59:59.999" : "00:00:00.000"}Z`);
}

async function SettlementTable({ locale }: { locale: string }) {
  const t = await getTranslations("admin");
  const partners = await prisma.partner.findMany({ where: { status: "active" }, orderBy: { name: "asc" } });
  const now = new Date();
  const months = [0, 1, 2].map((offset) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
  });
  const confirmed = await prisma.settlement.findMany();
  const confirmedKey = new Set(confirmed.map((row) => `${row.partnerId}:${row.year}:${row.month}`));

  return (
    <ul className="mt-4 divide-y divide-line rounded-3xl border border-line text-sm">
      {partners.flatMap((partner) =>
        months.map(({ year, month }) => {
          const key = `${partner.id}:${year}:${month}`;
          const label = `${year}-${String(month).padStart(2, "0")}`;
          if (confirmedKey.has(key)) {
            const row = confirmed.find((item) => item.partnerId === partner.id && item.year === year && item.month === month);
            return (
              <li key={key} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <span>{partner.name} · {label}{partner.isExample ? ` · ${t("example")}` : ""}</span>
                <span>{t("confirmed")} · {formatMoney(row?.amountCents ?? 0, locale)}</span>
              </li>
            );
          }
          return (
            <SettlementRow key={key} partnerId={partner.id} name={partner.name} example={partner.isExample} year={year} month={month} label={label} locale={locale} />
          );
        }),
      )}
    </ul>
  );
}

async function SettlementRow({
  partnerId,
  name,
  example,
  year,
  month,
  label,
  locale,
}: {
  partnerId: string;
  name: string;
  example: boolean;
  year: number;
  month: number;
  label: string;
  locale: string;
}) {
  const t = await getTranslations("admin");
  const draft = draftStatement(await statementOrders(partnerId), year, month, new Date(), holdingDays(), minimumPayoutCents());
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      <span>
        {name} · {label}
        {example ? ` · ${t("example")}` : ""}
        {draft.heldCount > 0 ? ` · ${t("held", { count: draft.heldCount })}` : ""}
      </span>
      {draft.amountCents > 0 ? (
        <ConfirmSettlement
          partnerId={partnerId}
          year={year}
          month={month}
          amountLabel={formatMoney(draft.amountCents, locale)}
          needsOverride={!draft.meetsMinimum}
          confirmLabel={t("confirmPay")}
          overrideLabel={t("belowMin")}
          doneLabel={t("confirmed")}
        />
      ) : (
        <span className="text-ink/50">{t("nothingToSettle")}</span>
      )}
    </li>
  );
}
