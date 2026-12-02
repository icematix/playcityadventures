import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SimulatePay } from "@/components/simulate-pay";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { sha256 } from "@/lib/secrets";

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
    <div className="mx-auto max-w-xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stamp">{t("kicker")}</p>
      <h1 className="mt-2 font-serif text-4xl">{t("title")}</h1>
      <p className="mt-3 text-sm leading-6 text-ink/75">{t("warning")}</p>
      <div className="mt-6 rounded-3xl border border-line bg-foam p-5">
        <p className="text-sm text-ink/60">{order.number}</p>
        <p className="mt-1 font-serif text-4xl">{formatMoney(order.grossCents, locale)}</p>
        <ul className="mt-4 space-y-1 text-sm">
          {order.items.map((item) => (
            <li key={item.id}>
              {item.name} · {item.locale.toUpperCase()} · × {item.quantity}
            </li>
          ))}
        </ul>
        {order.status === "paid" ? (
          <p className="mt-4 text-sm">{t("already")}</p>
        ) : (
          <SimulatePay orderNumber={order.number} nonce={query.n} />
        )}
      </div>
    </div>
  );
}
