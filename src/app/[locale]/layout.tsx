import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import { HtmlLang } from "@/components/html-lang";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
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

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLang locale={locale} />
      <CartProvider>
        <div className="flex min-h-screen flex-col">
          <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-3 focus:py-2 focus:text-foam">
            {t("skip")}
          </a>
          <p className="bg-sea-night px-4 py-2 text-center text-[11px] leading-5 text-paper/75 sm:text-xs">
            <span className="mr-2 inline-block rounded-full bg-brass px-2 py-px text-[10px] font-bold uppercase tracking-[0.14em] text-sea-night">Demo</span>
            {t("example")}
          </p>
          <SiteHeader />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </div>
      </CartProvider>
    </NextIntlClientProvider>
  );
}
