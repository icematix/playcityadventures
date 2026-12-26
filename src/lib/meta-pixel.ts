/** Browser Meta Pixel helpers. Every call no-ops unless a pixel ID is set and marketing cookies were accepted. */

import { hasMarketingConsent, readBrowserConsent } from "./cookie-consent";

export const META_PIXEL_SRC = "https://connect.facebook.net/en_US/fbevents.js";

export type MetaStandardEvent = "PageView" | "ViewContent" | "Lead" | "InitiateCheckout" | "Purchase";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: Fbq;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export function normalizePixelId(value: string | null | undefined): string {
  const id = (value ?? "").trim();
  return /^\d{5,20}$/.test(id) ? id : "";
}

export function shouldLoadMetaPixel(pixelId: string | null | undefined, consent: string | null | undefined): boolean {
  return Boolean(normalizePixelId(pixelId) && consent === "all");
}

export function centsToEur(cents: number): number {
  return Math.round(cents) / 100;
}

export function purchaseEventId(orderNumber: string): string {
  return `purchase_${orderNumber}`;
}

export function leadEventId(seed?: string): string {
  const token = (seed ?? "").trim() || (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`);
  return token.startsWith("lead_") ? token.slice(0, 80) : `lead_${token}`.slice(0, 80);
}

function pixelReady(pixelId: string): boolean {
  return shouldLoadMetaPixel(pixelId, readBrowserConsent()) && typeof window !== "undefined" && typeof window.fbq === "function";
}

export function loadMetaPixel(pixelId: string): boolean {
  const id = normalizePixelId(pixelId);
  if (!id || typeof window === "undefined" || typeof document === "undefined") return false;
  if (!hasMarketingConsent(readBrowserConsent())) return false;
  if (window.fbq?.loaded) {
    window.fbq("consent", "grant");
    return true;
  }
  if (!window.fbq) {
    const fbq: Fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue?.push(args);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = META_PIXEL_SRC;
    script.dataset.pcaMetaPixel = id;
    document.head.appendChild(script);
  }
  window.fbq("consent", "grant");
  window.fbq("init", id);
  return true;
}

export function revokeMetaPixel(): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  try {
    window.fbq("consent", "revoke");
  } catch {
    /* Pixel never loaded or already gone. */
  }
}

export function trackMetaEvent(
  pixelId: string,
  event: MetaStandardEvent,
  data?: Record<string, unknown>,
  eventId?: string,
): boolean {
  const id = normalizePixelId(pixelId);
  if (!id || typeof window === "undefined") return false;
  if (!hasMarketingConsent(readBrowserConsent())) return false;
  if (!loadMetaPixel(id) || !pixelReady(id)) return false;
  try {
    if (eventId) window.fbq!("track", event, data ?? {}, { eventID: eventId });
    else if (data) window.fbq!("track", event, data);
    else window.fbq!("track", event);
    return true;
  } catch {
    return false;
  }
}
