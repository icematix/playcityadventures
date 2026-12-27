/** Browser GA4 helpers. Every call no-ops unless a measurement ID is set and optional cookies were accepted. */

import { hasMarketingConsent, readBrowserConsent } from "./cookie-consent";

export const GA4_DEFAULT_MEASUREMENT_ID = "G-XR3SZW1MYL";
export const GA4_GTAG_SRC = "https://www.googletagmanager.com/gtag/js";

export const GA4_CONSENT_GRANTED = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
} as const;

export const GA4_CONSENT_DENIED = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

export type Ga4Item = {
  item_id: string;
  item_name: string;
  item_category?: string;
  price?: number;
  quantity: number;
};

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let configuredId = "";

export function normalizeGa4MeasurementId(value: string | null | undefined): string {
  const id = (value ?? "").trim().toUpperCase();
  return /^G-[A-Z0-9]{6,14}$/.test(id) ? id : "";
}

/** Uses a valid override when present; otherwise the Play City Adventures web stream ID. */
export function resolveGa4MeasurementId(value?: string | null): string {
  return normalizeGa4MeasurementId(value) || GA4_DEFAULT_MEASUREMENT_ID;
}

export function shouldLoadGa4(measurementId: string | null | undefined, consent: string | null | undefined): boolean {
  return Boolean(normalizeGa4MeasurementId(measurementId) && consent === "all");
}

export function ga4ValueFromCents(cents: number): number {
  return Math.round(cents) / 100;
}

export function ga4PurchaseStorageKey(transactionId: string): string {
  return `pca_ga4_purchase_${transactionId}`;
}

function browserSessionStorage(): Pick<Storage, "getItem" | "setItem"> | null {
  try {
    return (globalThis as { sessionStorage?: Storage }).sessionStorage ?? null;
  } catch {
    return null;
  }
}

export function ga4PurchaseAlreadySent(
  transactionId: string,
  storage?: Pick<Storage, "getItem"> | null,
): boolean {
  const id = transactionId.trim();
  if (!id) return true;
  try {
    const store = storage ?? browserSessionStorage();
    return store?.getItem(ga4PurchaseStorageKey(id)) === "1";
  } catch {
    return false;
  }
}

export function markGa4PurchaseSent(transactionId: string, storage?: Pick<Storage, "setItem"> | null): void {
  const id = transactionId.trim();
  if (!id) return;
  try {
    const store = storage ?? browserSessionStorage();
    store?.setItem(ga4PurchaseStorageKey(id), "1");
  } catch {
    /* private mode: the in-memory send still happened */
  }
}

function browserWindow(): Window | null {
  return (globalThis as { window?: Window }).window ?? null;
}

function browserDocument(): Document | null {
  return (globalThis as { document?: Document }).document ?? null;
}

function disableKey(measurementId: string): string {
  return `ga-disable-${measurementId}`;
}

function setGaDisabled(measurementId: string, disabled: boolean): void {
  const win = browserWindow();
  if (!win) return;
  (win as unknown as Record<string, unknown>)[disableKey(measurementId)] = disabled;
}

function ga4Ready(measurementId: string): boolean {
  const win = browserWindow();
  return Boolean(shouldLoadGa4(measurementId, readBrowserConsent()) && win && typeof win.gtag === "function");
}

function ensureGtag(win: Window): Gtag {
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== "function") {
    win.gtag = function gtag() {
      // gtag.js reads the Arguments object from dataLayer, not a rest array.
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
  }
  return win.gtag;
}

function scriptAlreadyPresent(measurementId: string): boolean {
  const doc = browserDocument();
  if (!doc) return false;
  return Boolean(doc.querySelector(`script[data-pca-ga4="${measurementId}"]`));
}

