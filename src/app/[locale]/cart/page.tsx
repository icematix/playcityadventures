import { getTranslations, setRequestLocale } from "next-intl/server";
import { CartView } from "@/components/cart-view";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ScopedMessages } from "@/components/scoped-messages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/cart", title: t("cartTitle"), description: t("cartDescription"), noindex: true });
}

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cart");
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <h1 className="font-serif text-5xl font-semibold tracking-[-0.025em] text-sea-night">{t("title")}</h1>
      <div className="mt-8 min-h-[32rem]">
        <ScopedMessages namespaces={["cart"]}><CartView /></ScopedMessages>
      </div>
    </div>
  );
}
