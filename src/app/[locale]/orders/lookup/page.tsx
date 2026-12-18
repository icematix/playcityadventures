import { getTranslations, setRequestLocale } from "next-intl/server";
import { LookupForm } from "@/components/lookup-form";
import { PageHero } from "@/components/page-hero";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ScopedMessages } from "@/components/scoped-messages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/orders/lookup", title: t("lookupTitle"), description: t("lookupDescription"), noindex: true });
}

export default async function LookupPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("order");
  return (
    <>
      <PageHero eyebrow={t("title")} title={t("lookupTitle")} lead={t("lookupLead")} seed="order-lookup" />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-xl rounded-[28px] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <ScopedMessages namespaces={["order"]}><LookupForm /></ScopedMessages>
        </div>
      </div>
    </>
  );
}
