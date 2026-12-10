import { Download, ImageIcon, Link2, MessageSquareText, QrCode, Code2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  ASSET_PLACEMENT,
  ASSET_SIZE,
  KIT,
  KIT_ASSETS,
  KIT_TEXTS,
  TEXT_PLACEMENT,
  fillKit,
} from "@/content/kit";
import { CopyButton } from "@/components/copy-button";
import { siteUrl } from "@/lib/company";
import { LOCALES, type Locale } from "@/lib/locales";
import { PLACEMENTS, type Placement } from "@/lib/places";

type Property = { publicId: string; name: string; city: string; slug: string };

function channelLink(locale: Locale, publicId: string, place: Placement) {
  return `${siteUrl()}/${locale}/go/${publicId}?place=${place}`;
}

/** The partner's digital marketing kit: links per channel, images, texts and a website widget. */
export async function PartnerKit({
  property,
  kitLocale,
  uiLocale,
}: {
  property: Property;
  kitLocale: Locale;
  uiLocale: string;
}) {
  const t = await getTranslations("partners");
  const copy = KIT[kitLocale];
  const imageUrl = (asset: (typeof KIT_ASSETS)[number], download = false) =>
    `${siteUrl()}/api/properties/${property.publicId}/image?asset=${asset}&locale=${kitLocale}${download ? "&download=1" : ""}`;
  const widget = `<a href="${channelLink(kitLocale, property.publicId, "website")}" target="_blank" rel="noopener" style="display:inline-block;max-width:100%">
  <img src="${imageUrl("website-banner")}" width="600" alt="${fillKit(copy.eyebrow, { venue: property.name })}: ${copy.headline}" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:16px" />
</a>`;
  const qrBase = `/api/properties/${property.publicId}/qr?place=welcome-guide&locale=${kitLocale}`;

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stamp">{t("kitEyebrow")}</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight">{t("kitTitle")}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/70">{t("kitLead")}</p>
        </div>
        <nav aria-label={t("kitLanguage")} className="flex items-center gap-1 rounded-full border border-line bg-white p-1 text-sm">
          <span className="px-2 text-ink/55">{t("kitLanguage")}</span>
          {LOCALES.map((code) => (
            <a
              key={code}
              href={`/${uiLocale}/partners/dashboard?kit=${code}#kit`}
              aria-current={code === kitLocale ? "true" : undefined}
              className={`rounded-full px-3 py-1 font-semibold uppercase ${code === kitLocale ? "bg-sea-night text-paper" : "text-sea-night hover:bg-foam"}`}
            >
              {code}
            </a>
          ))}
        </nav>
      </div>

      {/* Images */}
      <h3 className="mt-8 flex items-center gap-2 font-serif text-2xl font-semibold">
        <ImageIcon className="size-5 text-brass-deep" aria-hidden />
        {t("kitImages")}
      </h3>
      <p className="mt-1 text-sm text-ink/65">{t("kitImagesLead")}</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {KIT_ASSETS.map((asset) => {
          const size = ASSET_SIZE[asset];
          return (
            <article key={asset} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)]">
              <div className="flex h-64 items-center justify-center bg-foam p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl(asset)}
                  alt={copy.asset[asset].name}
                  loading="lazy"
                  className="max-h-full max-w-full rounded-xl object-contain shadow-sm"
                  style={{ aspectRatio: `${size.width} / ${size.height}` }}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-semibold text-sea-night">{copy.asset[asset].name}</p>
                <p className="mt-1 flex-1 text-sm text-ink/65">{copy.asset[asset].use}</p>
                <p className="mt-2 text-xs text-ink/45">
                  {size.width} × {size.height} px · {t(`placeName.${ASSET_PLACEMENT[asset]}`)}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={imageUrl(asset, true)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-sea-night px-3.5 py-1.5 text-sm font-medium text-paper hover:bg-sea"
                  >
                    <Download className="size-4" aria-hidden />
                    {t("download")}
                  </a>
                  <CopyButton value={imageUrl(asset)} label={t("copyImageLink")} copiedLabel={t("copied")} />
                </div>
              </div>
            </article>
          );
        })}
        <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)]">
          <div className="flex h-64 items-center justify-center bg-foam p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${qrBase}&format=svg`} alt="QR" loading="lazy" className="h-full max-h-56 rounded-xl bg-white p-3 shadow-sm" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="flex items-center gap-2 font-semibold text-sea-night">
              <QrCode className="size-4 text-brass-deep" aria-hidden />
              {t("qrTitle")}
            </p>
            <p className="mt-1 flex-1 text-sm text-ink/65">{t("qrUse")}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`${qrBase}&format=png&download=1`} className="inline-flex items-center gap-1.5 rounded-full bg-sea-night px-3.5 py-1.5 text-sm font-medium text-paper hover:bg-sea">
                <Download className="size-4" aria-hidden />
                PNG
              </a>
              <a href={`${qrBase}&format=svg&download=1`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-sea-night hover:bg-foam">
                <Download className="size-4" aria-hidden />
                SVG
              </a>
            </div>
          </div>
        </article>
      </div>

      {/* Texts */}
      <h3 className="mt-10 flex items-center gap-2 font-serif text-2xl font-semibold">
        <MessageSquareText className="size-5 text-brass-deep" aria-hidden />
        {t("kitTexts")}
      </h3>
      <p className="mt-1 text-sm text-ink/65">{t("kitTextsLead")}</p>
      <div className="mt-4 grid gap-4">
        {KIT_TEXTS.map((key) => {
          const text = fillKit(copy.text[key].body, {
            venue: property.name,
            city: property.city,
            link: channelLink(kitLocale, property.publicId, TEXT_PLACEMENT[key]),
          });
          return (
            <article key={key} className="rounded-3xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-sea-night">{copy.text[key].name}</p>
                  <p className="text-sm text-ink/60">{copy.text[key].use}</p>
                </div>
                <CopyButton value={text} label={t("copyText")} copiedLabel={t("copied")} />
              </div>
              <p className="mt-3 whitespace-pre-line rounded-2xl bg-sand px-4 py-3 text-sm leading-6 text-ink/85 [overflow-wrap:anywhere]">{text}</p>
            </article>
          );
        })}
      </div>

      {/* Widget */}
      <h3 className="mt-10 flex items-center gap-2 font-serif text-2xl font-semibold">
        <Code2 className="size-5 text-brass-deep" aria-hidden />
        {t("kitWidget")}
      </h3>
      <p className="mt-1 text-sm text-ink/65">{t("kitWidgetLead")}</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">{t("preview")}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl("website-banner")} alt="" loading="lazy" className="mt-3 w-full rounded-2xl" />
        </div>
        <div className="flex flex-col rounded-3xl border border-line bg-sea-night p-5 text-paper">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">HTML</p>
            <CopyButton value={widget} label={t("copyCode")} copiedLabel={t("copied")} />
          </div>
          <pre className="mt-3 flex-1 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-black/25 p-4 text-xs leading-5 text-foam/85 [overflow-wrap:anywhere]">{widget}</pre>
        </div>
      </div>

      {/* Links */}
      <h3 className="mt-10 flex items-center gap-2 font-serif text-2xl font-semibold">
        <Link2 className="size-5 text-brass-deep" aria-hidden />
        {t("kitLinks")}
      </h3>
      <p className="mt-1 text-sm text-ink/65">{t("kitLinksLead")}</p>
      <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-white">
        {PLACEMENTS.map((place) => {
          const href = channelLink(kitLocale, property.publicId, place);
          return (
            <li key={place} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-sea-night">{t(`placeName.${place}`)}</p>
                <p className="truncate text-xs text-ink/55">{href}</p>
              </div>
              <CopyButton value={href} label={t("copyLink")} copiedLabel={t("copied")} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
