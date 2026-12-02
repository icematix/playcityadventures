import { getTranslations, setRequestLocale } from "next-intl/server";
import { LookupForm } from "@/components/lookup-form";

export default async function LookupPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("order");
  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-serif text-5xl tracking-tight">{t("lookupTitle")}</h1>
      <p className="mt-3 text-ink/70">{t("lookupLead")}</p>
      <LookupForm />
    </div>
  );
}
