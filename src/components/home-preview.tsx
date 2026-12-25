import { ArrowRight, Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SampleClueWidget } from "@/components/sample-clue";
import { sampleClue } from "@/content/sample-clue";
import { previewPages, previewSrcSet } from "@/content/previews";
import { sampleFor } from "@/content/samples";
import { Link } from "@/i18n/navigation";
import { isLocale } from "@/lib/locales";

export async function HomePreview({ locale }: { locale: string }) {
  if (!isLocale(locale)) return null;
  const t = await getTranslations("home");
  const city = await getTranslations("city");
  const clue = sampleClue(locale);
  const pages = previewPages("bruges", "kids", locale);
  const cover = pages[0];
  const stop = pages[3] ?? pages[1];
  const sample = sampleFor("bruges", locale);
  const roles = city.raw("pageRole") as Record<string, string>;

  return (
    <section id="look-inside" className="scroll-mt-24 border-b border-line bg-sand/70">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stamp">{t("preview.eyebrow")}</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-5xl">{t("preview.title")}</h2>
          <p className="mt-3 text-base leading-7 text-ink/65 sm:mt-4 sm:text-lg sm:leading-8">{t("preview.lead")}</p>
        </div>

        <ul className="mt-6 grid gap-2 text-sm text-ink/75 sm:mt-8 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {(["kids", "adult", "bundle", "play"] as const).map((key) => (
            <li key={key} className="rounded-2xl border border-line bg-white/70 px-4 py-2.5 sm:py-3">
              {t(`preview.facts.${key}`)}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid items-start gap-8 sm:mt-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">{t("preview.booklet")}</p>
            <div className="relative mt-4 aspect-[6/5] w-full overflow-hidden sm:aspect-[5/4]">
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={cover.src}
                  srcSet={previewSrcSet(cover.src)}
                  sizes="(min-width: 1024px) 220px, 46vw"
                  alt={t("preview.coverAlt")}
                  width={720}
                  height={1018}
                  loading="lazy"
                  decoding="async"
                  className="absolute left-[2%] top-[10%] h-[86%] w-auto rotate-[-4deg] rounded-md bg-[#f6f1e6] shadow-[0_18px_40px_-14px_rgba(10,20,15,0.5)] ring-1 ring-black/10"
                />
              ) : null}
              {stop ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={stop.src}
                  srcSet={previewSrcSet(stop.src)}
                  sizes="(min-width: 1024px) 240px, 46vw"
                  alt={t("preview.stopAlt")}
                  width={720}
                  height={1018}
                  loading="lazy"
                  decoding="async"
                  className="absolute right-[2%] top-[2%] h-[92%] w-auto rotate-[3deg] rounded-md bg-[#f6f1e6] shadow-[0_22px_48px_-16px_rgba(10,20,15,0.55)] ring-1 ring-black/10"
                />
              ) : null}
            </div>
            {cover && stop ? (
              <p className="mt-4 text-sm text-ink/60">
                {roles[cover.role]} · {roles[stop.role]} · {t("preview.realPages")}
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/adventures/bruges-kids"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-sea px-5 text-sm font-semibold text-paper transition hover:bg-sea-deep"
              >
                {t("preview.ctaGame")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {sample ? (
                <a
                  href={sample.href}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold text-sea transition hover:bg-foam"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  {t("preview.ctaSample")}
                </a>
              ) : null}
            </div>
          </div>

          <SampleClueWidget
            clue={clue}
            labels={{
              tryRiddle: t("preview.tryRiddle"),
              hint: t("preview.hint"),
              hideHint: t("preview.hideHint"),
              reveal: t("preview.reveal"),
              hideAnswer: t("preview.hideAnswer"),
              codeLetter: t.raw("preview.codeLetter") as string,
              pick: t("preview.pick"),
            }}
          />
        </div>
      </div>
    </section>
  );
}
