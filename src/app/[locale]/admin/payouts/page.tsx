import { getTranslations, setRequestLocale } from "next-intl/server";
import { MarkPaid, MarkUnpaid } from "@/components/admin-actions";
import { ConfirmSettlement } from "@/components/confirm-settlement";
import { Empty, Kpi, Panel, StatusPill } from "@/components/admin-ui";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { formatIban } from "@/lib/iban";
import { formatMoney } from "@/lib/money";
import { belgianDay } from "@/lib/pageview";
import { draftStatement } from "@/lib/settlement";
import { holdingDays, minimumPayoutCents, statementOrders } from "@/lib/settlements";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminPayouts({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const [settlements, commissions] = await Promise.all([
    prisma.settlement.findMany({
      include: { partner: { select: { id: true, name: true, code: true, payoutName: true, iban: true, bic: true, isExample: true } } },
      orderBy: [{ year: "desc" }, { month: "desc" }],
    }),
    prisma.commission.findMany({
      where: { order: { isTest: false }, partner: { commissionBps: { gt: 0 } } },
      select: { partnerId: true, amountCents: true, entryType: true, settlementItem: { select: { id: true } } },
    }),
  ]);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Europe/Brussels" });
  const month = (row: { year: number; month: number }) => `${row.year}-${String(row.month).padStart(2, "0")}`;
  const toPay = settlements.filter((row) => !row.paidAt);
  const paid = settlements.filter((row) => row.paidAt).sort((a, b) => (b.paidAt?.getTime() ?? 0) - (a.paidAt?.getTime() ?? 0));
  const toPayCents = toPay.reduce((sum, row) => sum + row.amountCents, 0);
  const paidCents = paid.reduce((sum, row) => sum + (row.paidCents ?? 0), 0);

  const balances = new Map<string, { name: string; code: string; earned: number; open: number; confirmed: number; paid: number; due: number }>();
  const partners = await prisma.partner.findMany({
    where: { commissionBps: { gt: 0 } },
    select: { id: true, name: true, code: true },
  });
  const nameOf = new Map(partners.map((p) => [p.id, p]));
  const balance = (id: string) => {
    let entry = balances.get(id);
    if (!entry) {
      const p = nameOf.get(id);
      entry = { name: p?.name ?? id, code: p?.code ?? "", earned: 0, open: 0, confirmed: 0, paid: 0, due: 0 };
      balances.set(id, entry);
    }
    return entry;
  };
  for (const row of commissions) {
    const cents = row.entryType === "reversal" ? -row.amountCents : row.amountCents;
    const entry = balance(row.partnerId);
    entry.earned += cents;
    if (!row.settlementItem) entry.open += cents;
  }
  for (const row of settlements) {
    const entry = balance(row.partnerId);
    entry.confirmed += row.amountCents;
    if (row.paidAt) entry.paid += row.paidCents ?? 0;
    else entry.due += row.amountCents;
  }
  const balanceRows = [...balances.entries()].sort((a, b) => b[1].due - a[1].due || b[1].earned - a[1].earned);
  const today = belgianDay(new Date());

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <Kpi label={t("pay.toPay")} value={formatMoney(toPayCents, locale)} note={t("pay.toPayNote", { count: toPay.length })} />
        <Kpi label={t("pay.paidTotal")} value={formatMoney(paidCents, locale)} note={t("pay.paidTotalNote", { count: paid.length })} />
        <Kpi
          label={t("pay.open")}
          value={formatMoney(balanceRows.reduce((sum, [, row]) => sum + row.open, 0), locale)}
          note={t("pay.openNote")}
        />
      </div>

      <Panel title={t("pay.toPayTitle")}>
        <p className="mb-4 max-w-2xl text-sm text-ink/70">{t("pay.toPayLead")}</p>
        {toPay.length === 0 ? (
          <Empty>{t("pay.nothingToPay")}</Empty>
        ) : (
          <ul className="divide-y divide-line rounded-2xl border border-line text-sm">
            {toPay.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <p className="font-medium">
                    <Link href={`/admin/partners/${row.partner.id}`} className="hover:text-sea">{row.partner.name}</Link>
                    <span className="ml-2 font-normal text-ink/65">{month(row)} · {formatMoney(row.amountCents, locale)}</span>
                    {row.partner.isExample ? <span className="ml-2"><StatusPill tone="muted">{t("example")}</StatusPill></span> : null}
                  </p>
                  <p className="mt-1 text-xs text-ink/65">
                    {row.partner.iban ? (
                      <>
                        <span className="font-mono">{formatIban(row.partner.iban)}</span>
                        {row.partner.bic ? ` · ${row.partner.bic}` : ""}
                        {` · ${row.partner.payoutName || row.partner.name}`}
                      </>
                    ) : (
                      <Link href={`/admin/partners/${row.partner.id}`} className="text-stamp underline underline-offset-4">{t("pay.addIban")}</Link>
                    )}
                    {` · ${t("confirmedOn", { date: date.format(row.confirmedAt) })}`}
                  </p>
                </div>
                <MarkPaid id={row.id} amountCents={row.amountCents} today={today} hasIban={Boolean(row.partner.iban)} />
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel
        title={t("settlements")}
        action={
          <span className="flex gap-4 text-sm">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports">{t("csvLedger")}</a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports?kind=statements">{t("csvStatements")}</a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports?kind=payouts">{t("pay.csv")}</a>
          </span>
        }
      >
        <p className="mb-4 max-w-2xl text-sm text-ink/70">{t("settlementLead")}</p>
        <SettlementTable locale={locale} />
      </Panel>

      <Panel title={t("pay.balanceTitle")}>
        {balanceRows.length === 0 ? (
          <Empty>{t("noCommission")}</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink/65">
                  <th className="py-2">{t("col.partner")}</th>
                  <th className="py-2 text-right">{t("pay.earned")}</th>
                  <th className="py-2 text-right">{t("pay.openCol")}</th>
                  <th className="py-2 text-right">{t("pay.due")}</th>
                  <th className="py-2 text-right">{t("pay.paidCol")}</th>
                </tr>
              </thead>
              <tbody>
                {balanceRows.map(([id, row]) => (
                  <tr key={id} className="border-b border-line/60 last:border-0">
                    <td className="py-2">
                      <Link href={`/admin/partners/${id}`} className="hover:text-sea">{row.name}</Link>
                      <span className="ml-2 text-xs text-ink/65">{row.code}</span>
                    </td>
                    <td className="py-2 text-right tabular-nums">{formatMoney(row.earned, locale)}</td>
                    <td className="py-2 text-right tabular-nums">{formatMoney(row.open, locale)}</td>
                    <td className={`py-2 text-right tabular-nums ${row.due > 0 ? "font-medium text-stamp" : ""}`}>{formatMoney(row.due, locale)}</td>
                    <td className="py-2 text-right tabular-nums">{formatMoney(row.paid, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-3 text-xs text-ink/65">{t("pay.balanceNote")}</p>
      </Panel>

      <Panel title={t("payoutHistory")}>
        {paid.length === 0 ? (
          <p className="text-sm text-ink/65">{t("pay.nothingPaid")}</p>
        ) : (
          <ul className="divide-y divide-line text-sm">
            {paid.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span>
                  {row.partner.name} · {month(row)}
                  <span className="ml-2 text-ink/65">
                    {t("pay.paidOn", { date: date.format(row.paidAt as Date) })}
                    {row.paidReference ? ` · ${row.paidReference}` : ""}
                    {row.paidIban ? ` · ${t("pay.toAccount", { last: row.paidIban.slice(-4) })}` : ""}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  {row.paidCents !== row.amountCents ? (
                    <StatusPill tone="warn">{t("pay.differs", { amount: formatMoney(row.amountCents, locale) })}</StatusPill>
                  ) : null}
                  <span className="tabular-nums">{formatMoney(row.paidCents ?? 0, locale)}</span>
                  <MarkUnpaid id={row.id} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

async function SettlementTable({ locale }: { locale: string }) {
  const t = await getTranslations("admin");
  const partners = await prisma.partner.findMany({
    where: { status: "active", commissionBps: { gt: 0 } },
    orderBy: { name: "asc" },
  });
  const now = new Date();
  const months = [0, 1, 2].map((offset) => {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
  });
  const confirmed = await prisma.settlement.findMany();
  const confirmedKey = new Set(confirmed.map((row) => `${row.partnerId}:${row.year}:${row.month}`));

  if (partners.length === 0) return <p className="text-sm text-ink/65">{t("noActivePartners")}</p>;
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line text-sm">
      {partners.flatMap((partner) =>
        months.map(({ year, month }) => {
          const key = `${partner.id}:${year}:${month}`;
          const label = `${year}-${String(month).padStart(2, "0")}`;
          if (confirmedKey.has(key)) {
            const row = confirmed.find((item) => item.partnerId === partner.id && item.year === year && item.month === month);
            return (
              <li key={key} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <span>{partner.name} · {label}{partner.isExample ? ` · ${t("example")}` : ""}</span>
                <span className="flex items-center gap-2">
                  {t("confirmed")} · {formatMoney(row?.amountCents ?? 0, locale)}
                  <StatusPill tone={row?.paidAt ? "good" : "warn"}>{row?.paidAt ? t("pay.paid") : t("pay.unpaid")}</StatusPill>
                </span>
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
        <span className="text-ink/65">{t("nothingToSettle")}</span>
      )}
    </li>
  );
}
