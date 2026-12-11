import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { PartnerApplyForm, PartnerLoginForm } from "@/components/partner-forms";
import { COMMISSION_TIERS } from "@/lib/finance";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

const TIER_KEYS = ["first", "second", "third"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/partners", title: t("partnersTitle"), description: t("partnersDescription") });
}

export default async function PartnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("partners");
  return (
    <div>
      <PageHero tone="dark" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} seed="partners" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        {(["one", "two", "three"] as const).map((key, index) => (
          <article key={key} className="rounded-3xl border border-line bg-white/70 p-7 shadow-[var(--shadow-card)]">
            <p className="font-serif text-4xl font-semibold text-brass-deep">0{index + 1}</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight">{t(`points.${key}.title`)}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/70">{t(`points.${key}.text`)}</p>
          </article>
        ))}
      </div>
      <section className="mt-12 rounded-[1.75rem] border border-line bg-white/70 p-7 shadow-[var(--shadow-card)] sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stamp">{t("tiersEyebrow")}</p>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl font-semibold tracking-tight">{t("tiersTitle")}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/70">{t("tiersLead")}</p>
        <ol className="mt-7 grid gap-4 sm:grid-cols-3">
          {COMMISSION_TIERS.map((tier, index) => (
            <li
              key={tier.fromSale}
              className={`rounded-3xl p-6 ${index === COMMISSION_TIERS.length - 1 ? "bg-sea-night text-paper" : "border border-line bg-foam"}`}
            >
              <p className={`font-serif text-5xl font-semibold ${index === COMMISSION_TIERS.length - 1 ? "text-brass" : "text-sea-night"}`}>
                {tier.bps / 100}%
              </p>
              <p className="mt-3 text-lg font-semibold">{t(`tierRange.${TIER_KEYS[index]}`)}</p>
              <p className={`text-sm ${index === COMMISSION_TIERS.length - 1 ? "text-foam/80" : "text-ink/75"}`}>{t("tierSales")}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-ink/65">{t("tierNote")}</p>
      </section>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section className="rounded-[1.75rem] border border-line bg-white/70 p-7 shadow-[var(--shadow-card)]">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">{t("applyTitle")}</h2>
          <p className="mt-2 text-sm text-ink/70">{t("applyLead")}</p>
          <div className="mt-5">
            <PartnerApplyForm />
          </div>
        </section>
        <section className="grain h-fit rounded-[1.75rem] bg-sea-night p-7 text-paper shadow-[var(--shadow-lift)]">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">{t("loginTitle")}</h2>
          <p className="mt-2 text-sm text-foam/75">{t("loginLead")}</p>
          <div className="mt-5 [&_input]:bg-foam [&_input]:text-ink [&_label]:text-foam">
            <PartnerLoginForm />
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}
