import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { PartnerApplyForm, PartnerLoginForm } from "@/components/partner-forms";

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
          <p className="mt-4 text-xs leading-5 text-foam/60">{t("exampleLogin")}</p>
        </section>
      </div>
      </div>
    </div>
  );
}
