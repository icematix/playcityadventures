import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { clientMessages } from "@/lib/client-messages";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { CartProvider } from "@/components/cart-provider";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleAnalytics } from "@/components/google-analytics";
import { JsonLd } from "@/components/json-ld";
import { MetaPixel } from "@/components/meta-pixel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UtmCapture } from "@/components/utm-capture";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/company";
import { resolveGa4MeasurementId } from "@/lib/ga4";
import { normalizePixelId } from "@/lib/meta-pixel";
import { GuideJourneyLoader } from "@/seo-engine/components/journey-loader";
import { seoEngineEnabled } from "@/seo-engine/flag";
import { guideNav } from "@/seo-engine/nav";
import { organizationJsonLd, TITLE_TEMPLATE, websiteJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Catalog pages and the footer read live D1 cities, so a newly published city appears without a rebuild. */
export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: "#10241D",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: t("defaultTitle"), template: TITLE_TEMPLATE },
    description: t("defaultDescription"),
    applicationName: "City Adventures",
    robots: process.env.SITE_INDEXABLE === "true" ? undefined : { index: false, follow: false },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("common");
  const meta = await getTranslations("meta");
  const guides = await guideNav(locale);
  const pixelId = normalizePixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID || process.env.META_PIXEL_ID);
  const ga4Id = resolveGa4MeasurementId(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);

  return (
    <html lang={locale} data-scroll-behavior="smooth" data-meta-pixel-id={pixelId || undefined} data-ga4-measurement-id={ga4Id}>
      <head>
        {/* Fonts are known before the stylesheet is read, so they are there for the first paint. */}
        <link rel="preload" href="/fonts/manrope-latin-v1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-v1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd(locale, meta("siteName"), meta("defaultDescription"))]} />
        <NextIntlClientProvider locale={locale} messages={clientMessages(messages)}>
          <CartProvider>
            <UtmCapture />
            <MetaPixel pixelId={pixelId} />
            <GoogleAnalytics measurementId={ga4Id} />
            <CookieBanner />
            {seoEngineEnabled() ? <GuideJourneyLoader /> : null}
            <div className="flex min-h-screen flex-col">
              <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-3 focus:py-2 focus:text-foam">
                {t("skip")}
              </a>
              <SiteHeader guides={guides} />
              <main id="content" className="flex-1">
                {children}
              </main>
              <SiteFooter locale={locale} guides={guides} />
            </div>
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
