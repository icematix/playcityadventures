import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default async function HowPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("how");
  const steps = ["1", "2", "3", "4", "5"] as const;
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">{t("eyebrow")}</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">{t("title")}</h1>
      <p className="mt-4 text-lg leading-8 text-ink/75">{t("lead")}</p>
      <ol className="mt-10 space-y-6">
        {steps.map((step) => (
          <li key={step} className="rounded-3xl border border-line bg-foam p-5">
            <p className="font-serif text-3xl text-brass">0{step}</p>
            <h2 className="mt-2 font-serif text-2xl">{t(`steps.${step}.title`)}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/75">{t(`steps.${step}.text`)}</p>
          </li>
        ))}
      </ol>
      <Button asChild className="mt-8">
        <Link href="/adventures">{t("cta")}</Link>
      </Button>
    </div>
  );
}
