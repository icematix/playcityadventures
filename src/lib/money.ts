import { localeTag } from "./locales";

export function formatMoney(cents: number, locale: string): string {
  return new Intl.NumberFormat(localeTag(locale), {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatKm(km: number, locale: string): string {
  const value = new Intl.NumberFormat(localeTag(locale), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(km);
  return `${value} km`;
}

export function countryName(code: string, locale: string): string {
  const name = new Intl.DisplayNames([localeTag(locale)], { type: "region" }).of(
    code,
  );
  return name ?? code;
}
