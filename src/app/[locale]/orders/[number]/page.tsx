import { getTranslations, setRequestLocale } from "next-intl/server";
import { LookupForm } from "@/components/lookup-form";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { sha256 } from "@/lib/secrets";

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; number: string }>;
  searchParams: Promise<{ t?: string; session_id?: string }>;
}) {
  const { locale, number } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("order");

  if (query.session_id) {
    await confirmStripe(query.session_id, number).catch(() => undefined);
  }

  const order = await prisma.order.findUnique({
    where: { number },
    include: { items: { include: { product: { include: { files: true } } } } },
  });
  const grant = query.t
    ? await prisma.downloadGrant.findUnique({ where: { tokenHash: sha256(query.t) } })
    : null;
  const unlocked = Boolean(order && grant && grant.orderId === order.id && grant.expiresAt > new Date());

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-5xl tracking-tight">{t("title")}</h1>
      {!order ? (
        <p className="mt-4">{t("missing")}</p>
      ) : (
        <div className="mt-6 rounded-3xl border border-line bg-foam p-5">
          <p className="text-sm text-ink/60">{order.number}</p>
          <p className="mt-1 font-serif text-4xl">{formatMoney(order.grossCents, locale)}</p>
          <p className="mt-2 text-sm">
            {order.status === "paid" ? t("paid") : t("pending")}
            {order.isTest ? ` · ${t("test")}` : ""}
          </p>
          <dl className="mt-4 grid gap-1 text-sm text-ink/75">
            <div className="flex justify-between">
              <dt>{t("net")}</dt>
              <dd>{formatMoney(order.netCents, locale)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>{t("vat")}</dt>
              <dd>{formatMoney(order.vatCents, locale)}</dd>
            </div>
            <div>
              <dt className="text-ink/50">{t("treatment")}</dt>
              <dd>{order.vatTreatment}{order.vatNumber ? ` · ${order.vatNumber}` : ""}</dd>
            </div>
          </dl>
          {unlocked && query.t ? (
            <div className="mt-6">
              <h2 className="font-serif text-2xl">{t("downloads")}</h2>
              <div className="mt-1 space-y-1 text-xs text-ink/55">
                {order.items.some((item) => item.product.filesAreSample) ? <p>{t("sampleNote")}</p> : null}
                {order.items.some((item) => !item.product.filesAreSample) ? <p>{t("realNote")}</p> : null}
              </div>
              <ul className="mt-4 space-y-2">
                {order.items.flatMap((item) =>
                  item.product.files
                    .filter((file) => file.locale === item.locale)
                    .map((file) => (
                      <li key={file.id}>
                        <a
                          className="inline-flex rounded-full border border-line bg-paper px-3 py-2 text-sm hover:border-sea"
                          href={`/api/downloads/${encodeURIComponent(query.t!)}/${file.id}`}
                        >
                          {file.filename}
                        </a>
                      </li>
                    )),
                )}
              </ul>
            </div>
          ) : (
            <p className="mt-4 text-sm text-ink/70">{order.status === "paid" ? t("needEmail") : t("notReady")}</p>
          )}
        </div>
      )}
      <div className="mt-8">
        <h2 className="font-serif text-3xl">{t("lookupTitle")}</h2>
        <p className="mt-2 text-sm text-ink/70">{t("lookupLead")}</p>
        <LookupForm defaultNumber={number} />
      </div>
    </div>
  );
}

async function confirmStripe(sessionId: string, orderNumber: string) {
  if (!process.env.STRIPE_SECRET_KEY) return;
  const { fulfillStripeSession } = await import("@/lib/stripe-fulfill");
  await fulfillStripeSession(sessionId, orderNumber);
}
