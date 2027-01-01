import { localeTag } from "./locales";

export const CURRENCIES = ["EUR", "USD", "GBP"] as const;
export type Currency = (typeof CURRENCIES)[number];

/**
 * Round illustrative multiples so a browser can preview another currency.
 * These are not a live foreign-exchange rate and are not what the customer pays.
 */
export const ILLUSTRATIVE_PER_EUR: Record<Currency, number> = {
  EUR: 1,
  USD: 1.08,
  GBP: 0.84,
};

export function isCurrency(value: string | undefined | null): value is Currency {
  return value === "EUR" || value === "USD" || value === "GBP";
}

export function formatMoney(cents: number, locale: string, currency: Currency = "EUR"): string {
  return new Intl.NumberFormat(localeTag(locale), {
    style: "currency",
    currency,
  }).format(cents / 100);
}

/** Preview only. Checkout charges the euro amount. */
export function illustrativeCents(eurCents: number, currency: Currency): number {
  if (currency === "EUR") return eurCents;
  return Math.round(eurCents * ILLUSTRATIVE_PER_EUR[currency]);
}

export function formatKm(km: number, locale: string): string {
  const value = new Intl.NumberFormat(localeTag(locale), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(km);
  return `${value} km`;
}

/** Short Hong Kong labels used on the partner form and in admin views. */
const HONG_KONG_NAME: Record<string, string> = {
  en: "Hong Kong",
  nl: "Hongkong",
  fr: "Hong Kong",
  de: "Hongkong",
  es: "Hong Kong",
  it: "Hong Kong",
};

export function countryName(code: string, locale: string): string {
  const normalized = code.toUpperCase();
  if (normalized === "HK") {
    return HONG_KONG_NAME[locale] ?? HONG_KONG_NAME.en;
  }
  const name = new Intl.DisplayNames([localeTag(locale)], { type: "region" }).of(normalized);
  return name ?? normalized;
}
