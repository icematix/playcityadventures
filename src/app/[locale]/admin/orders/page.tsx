import type { Prisma } from "@prisma/client";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Empty, OrderStatus, StatusPill } from "@/components/admin-ui";
import { Link } from "@/i18n/navigation";
import { kept } from "@/lib/admin-stats";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

const PER_PAGE = 40;

type Query = { q?: string; status?: string; test?: string; partner?: string; page?: string; from?: string; to?: string };

function day(value: string | undefined, end: boolean): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  return new Date(`${value}T${end ? "23:59:59.999" : "00:00:00.000"}Z`);
}

export default async function AdminOrders({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Query>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const q = (query.q ?? "").trim().slice(0, 80);
  const status = ["paid", "pending", "refunded"].includes(query.status ?? "") ? query.status! : "all";
  const test = ["test", "all"].includes(query.test ?? "") ? query.test! : "live";
  const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
  const from = day(query.from, false);
  const to = day(query.to, true);

  const where: Prisma.OrderWhereInput = {
    ...(test === "live" ? { isTest: false } : test === "test" ? { isTest: true } : {}),
    ...(status === "paid" ? { status: "paid", refundedCents: 0 } : {}),
    ...(status === "pending" ? { status: "pending" } : {}),
    ...(status === "refunded" ? { refundedCents: { gt: 0 } } : {}),
    ...(query.partner ? { partner: { code: query.partner } } : {}),
    ...(from || to ? { createdAt: { gte: from, lte: to } } : {}),
    ...(q
      ? {
          OR: [
            { number: { contains: q.toUpperCase() } },
            { email: { contains: q.toLowerCase() } },
            { buyerName: { contains: q } },
            { companyName: { contains: q } },
          ],
        }
      : {}),
  };
  const [orders, total, sums] = await Promise.all([
    prisma.order.findMany({
      where,
      include: { partner: true, items: true },
      orderBy: { createdAt: "desc" },
      take: PER_PAGE,
      skip: (page - 1) * PER_PAGE,
    }),
    prisma.order.count({ where }),
    prisma.order.findMany({ where: { ...where, status: "paid" }, select: { grossCents: true, refundedCents: true } }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Brussels" });
  const link = (patch: Partial<Query>) => {
    const next = { q, status, test, partner: query.partner, from: query.from, to: query.to, page: String(page), ...patch };
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) {
      if (!value || (key === "status" && value === "all") || (key === "test" && value === "live") || (key === "page" && value === "1")) continue;
      params.set(key, value);
    }
    const s = params.toString();
    return `/admin/orders${s ? `?${s}` : ""}`;
  };

  return (
    <div className="space-y-5">
      <form className="flex flex-wrap items-end gap-3 rounded-3xl border border-line bg-white p-4 text-sm" action="">
        <label className="flex min-w-[220px] flex-1 flex-col gap-1">
          <span className="text-xs font-medium text-ink/65">{t("searchLabel")}</span>
          <input name="q" defaultValue={q} placeholder={t("searchPlaceholder")} className="h-10 rounded-xl border border-line px-3" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-ink/65">{t("filterStatus")}</span>
          <select name="status" defaultValue={status} className="h-10 rounded-xl border border-line bg-white px-3">
            <option value="all">{t("all")}</option>
            <option value="paid">{t("status.paid")}</option>
            <option value="pending">{t("status.pending")}</option>
            <option value="refunded">{t("status.refunded")}</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-ink/65">{t("filterKind")}</span>
          <select name="test" defaultValue={test} className="h-10 rounded-xl border border-line bg-white px-3">
            <option value="live">{t("liveOnly")}</option>
            <option value="test">{t("testOnly")}</option>
            <option value="all">{t("all")}</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-ink/65">{t("from")}</span>
          <input type="date" name="from" defaultValue={query.from} className="h-10 rounded-xl border border-line px-3" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-ink/65">{t("to")}</span>
          <input type="date" name="to" defaultValue={query.to} className="h-10 rounded-xl border border-line px-3" />
        </label>
        {query.partner ? <input type="hidden" name="partner" value={query.partner} /> : null}
        <button className="h-10 rounded-full bg-sea-night px-5 font-medium text-foam">{t("apply")}</button>
        <Link href="/admin/orders" className="h-10 content-center px-2 text-ink/65 underline underline-offset-4">
          {t("reset")}
        </Link>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-ink/70">
          {t("resultCount", { count: total })}
          {sums.length ? ` · ${t("paidSum", { amount: formatMoney(kept(sums), locale) })}` : ""}
          {query.partner ? (
            <>
              {" · "}
              <StatusPill tone="muted">{query.partner}</StatusPill>
            </>
          ) : null}
        </p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="underline decoration-brass underline-offset-4" href="/api/admin/exports?kind=orders">
          {t("csvOrders")}
        </a>
      </div>

      {orders.length === 0 ? (
        <Empty>{t("noMatches")}</Empty>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-line bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-ink/65">
                <th className="px-4 py-3">{t("col.order")}</th>
                <th className="px-3 py-3">{t("col.date")}</th>
                <th className="px-3 py-3">{t("col.buyer")}</th>
                <th className="px-3 py-3">{t("col.games")}</th>
                <th className="px-3 py-3">{t("col.status")}</th>
                <th className="px-4 py-3 text-right">{t("col.amount")}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-line/70 align-top last:border-0 hover:bg-paper">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${order.number}`} className="font-medium underline decoration-brass underline-offset-4">
                      {order.number}
                    </Link>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {order.partner ? <StatusPill tone="muted">{order.partner.code}</StatusPill> : null}
                      {order.isTest ? <StatusPill tone="warn">{t("test")}</StatusPill> : null}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-ink/70">{date.format(order.createdAt)}</td>
                  <td className="px-3 py-3">
                    <div>{order.buyerName || "—"}</div>
                    <div className="text-xs text-ink/65">
                      {order.email} · {order.countryCode}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-ink/80">
                    {order.items.map((item) => (
                      <div key={item.id}>
                        {item.quantity > 1 ? `${item.quantity}× ` : ""}
                        {item.name} <span className="text-xs uppercase text-ink/65">{item.locale}</span>
                      </div>
                    ))}
                  </td>
                  <td className="px-3 py-3">
                    <OrderStatus status={order.status} refunded={order.refundedCents} t={t} />
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatMoney(order.grossCents, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 ? (
        <nav className="flex items-center justify-center gap-3 text-sm">
          {page > 1 ? <Link href={link({ page: String(page - 1) })} className="rounded-full border border-line px-4 py-2">←</Link> : null}
          <span className="text-ink/65">{t("pageOf", { page, pages })}</span>
          {page < pages ? <Link href={link({ page: String(page + 1) })} className="rounded-full border border-line px-4 py-2">→</Link> : null}
        </nav>
      ) : null}
    </div>
  );
}
