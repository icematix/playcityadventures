"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { type Currency, formatMoney, illustrativeCents, isCurrency } from "@/lib/money";

/** The currency a visitor picked for previews, read in the browser so pages can stay cached. */
function usePreviewCurrency(): Currency {
  const [currency, setCurrency] = useState<Currency>("EUR");
  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )ca_cur=([A-Z]{3})/);
    if (isCurrency(match?.[1])) setCurrency(match[1]);
  }, []);
  return currency;
}

/**
 * A price in euro, shown in the visitor's preview currency once the page runs in the browser.
 * `template` is a message with a `{price}` placeholder, such as "from {price}".
 */
export function Price({ cents, template }: { cents: number; template?: string }) {
  const locale = useLocale();
  const currency = usePreviewCurrency();
  const text = formatMoney(illustrativeCents(cents, currency), locale, currency);
  return <>{template ? template.replaceAll("{price}", text) : text}</>;
}
