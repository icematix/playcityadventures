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
import { KitImage } from "@/components/kit-image-lazy";
import { QrPngButton } from "@/components/qr-png-button";
import { productCovers } from "@/content/previews";
import { siteUrl } from "@/lib/company";
import { LOCALES, type Locale } from "@/lib/locales";
import { PLACEMENTS, type Placement } from "@/lib/places";

type Property = { publicId: string; name: string; city: string; slug: string; destinationSlug: string };

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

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
  const covers = productCovers(property.destinationSlug, "bundle", kitLocale);
  const coverUrls = covers.map((cover) => cover.src);
  const eyebrow = fillKit(copy.eyebrow, { venue: property.name, city: property.city });
  const coverHtml = covers
    .map(
      (cover, index) =>
        `<img src="${siteUrl()}${cover.src}" width="96" height="136" alt="" style="display:block;width:96px;height:136px;object-fit:cover;border-radius:4px;box-shadow:0 8px 20px rgba(0,0,0,.45);transform:rotate(${index === 0 ? -5 : 5}deg);margin-left:${index === 0 ? 0 : -28}px" />`,
    )
    .join("");
  const widget = `<a href="${channelLink(kitLocale, property.publicId, "website")}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:20px;max-width:620px;box-sizing:border-box;padding:24px 26px;border-radius:18px;background:#10241D;color:#FAF9F5;text-decoration:none;font-family:Helvetica,Arial,sans-serif">
  <span style="flex:1;min-width:0">
    <span style="display:block;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#E7BD79">${escapeHtml(eyebrow)}</span>
    <span style="display:block;margin-top:8px;font-size:26px;font-weight:bold;line-height:1.15">${escapeHtml(copy.headline)}</span>
    <span style="display:block;margin-top:8px;font-size:15px;line-height:1.5;color:#EEE7D8">${escapeHtml(copy.sub)}</span>
    <span style="display:inline-block;margin-top:16px;padding:10px 18px;border-radius:999px;background:#E7BD79;color:#10241D;font-size:15px;font-weight:bold">${escapeHtml(copy.cta)} &rarr;</span>
  </span>
  <span style="display:flex;flex-shrink:0;padding:8px 6px">${coverHtml}</span>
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
          <span className="px-2 text-ink/65">{t("kitLanguage")}</span>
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
              <KitImage
                asset={asset}
                locale={kitLocale}
                venue={property.name}
                city={property.city}
                targetUrl={channelLink(kitLocale, property.publicId, ASSET_PLACEMENT[asset])}
                coverUrls={coverUrls}
                fileName={`${property.slug}-${asset}-${kitLocale}.png`}
                alt={copy.asset[asset].name}
                width={size.width}
                height={size.height}
                labels={{ download: t("download"), drawing: t("kitDrawing"), failed: t("kitDrawFailed") }}
              />
              <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
                <p className="font-semibold text-sea-night">{copy.asset[asset].name}</p>
                <p className="mt-1 flex-1 text-sm text-ink/65">{copy.asset[asset].use}</p>
                <p className="mt-2 text-xs text-ink/65">
                  {size.width} × {size.height} px · {t(`placeName.${ASSET_PLACEMENT[asset]}`)}
                </p>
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
              <QrPngButton svgUrl={`${qrBase}&format=svg`} fileName={`${property.slug}-qr-welcome-guide.png`} label="PNG" />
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
                  <p className="text-sm text-ink/65">{copy.text[key].use}</p>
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
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/65">{t("preview")}</p>
          <div className="mt-3" dangerouslySetInnerHTML={{ __html: widget }} />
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
                <p className="truncate text-xs text-ink/65">{href}</p>
              </div>
              <CopyButton value={href} label={t("copyLink")} copiedLabel={t("copied")} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
