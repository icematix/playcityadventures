import { isLocale, type Locale } from "./locales";

/** Public shop origin used on copy-paste tracking links. */
export const PUBLIC_SHOP_ORIGIN = "https://playcityadventures.com";

export const TRACKING_CHANNELS = ["facebook", "blog", "instagram", "pinterest", "newsletter", "other"] as const;
export type TrackingChannel = (typeof TRACKING_CHANNELS)[number];

export const PARTNER_CODE_PATTERN = /^[A-Z0-9-]{3,24}$/;

export function isTrackingChannel(value: string | undefined | null): value is TrackingChannel {
  return (TRACKING_CHANNELS as readonly string[]).includes(value ?? "");
}

/** 0% partners keep order attribution and never earn a commission row. */
export function partnerEarnsCommission(partner: { commissionBps: number } | null | undefined): boolean {
  return Boolean(partner && partner.commissionBps > 0);
}

export function isTrackingPartner(partner: { commissionBps: number } | null | undefined): boolean {
  return Boolean(partner && partner.commissionBps <= 0);
}

/** Active partners are attributed even when the commission rate is 0%. */
export function attributedPartnerId(partner: { id: string; status: string } | null | undefined): string | null {
  if (!partner || partner.status !== "active") return null;
  return partner.id;
}

/**
 * Whether a paid order should write a Commission accrual.
 * Tracking partners (commissionBps <= 0) still keep Order.partnerId.
 */
export function shouldCreateCommission(
  partner: { status: string; email: string; commissionBps: number } | null | undefined,
  buyerEmail: string,
): boolean {
  if (!partner || partner.status !== "active") return false;
  if (partner.email === buyerEmail.toLowerCase()) return false;
  return partnerEarnsCommission(partner);
}

/** Uppercase alphanumeric + hyphens, 3–24 characters, matching ?ref= cookies. */
export function sanitizePartnerCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return PARTNER_CODE_PATTERN.test(cleaned) ? cleaned : null;
}

export function generateTrackingCode(entropy: string): string {
  const token = entropy.replace(/[^A-Za-z0-9]/g, "X").slice(0, 4).toUpperCase().padEnd(4, "X");
  return `TRK-${token}`;
}

export function trackingPlaceholderEmail(code: string): string {
  return `tracking+${code.toLowerCase()}@playcityadventures.invalid`;
}

export function isPlaceholderPartnerEmail(email: string): boolean {
  return email.toLowerCase().endsWith("@playcityadventures.invalid");
}

export function trackingChannelOf(partner: { kind: string; commissionBps: number }): string {
  if (isTrackingPartner(partner) && isTrackingChannel(partner.kind)) return partner.kind;
  if (isTrackingPartner(partner)) return "other";
  return "partner";
}

export function sanitizeUtmMedium(channel: string | null | undefined): string {
  const cleaned = (channel ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return cleaned || "other";
}

/** Shop path without locale prefix. Unknown or unsafe values fall back to the homepage. */
export function sanitizeTrackingPath(path: string | null | undefined): string {
  let value = (path ?? "").trim();
  if (!value || value === "/") return "/";
  if (/^https?:\/\//i.test(value)) {
    try {
      value = new URL(value).pathname;
    } catch {
      return "/";
    }
  }
  if (!value.startsWith("/")) value = `/${value}`;
  value = value.replace(/\/{2,}/g, "/");
  value = value.replace(/^\/(nl|en|fr|de|es|it)(?=\/|$)/, "") || "/";
  if (value !== "/" && !/^\/[A-Za-z0-9/_-]+$/.test(value)) return "/";
  return value === "/" ? "/" : value.replace(/\/$/, "") || "/";
}

export function buildTrackingUrl(input: {
  locale: string;
  path?: string;
  code: string;
  channel?: string | null;
  origin?: string;
}): string {
  const locale: Locale = isLocale(input.locale) ? input.locale : "nl";
  const code = sanitizePartnerCode(input.code);
  if (!code) throw new Error("bad_code");
  const path = sanitizeTrackingPath(input.path);
  const origin = (input.origin ?? PUBLIC_SHOP_ORIGIN).replace(/\/$/, "");
  const url = new URL(`${origin}/${locale}${path === "/" ? "" : path}`);
  url.searchParams.set("ref", code);
  url.searchParams.set("utm_source", code.toLowerCase());
  url.searchParams.set("utm_medium", sanitizeUtmMedium(input.channel));
  return url.toString();
}
