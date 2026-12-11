import { Download, Printer } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { sampleFor } from "@/content/samples";
import { localeTag } from "@/lib/locales";

/** "Try a real page first": a free PDF from the kids' game, no email needed. */
export async function SampleDownload({ citySlug, locale, className = "" }: { citySlug: string; locale: string; className?: string }) {
  const sample = sampleFor(citySlug, locale);
  if (!sample) return null;
  const t = await getTranslations("sample");
  return (
    <aside className={`flex flex-col gap-4 rounded-[24px] border border-brass/40 bg-[#f6eedd] p-5 sm:flex-row sm:items-center sm:p-6 ${className}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brass text-sea-night">
        <Printer className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-serif text-xl font-semibold tracking-tight text-sea-night">{t("title")}</p>
        <p className="mt-1 text-sm leading-6 text-ink/75">
          {t("lead")} {sample.lang !== locale ? t("langNote", { lang: new Intl.DisplayNames([localeTag(locale)], { type: "language" }).of(sample.lang) ?? sample.lang }) : null}
        </p>
      </div>
      <a
        href={sample.href}
        download
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-sea px-5 text-sm font-semibold text-paper transition hover:bg-sea-deep"
      >
        <Download className="h-4 w-4" aria-hidden />
        {t("button")}
      </a>
    </aside>
  );
}
