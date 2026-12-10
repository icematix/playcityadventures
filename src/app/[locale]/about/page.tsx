import { Building2, Mail, MapPin } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/about", title: t("aboutTitle"), description: t("aboutDescription") });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const seller = company();
  return (
    <div>
      <PageHero eyebrow="The Botanist BV" title={t("title")} seed="about" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-5 text-lg leading-8 text-ink/75">
          <p className="font-serif text-2xl font-semibold leading-snug text-sea-night">{t("p1")}</p>
          <p>{t("p2")}</p>
          <p>{t("p3")}</p>
          <p>{t("p4")}</p>
        </div>
        <aside className="h-fit rounded-[1.75rem] border border-line bg-white/70 p-6 text-sm leading-6 shadow-[var(--shadow-card)]">
          <p className="flex items-center gap-2 font-semibold text-sea-night">
            <Building2 className="h-4 w-4 text-brass-deep" aria-hidden />
            {seller.legalName}
          </p>
          <p className="mt-3 flex items-center gap-2 text-ink/70">
            <MapPin className="h-4 w-4 text-brass-deep" aria-hidden />
            {seller.address}
          </p>
          <div className="mt-3 space-y-1 text-ink/60">
            {seller.enterpriseNumber ? <p>{t("enterprise")} {seller.enterpriseNumber}</p> : <p>{t("missingEnterprise")}</p>}
            {seller.vatNumber ? <p>{t("vat")} {seller.vatNumber}</p> : <p>{t("missingVat")}</p>}
          </div>
          {seller.email ? (
            <a href={`mailto:${seller.email}`} className="mt-4 flex items-center gap-2 font-medium text-sea underline decoration-brass underline-offset-4">
              <Mail className="h-4 w-4" aria-hidden />
              {seller.email}
            </a>
          ) : (
            <p className="mt-4 text-ink/60">{t("missingEmail")}</p>
          )}
        </aside>
      </div>
    </div>
  );
}
