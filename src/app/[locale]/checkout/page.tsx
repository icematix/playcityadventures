import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckoutForm } from "@/components/checkout-form";

export const dynamic = "force-dynamic";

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
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-5xl tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-ink/70">{t("lead")}</p>
      <div className="mt-8">
        <CheckoutForm cancelled={query.cancelled === "1"} />
      </div>
    </div>
  );
}
