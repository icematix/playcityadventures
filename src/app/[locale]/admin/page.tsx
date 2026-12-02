import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminLogin, ApprovePartner } from "@/components/admin-panel";
import { LogoutButton } from "@/components/logout-button";
import { readiness } from "@/lib/company";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { isAdmin } from "@/lib/session";

export default async function AdminPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return <AdminLogin />;
  const t = await getTranslations("admin");
  const orders = await prisma.order.findMany({
    include: { partner: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const partners = await prisma.partner.findMany({ orderBy: { createdAt: "desc" } });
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
      <h2 className="mt-10 font-serif text-3xl">{t("partners")}</h2>
      <ul className="mt-4 divide-y divide-line rounded-3xl border border-line text-sm">
        {partners.map((partner) => (
          <li key={partner.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <span>
              {partner.name} · {partner.city} · {partner.code} · {partner.status}
              {partner.isExample ? ` · ${t("example")}` : ""}
            </span>
            {partner.status === "pending" ? <ApprovePartner id={partner.id} /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
