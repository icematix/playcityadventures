import { getTranslations, setRequestLocale } from "next-intl/server";
import { ConfirmSettlement } from "@/components/confirm-settlement";
import { Panel } from "@/components/admin-ui";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { draftStatement } from "@/lib/settlement";
import { holdingDays, minimumPayoutCents, statementOrders } from "@/lib/settlements";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminPayouts({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const history = await prisma.settlement.findMany({
    include: { partner: true },
    orderBy: { confirmedAt: "desc" },
    take: 50,
  });
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Europe/Brussels" });
  return (
    <div className="space-y-6">
      <Panel
        title={t("settlements")}
        action={
          <span className="flex gap-4 text-sm">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports">{t("csvLedger")}</a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports?kind=statements">{t("csvStatements")}</a>
          </span>
        }
      >
        <p className="mb-4 max-w-2xl text-sm text-ink/70">{t("settlementLead")}</p>
        <SettlementTable locale={locale} />
      </Panel>
      <Panel title={t("payoutHistory")}>
        {history.length === 0 ? (
          <p className="text-sm text-ink/65">{t("noSettlements")}</p>
        ) : (
          <ul className="divide-y divide-line text-sm">
            {history.map((row) => (
              <li key={row.id} className="flex flex-wrap justify-between gap-2 py-2.5">
                <span>
                  {row.partner.name} · {row.year}-{String(row.month).padStart(2, "0")}
                  <span className="ml-2 text-ink/65">{t("confirmedOn", { date: date.format(row.confirmedAt) })}</span>
                </span>
                <span className="tabular-nums">{formatMoney(row.amountCents, locale)}</span>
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
  const partners = await prisma.partner.findMany({ where: { status: "active" }, orderBy: { name: "asc" } });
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
        <span className="text-ink/65">{t("nothingToSettle")}</span>
      )}
    </li>
  );
}
