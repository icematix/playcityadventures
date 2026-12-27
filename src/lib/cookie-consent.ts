/** First-party cookie that records the visitor's marketing-cookie choice. */

export const CONSENT_COOKIE = "pca_cookie_consent";
export const CONSENT_MAX_AGE = 15_552_000; // 6 months
export const CONSENT_EVENT = "pca-consent-change";
export const CONSENT_OPEN_EVENT = "pca-consent-open";

export type CookieConsent = "all" | "necessary";

export function parseCookieConsent(value: string | null | undefined): CookieConsent | null {
  const trimmed = (value ?? "").trim().toLowerCase();
  if (trimmed === "all" || trimmed === "necessary") return trimmed;
  return null;
}

/** Reads `name=value` from a Cookie header or `document.cookie` string. */
export function readCookieValue(cookieHeader: string | null | undefined, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    if (trimmed.slice(0, eq) !== name) continue;
    try {
      return decodeURIComponent(trimmed.slice(eq + 1));
    } catch {
      return trimmed.slice(eq + 1);
    }
  }
  return null;
}

export function consentFromCookieHeader(cookieHeader: string | null | undefined): CookieConsent | null {
  return parseCookieConsent(readCookieValue(cookieHeader, CONSENT_COOKIE));
}

export function hasMarketingConsent(consent: CookieConsent | null | undefined): boolean {
  return consent === "all";
}

export function serializeConsentCookie(consent: CookieConsent, secure = false): string {
  const parts = [
    `${CONSENT_COOKIE}=${consent}`,
    "Path=/",
    `Max-Age=${CONSENT_MAX_AGE}`,
    "SameSite=Lax",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

function browserDocument(): Document | null {
  return (globalThis as { document?: Document }).document ?? null;
}

function browserWindow(): Window | null {
  return (globalThis as { window?: Window }).window ?? null;
}

export function readBrowserConsent(): CookieConsent | null {
  const doc = browserDocument();
  if (!doc) return null;
  return consentFromCookieHeader(doc.cookie);
}

export function writeBrowserConsent(consent: CookieConsent): void {
  const doc = browserDocument();
  const win = browserWindow();
  if (!doc || !win) return;
  const loc = (globalThis as { location?: Location }).location;
  const secure = Boolean(loc && loc.protocol === "https:");
  doc.cookie = serializeConsentCookie(consent, secure);
  win.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
}

export function openCookieSettings(): void {
  const win = browserWindow();
  if (!win) return;
  win.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
