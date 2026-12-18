import { notFound } from "next/navigation";
import { FlaskConical } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { SimulatePay } from "@/components/simulate-pay";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { sha256 } from "@/lib/secrets";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ScopedMessages } from "@/components/scoped-messages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/checkout/simulate", title: t("checkoutTitle"), noindex: true });
}

export default async function SimulatePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ order?: string; n?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  if (!query.order || !query.n) notFound();
  const order = await prisma.order.findUnique({
    where: { number: query.order },
    include: { items: true },
  });
  if (!order || order.paymentNonceHash !== sha256(query.n)) notFound();
  const t = await getTranslations("simulate");

  return (
    <>
      <PageHero
        eyebrow={
          <span className="inline-flex items-center gap-1.5 text-stamp">
            <FlaskConical className="size-4" aria-hidden />
            {t("kicker")}
          </span>
        }
        title={t("title")}
        lead={t("warning")}
        seed={`pay-${order.number}`}
      />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-xl rounded-[28px] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/65">{order.number}</p>
            <p className="font-serif text-4xl font-semibold tabular-nums text-sea-night">
              {formatMoney(order.grossCents, locale)}
            </p>
          </div>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                <span className="font-medium text-sea-night">{item.name}</span>
                <span className="shrink-0 text-ink/65">
                  {item.locale.toUpperCase()} · × {item.quantity}
                </span>
              </li>
            ))}
          </ul>
          {order.status === "paid" ? (
            <p className="mt-5 rounded-2xl bg-sand/70 p-4 text-sm leading-6 text-ink/75">{t("already")}</p>
          ) : (
            <ScopedMessages namespaces={["simulate"]}><SimulatePay orderNumber={order.number} nonce={query.n} /></ScopedMessages>
          )}
        </div>
      </div>
    </>
  );
}
