import { paymentsMode } from "@/lib/company";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckoutForm } from "@/components/checkout-form";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ScopedMessages } from "@/components/scoped-messages";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/checkout", title: t("checkoutTitle"), description: t("checkoutDescription"), noindex: true });
}

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ cancelled?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("checkout");
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-serif text-5xl font-semibold tracking-[-0.025em] text-sea-night">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-ink/70">{t("lead")}</p>
      <div className="mt-8 min-h-[32rem]">
        <ScopedMessages namespaces={["checkout"]}><CheckoutForm cancelled={query.cancelled === "1"} simulate={paymentsMode() === "simulate"} /></ScopedMessages>
      </div>
    </div>
  );
}
