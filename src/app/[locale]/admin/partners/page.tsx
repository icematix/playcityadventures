import { getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerActions } from "@/components/admin-actions";
import { Empty, Panel, partnerTone, StatusPill } from "@/components/admin-ui";
import { Link } from "@/i18n/navigation";
import { monthStartUtc } from "@/lib/admin-stats";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { PLACEMENTS } from "@/lib/places";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "active", "suspended", "rejected"] as const;

export default async function AdminPartners({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string; q?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const status = (STATUSES as readonly string[]).includes(query.status ?? "") ? query.status! : "all";
  const q = (query.q ?? "").trim().slice(0, 80);
  const thisMonth = monthStartUtc(0);
  const thirtyDays = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [partners, counts, sessions] = await Promise.all([
    prisma.partner.findMany({
      where: {
        ...(status === "all" ? {} : { status }),
        ...(q ? { OR: [{ name: { contains: q } }, { code: { contains: q.toUpperCase() } }, { email: { contains: q.toLowerCase() } }, { city: { contains: q } }] } : {}),
      },
      include: {
        orders: { where: { status: "paid", isTest: false }, select: { grossCents: true, refundedCents: true, createdAt: true } },
        commissions: { where: { settlementItem: null, order: { isTest: false } }, select: { amountCents: true, entryType: true } },
      },
      orderBy: [{ createdAt: "desc" }],
    }),
    prisma.partner.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.referralSession.findMany({ where: { createdAt: { gte: thirtyDays } }, select: { partnerId: true, placementCode: true } }),
  ]);
  const countOf = (s: string) => counts.find((row) => row.status === s)?._count._all ?? 0;
  const visitsBy = new Map<string, number>();
  for (const s of sessions) if (s.partnerId) visitsBy.set(s.partnerId, (visitsBy.get(s.partnerId) ?? 0) + 1);
  const channelTotals = PLACEMENTS.map((place) => ({ place, visits: sessions.filter((s) => s.placementCode === place).length }));
  const otherVisits = sessions.length - channelTotals.reduce((sum, row) => sum + row.visits, 0);
  const pending = partners.filter((partner) => partner.status === "pending");
  const rest = partners.filter((partner) => partner.status !== "pending");
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Europe/Brussels" });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {(["all", ...STATUSES] as const).map((s) => (
          <Link
            key={s}
            href={s === "all" ? "/admin/partners" : `/admin/partners?status=${s}`}
            className={`rounded-full border px-4 py-1.5 ${status === s ? "border-sea-night bg-sea-night text-foam" : "border-line bg-white hover:bg-sand"}`}
          >
            {s === "all" ? t("all") : t(`pstatus.${s}`)} <span className="opacity-60">{s === "all" ? counts.reduce((n, row) => n + row._count._all, 0) : countOf(s)}</span>
          </Link>
        ))}
        <form className="ml-auto" action="">
          {status !== "all" ? <input type="hidden" name="status" value={status} /> : null}
          <input name="q" defaultValue={q} placeholder={t("partnerSearch")} className="h-9 w-56 rounded-full border border-line px-4" />
        </form>
      </div>

      {pending.length > 0 ? (
        <Panel title={t("applications")}>
          <ul className="divide-y divide-line text-sm">
            {pending.map((partner) => (
              <li key={partner.id} className="flex flex-wrap items-start justify-between gap-4 py-3">
                <div>
                  <Link href={`/admin/partners/${partner.id}`} className="font-medium underline decoration-brass underline-offset-4">
                    {partner.name}
                  </Link>
                  <p className="text-ink/65">
                    {partner.kind} · {partner.city}, {partner.countryCode} · {partner.contactName} · {partner.email}
                  </p>
                  <p className="text-xs text-ink/50">{t("appliedOn", { date: date.format(partner.createdAt) })}</p>
                </div>
                <PartnerActions id={partner.id} status={partner.status} />
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}

      {rest.length === 0 && pending.length === 0 ? (
        <Empty>{t("noPartners")}</Empty>
      ) : rest.length > 0 ? (
        <div className="overflow-x-auto rounded-3xl border border-line bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink/50">
                <th className="px-4 py-3">{t("col.partner")}</th>
                <th className="px-3 py-3">{t("col.status")}</th>
                <th className="px-3 py-3 text-right">{t("col.visits30")}</th>
                <th className="px-3 py-3 text-right">{t("col.salesMonth")}</th>
                <th className="px-3 py-3 text-right">{t("col.salesTotal")}</th>
                <th className="px-4 py-3 text-right">{t("col.openCommission")}</th>
              </tr>
            </thead>
            <tbody>
              {rest.map((partner) => {
                const open = partner.commissions.reduce((sum, row) => sum + (row.entryType === "reversal" ? -row.amountCents : row.amountCents), 0);
                const month = partner.orders.filter((order) => order.createdAt >= thisMonth).length;
                const total = partner.orders.reduce((sum, order) => sum + order.grossCents - order.refundedCents, 0);
                return (
                  <tr key={partner.id} className="border-b border-line/70 last:border-0 hover:bg-paper">
                    <td className="px-4 py-3">
                      <Link href={`/admin/partners/${partner.id}`} className="font-medium underline decoration-brass underline-offset-4">
                        {partner.name}
                      </Link>
                      <div className="text-xs text-ink/55">
                        {partner.code} · {partner.city}, {partner.countryCode}
                        {partner.isExample ? ` · ${t("example")}` : ""}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <StatusPill tone={partnerTone(partner.status)}>{t(`pstatus.${partner.status}`)}</StatusPill>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums">{visitsBy.get(partner.id) ?? 0}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{month}</td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {partner.orders.length} · {formatMoney(total, locale)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">{formatMoney(open, locale)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}

      <Panel title={t("channelsTitle")}>
        <p className="mb-3 text-sm text-ink/60">{t("channelsLead")}</p>
        <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {[...channelTotals, { place: "other", visits: otherVisits }].map((row) => (
            <li key={row.place} className="flex justify-between rounded-2xl border border-line px-4 py-2.5">
              <span>{t(`channel.${row.place}`)}</span>
              <span className="tabular-nums">{row.visits}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
