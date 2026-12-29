/**
 * What the browser remembers about the guides a visitor read, so a later sale can be linked to them.
 * Only written after the visitor accepted optional cookies (cookie-consent.ts), removed when they change their mind.
 */
export const JOURNEY_KEY = "pca_guides";
export const JOURNEY_DAYS = 30;
const MAX_GUIDES = 12;
const DAY_MS = 86_400_000;

export const GUIDE_EVENTS = [
  "guide_view",
  "guide_scroll",
  "guide_product_click",
  "guide_free_trial_click",
  "guide_add_to_cart",
  "guide_checkout_started",
  "guide_purchase",
] as const;
export type GuideEvent = (typeof GUIDE_EVENTS)[number];

export const CHANNELS = ["organic", "direct", "social", "partner", "paid", "other"] as const;
export type TrafficChannel = (typeof CHANNELS)[number];

export type Touch = { guide: string; locale: string; channel: TrafficChannel; seen: number; clicked?: number };
export type Journey = { touches: Touch[]; sent: string[] };
export type Credit = { guide: string; locale: string; role: "direct" | "assisted"; channel: TrafficChannel };

const GUIDE = /^[a-z0-9-]{1,60}:[a-z0-9:-]{1,90}$/;
export const isGuideKey = (value: string) => GUIDE.test(value);

const SEARCH = /(^|\.)(google|bing|duckduckgo|ecosia|yahoo|qwant|startpage|brave|yandex|baidu|naver|seznam)\./;
const SOCIAL = /(^|\.)(facebook|fb|instagram|pinterest|tiktok|twitter|x|t|reddit|linkedin|lnkd|youtube|threads|snapchat)\.(com|net|co|it|me)$/;
const PAID = /^(?:cpc|ppc|paid|paid[-_]?social|paidsocial|paidsearch|display|cpm|ads?)$/i;

/** Where this visit came from. A partner link or a paid click counts as such, whatever the referring site is. */
export function trafficChannel(input: { referrerHost: string; medium?: string; source?: string; partner?: boolean; clickId?: boolean }): TrafficChannel {
  if (input.partner) return "partner";
  if (input.clickId || PAID.test(input.medium ?? "")) return "paid";
  const host = input.referrerHost.toLowerCase().replace(/^www\./, "");
  if (/^(?:social|organic[-_]social)$/i.test(input.medium ?? "") || SOCIAL.test(host)) return "social";
  if (SEARCH.test(host) || /^organic$/i.test(input.medium ?? "")) return "organic";
  if (input.source) return "other";
  return host ? "other" : "direct";
}

export function readJourney(raw: string | null, now: number): Journey {
  try {
    const value = JSON.parse(raw ?? "") as Journey;
    const touches = (Array.isArray(value.touches) ? value.touches : []).filter(
      (touch) => isGuideKey(touch.guide) && typeof touch.seen === "number" && now - touch.seen < JOURNEY_DAYS * DAY_MS && (CHANNELS as readonly string[]).includes(touch.channel),
    );
    return { touches: touches.slice(-MAX_GUIDES), sent: Array.isArray(value.sent) ? value.sent.filter((item) => typeof item === "string").slice(-20) : [] };
  } catch {
    return { touches: [], sent: [] };
  }
}

/** Adds a visit to a guide. The channel of the first visit is kept: that is how the reader found us. */
export function withView(journey: Journey, view: { guide: string; locale: string; channel: TrafficChannel }, now: number): Journey {
  const earlier = journey.touches.find((touch) => touch.guide === view.guide && touch.locale === view.locale);
  const rest = journey.touches.filter((touch) => touch !== earlier);
  return { ...journey, touches: [...rest, { ...view, channel: earlier?.channel ?? view.channel, seen: now, ...(earlier?.clicked ? { clicked: earlier.clicked } : {}) }].slice(-MAX_GUIDES) };
}

export function withClick(journey: Journey, guide: string, locale: string, now: number): Journey {
  return { ...journey, touches: journey.touches.map((touch) => (touch.guide === guide && touch.locale === locale ? { ...touch, clicked: now } : touch)) };
}

/** The guide that gets the direct credit: the last one the visitor clicked through from. */
export function leadingTouch(journey: Journey): Touch | null {
  return [...journey.touches].filter((touch) => touch.clicked).sort((a, b) => b.clicked! - a.clicked!)[0] ?? null;
}

/** One order: at most one direct guide, every other guide of the last 30 days assisted. */
export function credits(journey: Journey): Credit[] {
  const lead = leadingTouch(journey);
  return journey.touches.map((touch) => ({ guide: touch.guide, locale: touch.locale, role: touch === lead ? "direct" : "assisted", channel: touch.channel }));
}