export function loadGa4(measurementId: string): boolean {
  const id = normalizeGa4MeasurementId(measurementId);
  const win = browserWindow();
  const doc = browserDocument();
  if (!id || !win || !doc) return false;
  if (!hasMarketingConsent(readBrowserConsent())) return false;

  setGaDisabled(id, false);
  const gtag = ensureGtag(win);

  if (configuredId !== id || !scriptAlreadyPresent(id)) {
    gtag("consent", "default", { ...GA4_CONSENT_GRANTED });
    if (!scriptAlreadyPresent(id)) {
      const script = doc.createElement("script");
      script.async = true;
      script.src = `${GA4_GTAG_SRC}?id=${encodeURIComponent(id)}`;
      script.dataset.pcaGa4 = id;
      doc.head.appendChild(script);
    }
    gtag("js", new Date());
    gtag("config", id, { send_page_view: false });
    configuredId = id;
  }

  gtag("consent", "update", { ...GA4_CONSENT_GRANTED });
  return true;
}

export function revokeGa4(measurementId?: string): void {
  const win = browserWindow();
  if (!win) return;
  const id = normalizeGa4MeasurementId(measurementId) || configuredId;
  if (id) setGaDisabled(id, true);
  if (typeof win.gtag !== "function") return;
  try {
    win.gtag("consent", "update", { ...GA4_CONSENT_DENIED });
  } catch {
    /* Tag never loaded or already gone. */
  }
}

export function trackGa4Event(measurementId: string, event: string, data?: Record<string, unknown>): boolean {
  const id = normalizeGa4MeasurementId(measurementId);
  const win = browserWindow();
  if (!id || !event || !win) return false;
  if (!hasMarketingConsent(readBrowserConsent())) return false;
  if (!loadGa4(id) || !ga4Ready(id)) return false;
  try {
    if (data) win.gtag!("event", event, data);
    else win.gtag!("event", event);
    return true;
  } catch {
    return false;
  }
}

export function trackGa4PageView(measurementId: string, pagePath: string): boolean {
  const win = browserWindow();
  const doc = browserDocument();
  if (!win || !doc) return false;
  const loc = (globalThis as { location?: Location }).location ?? win.location;
  return trackGa4Event(measurementId, "page_view", {
    page_path: pagePath,
    page_location: loc.href,
    page_title: doc.title,
  });
}

export function trackGa4ViewItem(
  measurementId: string,
  input: { currency?: string; value: number; items: Ga4Item[] },
): boolean {
  return trackGa4Event(measurementId, "view_item", {
    currency: input.currency ?? "EUR",
    value: input.value,
    items: input.items,
  });
}

export function trackGa4BeginCheckout(
  measurementId: string,
  input: { currency?: string; value: number; items: Ga4Item[] },
): boolean {
  return trackGa4Event(measurementId, "begin_checkout", {
    currency: input.currency ?? "EUR",
    value: input.value,
    items: input.items,
  });
}

export function trackGa4Purchase(
  measurementId: string,
  input: { transactionId: string; currency?: string; value: number; items?: Ga4Item[] },
): boolean {
  const transactionId = input.transactionId.trim();
  if (!transactionId) return false;
  if (ga4PurchaseAlreadySent(transactionId)) return false;
  const payload: Record<string, unknown> = {
    transaction_id: transactionId,
    currency: input.currency ?? "EUR",
    value: input.value,
  };
  if (input.items?.length) payload.items = input.items;
  const sent = trackGa4Event(measurementId, "purchase", payload);
  if (sent) markGa4PurchaseSent(transactionId);
  return sent;
}

export function trackGa4GenerateLead(
  measurementId: string,
  input?: { currency?: string; value?: number; leadSource?: string },
): boolean {
  const payload: Record<string, unknown> = {};
  if (input?.currency) payload.currency = input.currency;
  if (typeof input?.value === "number") payload.value = input.value;
  if (input?.leadSource) payload.lead_source = input.leadSource;
  return trackGa4Event(measurementId, "generate_lead", Object.keys(payload).length ? payload : undefined);
}

/** Test-only: forget that gtag was configured in this module instance. */
export function resetGa4ForTests(): void {
  configuredId = "";
}
