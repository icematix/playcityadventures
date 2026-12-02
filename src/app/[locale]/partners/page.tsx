import { getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerApplyForm, PartnerLoginForm } from "@/components/partner-forms";

export default async function PartnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("partners");
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">{t("eyebrow")}</p>
      <h1 className="mt-2 max-w-3xl font-serif text-5xl leading-tight tracking-tight">{t("title")}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/75">{t("lead")}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {(["one", "two", "three"] as const).map((key) => (
          <article key={key} className="rounded-3xl border border-line bg-foam p-5">
            <h2 className="font-serif text-2xl">{t(`points.${key}.title`)}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/75">{t(`points.${key}.text`)}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section className="rounded-3xl border border-line bg-foam p-6">
          <h2 className="font-serif text-3xl">{t("applyTitle")}</h2>
          <p className="mt-2 text-sm text-ink/70">{t("applyLead")}</p>
          <div className="mt-5">
            <PartnerApplyForm />
          </div>
        </section>
        <section className="rounded-3xl border border-ink bg-ink p-6 text-foam">
          <h2 className="font-serif text-3xl">{t("loginTitle")}</h2>
          <p className="mt-2 text-sm text-foam/75">{t("loginLead")}</p>
          <div className="mt-5 [&_input]:bg-foam [&_input]:text-ink [&_label]:text-foam">
            <PartnerLoginForm />
          </div>
          <p className="mt-4 text-xs leading-5 text-foam/60">{t("exampleLogin")}</p>
        </section>
      </div>
    </div>
  );
}
