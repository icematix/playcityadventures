import { getTranslations, setRequestLocale } from "next-intl/server";
import { CartView } from "@/components/cart-view";

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cart");
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-serif text-5xl font-semibold tracking-[-0.025em] text-sea-night">{t("title")}</h1>
      <div className="mt-8">
        <CartView />
      </div>
    </div>
  );
}
