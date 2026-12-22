import { Check } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { TeaserForm } from "@/components/teaser-form";
import { pageMetadata } from "@/lib/seo";
import {
  TEASER_LANDING,
  TEASER_PATH,
  isTeaserLang,
  teaserLanguageAlternates,
  teaserPdfPath,
  type TeaserLang,
} from "@/lib/teaser";
import { siteUrl } from "@/lib/company";

export function teaserMetadata(locale: string, lang: TeaserLang) {
  if (locale !== lang) return {};
  const copy = TEASER_LANDING[lang];
  return pageMetadata({
    locale,
    path: TEASER_PATH[lang],
    title: copy.title,
    description: copy.description,
    languages: teaserLanguageAlternates(siteUrl()),
  });
}

export async function TeaserLandingPage({ locale, lang }: { locale: string; lang: TeaserLang }) {
  if (locale !== lang) {
    if (isTeaserLang(locale)) redirect(`/${locale}${TEASER_PATH[locale]}`);
    redirect(`/${locale}/destinations/belgium/bruges`);
  }
  if (!isTeaserLang(locale)) notFound();
  setRequestLocale(locale);
  const copy = TEASER_LANDING[lang];
  return (
    <div>
      <PageHero eyebrow="City Adventures" title={copy.headline} lead={copy.intro} seed="bruges-teaser" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ul className="space-y-4">
          {copy.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 rounded-3xl border border-line bg-white/70 p-5 shadow-[var(--shadow-card)]">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sea text-brass">
                <Check className="h-4 w-4" aria-hidden />
              </span>
              <p className="leading-7 text-ink/80">{bullet}</p>
            </li>
          ))}
        </ul>
        <TeaserForm lang={lang} copy={copy} downloadPath={teaserPdfPath(lang)} />
      </div>
    </div>
  );
}
