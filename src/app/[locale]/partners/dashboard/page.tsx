import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerLoginForm } from "@/components/partner-forms";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { siteUrl } from "@/lib/company";
import { partnerIdFromSession } from "@/lib/session";
import { LogoutButton } from "@/components/logout-button";

function maskEmail(email: string) {
  const [user, domain] = email.split("@");
  if (!user || !domain) return "—";
  return `${user.slice(0, 1)}***@${domain}`;
}

export default async function PartnerDashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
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
  const partner = await prisma.partner.findUnique({
    where: { id },
    include: {
      commissions: { include: { order: true }, orderBy: { createdAt: "desc" } },
      orders: { where: { status: "paid" }, orderBy: { createdAt: "desc" }, take: 20 },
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
  const uiLocale = await getLocale();
  const payable = partner.commissions
    .filter((row) => !row.order.isTest)
    .reduce((sum, row) => sum + (row.entryType === "reversal" ? -row.amountCents : row.amountCents), 0);
  const link = `${siteUrl()}/${uiLocale}?ref=${partner.code}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-sea">{partner.status}</p>
          <h1 className="font-serif text-4xl">{partner.name}</h1>
        </div>
        <LogoutButton action="/api/partners/logout" label={t("logout")} />
      </div>
      {partner.isExample ? <p className="mt-4 rounded-2xl bg-stamp/10 px-4 py-3 text-sm text-stamp">{t("exampleNote")}</p> : null}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-line bg-foam p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{t("code")}</p>
          <p className="mt-2 font-serif text-3xl">{partner.code}</p>
        </article>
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
      </div>
      <p className="mt-4 break-all text-sm">
        {t("link")}: {link}
      </p>
      {partner.properties.length > 0 ? (
        <div className="mt-8">
          <h2 className="font-serif text-3xl">{t("properties")}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {partner.properties.map((property) => (
              <li key={property.id} className="rounded-2xl border border-line px-4 py-3">
                <p className="font-medium">{property.name}</p>
                <p className="mt-1 break-all text-ink/70">/{uiLocale}/p/{property.slug}</p>
                <p className="mt-2 flex flex-wrap gap-3">
                  <a className="underline decoration-brass underline-offset-4" href={`/api/properties/${property.publicId}/qr?place=room&locale=${uiLocale}`}>
                    QR SVG
                  </a>
                  <a className="underline decoration-brass underline-offset-4" href={`/api/properties/${property.publicId}/qr?format=png&place=room&locale=${uiLocale}`}>
                    QR PNG
                  </a>
                  <a className="underline decoration-brass underline-offset-4" href={`/api/properties/${property.publicId}/kit`}>
                    {t("kit")}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <h2 className="mt-10 font-serif text-3xl">{t("ledger")}</h2>
      {partner.commissions.length === 0 ? (
        <p className="mt-3 rounded-3xl border border-dashed border-line px-5 py-10 text-sm text-ink/70">{t("ledgerEmpty")}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line">
          {partner.commissions.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>
                {row.order.number}
                <span className="ml-2 text-ink/50">{row.order.isTest ? t("testAccrual") : t("liveAccrual")}</span>
              </span>
              <span className="tabular-nums">{formatMoney(row.amountCents, uiLocale)}</span>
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
      <Button asChild variant="outline" className="mt-8">
        <a href={link}>{t("openLink")}</a>
      </Button>
    </div>
  );
}
