import { getTranslations, setRequestLocale } from "next-intl/server";
import { company } from "@/lib/company";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const seller = company();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">SmartFormKit</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">{t("title")}</h1>
      <div className="mt-6 space-y-4 text-base leading-8 text-ink/80">
        <p>{t("p1")}</p>
        <p>{t("p2")}</p>
        <p>{t("p3")}</p>
        <p>{t("p4")}</p>
      </div>
      <div className="mt-8 rounded-3xl border border-line bg-foam p-5 text-sm leading-6">
        <p className="font-medium">{seller.legalName}</p>
        <p>{seller.address}</p>
        {seller.enterpriseNumber ? <p>{seller.enterpriseNumber}</p> : <p>{t("missingEnterprise")}</p>}
        {seller.vatNumber ? <p>{seller.vatNumber}</p> : <p>{t("missingVat")}</p>}
        {seller.email ? <p>{seller.email}</p> : <p>{t("missingEmail")}</p>}
      </div>
    </div>
  );
}
