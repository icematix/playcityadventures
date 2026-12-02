import { getTranslations, setRequestLocale } from "next-intl/server";
import { CartView } from "@/components/cart-view";

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cart");
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-5xl tracking-tight">{t("title")}</h1>
      <div className="mt-8">
        <CartView />
      </div>
    </div>
  );
}
