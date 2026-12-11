import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/content/faq";
import { Link } from "@/i18n/navigation";
import { company } from "@/lib/company";
import { isLocale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/faq", title: t("faqTitle"), description: t("faqDescription") });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const items = FAQ[isLocale(locale) ? locale : "en"];
  const email = company().email;

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} seed="faq" />
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white/80 shadow-[var(--shadow-card)]">
          {items.map((item, index) => (
            <details key={item.q} className="group" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-5 text-left transition hover:bg-sand/40 sm:px-8 [&::-webkit-details-marker]:hidden">
                <h2 className="font-serif text-lg font-semibold leading-snug tracking-tight text-sea-night sm:text-xl">{item.q}</h2>
                <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-brass-deep transition group-open:rotate-180" aria-hidden />
              </summary>
              <div className="px-6 pb-6 sm:px-8">
                <p className="leading-7 text-ink/75">{item.a}</p>
                {item.link ? (
                  <Link href={item.link.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sea underline-offset-4 hover:underline">
                    {item.link.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                ) : null}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-5 rounded-[28px] bg-sea-night p-7 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight">{t("more")}</h2>
            <p className="mt-1 text-paper/80">
              {t("moreText")}
              {email ? (
                <>
                  {" "}
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-1 font-semibold text-brass underline-offset-4 hover:underline">
                    <Mail className="h-4 w-4" aria-hidden />
                    {email}
                  </a>
                </>
              ) : null}
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0 rounded-full bg-brass px-7 text-sea-night hover:bg-brass-deep">
            <Link href="/destinations">
              {t("cta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
