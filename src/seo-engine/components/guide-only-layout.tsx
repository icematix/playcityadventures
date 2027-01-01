import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CartProvider } from "@/components/cart-provider";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleAnalytics } from "@/components/google-analytics";
import { JsonLd } from "@/components/json-ld";
import { MetaPixel } from "@/components/meta-pixel";
import { SiteFooter } from "@/components/site-footer";
import { Mark } from "@/components/site-header";
import { UtmCapture } from "@/components/utm-capture";
import { clientMessages } from "@/lib/client-messages";
import { resolveGa4MeasurementId } from "@/lib/ga4";
import { normalizePixelId } from "@/lib/meta-pixel";
import { organizationJsonLd } from "@/lib/seo";
import { seoEngineEnabled } from "../flag";
import { GUIDE_LABELS } from "../labels";
import { guideIndexPath } from "../locales";
import { GuideJourneyLoader } from "./journey-loader";

type Locale = "es" | "it";
const WORDS: Record<Locale, { skip: string; shop: string; cart: string; missing: string; back: string }> = {
  es: { skip: "Ir al contenido", shop: "Tienda (en inglés)", cart: "Carrito", missing: "Esta página no existe", back: "Ver los juegos de ciudad (en inglés)" },
  it: { skip: "Vai al contenuto", shop: "Negozio (in inglese)", cart: "Carrello", missing: "Questa pagina non esiste", back: "Vedi i giochi di città (in inglese)" },
};

/** Frame around the Spanish and Italian guides. The shop itself stays English for these readers. */
export async function GuideOnlyLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  setRequestLocale("en");
  const messages = await getMessages({ locale: "en" });
  const words = WORDS[locale];
  const pixelId = normalizePixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID || process.env.META_PIXEL_ID);
  const ga4Id = resolveGa4MeasurementId(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);
  const nav = "rounded-full px-3 py-2 text-sm font-medium text-ink/75 hover:bg-ink/5 hover:text-ink";
  return (
    <html lang={locale} data-scroll-behavior="smooth" data-meta-pixel-id={pixelId || undefined} data-ga4-measurement-id={ga4Id}>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <link rel="preload" href="/fonts/manrope-latin-v1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-v1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <JsonLd data={[organizationJsonLd()]} />
        <NextIntlClientProvider locale="en" messages={clientMessages(messages)}>
          <CartProvider>
            <UtmCapture />
            <MetaPixel pixelId={pixelId} />
            <GoogleAnalytics measurementId={ga4Id} />
            <CookieBanner />
            {seoEngineEnabled() ? <GuideJourneyLoader /> : null}
            <div className="flex min-h-screen flex-col">
              <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-3 focus:py-2 focus:text-foam">
                {words.skip}
              </a>
              <header className="sticky top-0 z-40 border-b border-line/80 bg-paper">
                <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-8">
                  <Link href="/en" prefetch={false} className="flex min-h-11 items-center gap-2.5">
                    <Mark className="h-10 w-10 shrink-0" />
                    <span className="font-serif text-lg font-bold tracking-tight text-sea-night">City Adventures</span>
                  </Link>
                  <nav className="ml-auto flex items-center gap-1">
                    <Link href={guideIndexPath(locale)} prefetch={false} className={`hidden sm:block ${nav}`}>
                      {GUIDE_LABELS[locale].guides}
                    </Link>
                    <Link href="/en/adventures" prefetch={false} className={`hidden sm:block ${nav}`} hrefLang="en">
                      {words.shop}
                    </Link>
                    <Link href="/en/cart" prefetch={false} hrefLang="en" aria-label={words.cart} className="inline-flex h-11 items-center gap-2 rounded-full bg-sea px-4 text-sm font-medium text-paper hover:bg-sea-deep">
                      <ShoppingBag className="h-4 w-4" aria-hidden />
                      <span className="hidden sm:inline">{words.cart}</span>
                    </Link>
                  </nav>
                </div>
              </header>
              <main id="content" className="flex-1">
                {children}
              </main>
              <div lang="en">
                <SiteFooter locale="en" />
              </div>
            </div>
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export function GuideNotFound({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-sea-night">{WORDS[locale].missing}</h1>
      <Link href="/en/adventures" prefetch={false} hrefLang="en" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-sea px-6 font-semibold text-paper">
        {WORDS[locale].back}
      </Link>
    </div>
  );
}
