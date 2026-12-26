"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { COOKIE_BANNER_COPY } from "@/lib/cookie-banner-copy";
import {
  CONSENT_EVENT,
  CONSENT_OPEN_EVENT,
  type CookieConsent,
  readBrowserConsent,
  writeBrowserConsent,
} from "@/lib/cookie-consent";
import { isLocale, type Locale } from "@/lib/locales";

export function CookieBanner() {
  const localeRaw = useLocale();
  const locale: Locale = isLocale(localeRaw) ? localeRaw : "en";
  const copy = COOKIE_BANNER_COPY[locale];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(readBrowserConsent() === null);
    const onOpen = () => setOpen(true);
    const onChange = () => setOpen(false);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);

  function choose(consent: CookieConsent) {
    writeBrowserConsent(consent);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] p-3 sm:p-5"
      role="dialog"
      aria-modal="false"
      aria-labelledby="pca-cookie-title"
      aria-describedby="pca-cookie-body"
    >
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-[1.5rem] border border-line bg-paper/95 p-4 shadow-[var(--shadow-lift)] backdrop-blur-sm sm:p-5">
        <p id="pca-cookie-title" className="font-serif text-lg font-semibold tracking-tight text-sea-night">
          {copy.title}
        </p>
        <p id="pca-cookie-body" className="mt-2 text-sm leading-6 text-ink/75">
          {copy.body}{" "}
          <Link href="/legal/cookies" className="font-semibold text-sea underline decoration-brass/60 underline-offset-4">
            {copy.policy}
          </Link>
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-sea bg-paper px-5 text-sm font-semibold text-sea-night transition hover:bg-sand"
            onClick={() => choose("all")}
          >
            {copy.accept}
          </button>
          <button
            type="button"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-sea bg-paper px-5 text-sm font-semibold text-sea-night transition hover:bg-sand"
            onClick={() => choose("necessary")}
          >
            {copy.necessary}
          </button>
        </div>
      </div>
    </div>
  );
}
