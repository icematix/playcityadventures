import { ArrowRight, Clock, Compass, KeyRound, Printer, Users } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

const icons = [Users, Printer, Compass, KeyRound, Clock];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/how-it-works", title: t("howTitle"), description: t("howDescription") });
}

export default async function HowPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("how");
  const nav = await getTranslations("nav");
  const steps = ["1", "2", "3", "4", "5"] as const;
  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} seed="how" />
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <ol className="relative space-y-6 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-px before:border-l-2 before:border-dashed before:border-brass/60">
          {steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <li key={step} className="relative flex gap-6">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sea text-brass shadow-[var(--shadow-lift)]">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div className="flex-1 rounded-3xl border border-line bg-white/70 p-6 shadow-[var(--shadow-card)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stamp">0{step}</p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-sea-night">{t(`steps.${step}.title`)}</h2>
                  <p className="mt-2 leading-7 text-ink/70">{t(`steps.${step}.text`)}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/destinations">
              {t("cta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
          <p className="mt-5">
            <Link href="/faq" className="text-sm font-semibold text-sea underline-offset-4 hover:underline">
              {nav("faq")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
