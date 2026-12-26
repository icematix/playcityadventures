"use client";

import { useLocale } from "next-intl";
import { COOKIE_BANNER_COPY } from "@/lib/cookie-banner-copy";
import { openCookieSettings } from "@/lib/cookie-consent";
import { isLocale, type Locale } from "@/lib/locales";

export function CookieSettingsButton() {
  const localeRaw = useLocale();
  const locale: Locale = isLocale(localeRaw) ? localeRaw : "en";
  return (
    <button
      type="button"
      className="flex min-h-11 items-center text-left text-paper/75 transition hover:text-paper md:min-h-9"
      onClick={() => openCookieSettings()}
    >
      {COOKIE_BANNER_COPY[locale].settings}
    </button>
  );
}
