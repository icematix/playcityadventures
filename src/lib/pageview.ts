/**
 * Anonymous page view counting for the admin statistics.
 * The Worker (cloudflare/worker.ts) calls pageViewFor() for every response and stores the row in D1.
 * Nothing that identifies a visitor is kept: no cookie, no IP address, no user agent string.
 */
import { isGuideOnlyPath } from "../seo-engine/locales";
import { isBot } from "./bots";

const LOCALES = new Set(["nl", "en", "fr", "de"]);
const OWN_HOSTS = new Set(["playcityadventures.com", "www.playcityadventures.com"]);

/** Sections that are not counted: the admin itself and the logged-in partner portal. */
const SKIPPED_SECTIONS = new Set(["admin", "guide-preview"]);
const PARTNER_PORTAL = /^\/partners\/(dashboard|login|forgot|reset|settings)(\/|$)/;

export type PageViewRow = {
  id: string;
  createdAt: string;
  day: string;
  path: string;
  locale: string;
  country: string;
  referrerHost: string;
  source: string;
  medium: string;
  campaign: string;
  device: string;
  isEntry: boolean;
};

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Brussels", year: "numeric", month: "2-digit", day: "2-digit" });

/** The calendar day in Belgium, YYYY-MM-DD. */
export function belgianDay(date: Date): string {
  return dayFormat.format(date);
}

export function deviceOf(userAgent: string): "mobile" | "tablet" | "desktop" {
  if (/iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i.test(userAgent)) return "tablet";
  if (/Mobi|iPhone|iPod|Android|Windows Phone/i.test(userAgent)) return "mobile";
  return "desktop";
}

export function referrerHostOf(referer: string | null): string {
  if (!referer) return "";
  try {
    const host = new URL(referer).hostname.toLowerCase().replace(/^www\./, "");
    return OWN_HOSTS.has(host) || OWN_HOSTS.has(`www.${host}`) ? "self" : host.slice(0, 120);
  } catch {
    return "";
  }
}

/** Order pages carry an order number: only the section is kept. */
function cleanPath(rest: string): string {
  if (/^\/orders\/(?!lookup$)[^/]+/.test(rest)) return "/orders/…";
  if (/^\/checkout\/simulate/.test(rest)) return "/checkout/simulate";
  return rest.slice(0, 200) || "/";
}

const clip = (value: string | null, max = 60) => (value ?? "").trim().toLowerCase().slice(0, max);

/**
 * The row to store for this request and response, or null when it is not a page view:
 * not a GET, not a 200, a bot, a prefetch, an asset or API call, or an admin or partner portal page.
 */
export function pageViewFor(
  request: Request,
  status: number,
  country: string | undefined,
  now: Date = new Date(),
  id: string = crypto.randomUUID(),
): PageViewRow | null {
  if (request.method !== "GET" || status !== 200) return null;
  const headers = request.headers;
  if (isBot(headers.get("user-agent"))) return null;
  if (headers.has("next-router-prefetch") || /prefetch|prerender/i.test(headers.get("sec-purpose") ?? headers.get("purpose") ?? "")) return null;

  const isNavigation = headers.has("rsc"); // A click inside the shop: the browser asks for the next page's data.
  const dest = headers.get("sec-fetch-dest");
  const isDocument = dest ? dest === "document" : (headers.get("accept") ?? "").includes("text/html");
  if (!isNavigation && !isDocument) return null;

  const url = new URL(request.url);
  const parts = url.pathname.split("/");
  const locale = parts[1] ?? "";
  if (!LOCALES.has(locale) && !isGuideOnlyPath(url.pathname)) return null;
  const rest = `/${parts.slice(2).join("/")}`.replace(/\/+$/, "") || "/";
  if (SKIPPED_SECTIONS.has(parts[2] ?? "") || PARTNER_PORTAL.test(rest)) return null;
  if (/\.[a-z0-9]+$/i.test(rest)) return null;

  const referrerHost = isNavigation ? "self" : referrerHostOf(headers.get("referer"));
  const ref = url.searchParams.get("ref");
  // A partner ?ref= wins over utm_source so /admin/visitors still lists the code
  // when the same link also carries GA4 campaign parameters.
  const source =
    ref && /^[A-Za-z0-9-]{3,24}$/.test(ref)
      ? `partner:${ref.toUpperCase()}`
      : clip(url.searchParams.get("utm_source"));

  return {
    id,
    createdAt: now.toISOString().replace("Z", "+00:00"),
    day: belgianDay(now),
    path: cleanPath(rest),
    locale,
    country: /^[A-Z]{2}$/.test(country ?? "") ? (country as string) : "",
    referrerHost: referrerHost === "self" ? "" : referrerHost,
    source,
    medium: clip(url.searchParams.get("utm_medium")),
    campaign: clip(url.searchParams.get("utm_campaign"), 80),
    device: deviceOf(headers.get("user-agent") ?? ""),
    isEntry: !isNavigation && referrerHost !== "self",
  };
}

export const PAGE_VIEW_INSERT =
  'INSERT INTO "PageView" ("id", "createdAt", "day", "path", "locale", "country", "referrerHost", "source", "medium", "campaign", "device", "isEntry") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';

export function pageViewValues(row: PageViewRow): (string | number)[] {
  return [row.id, row.createdAt, row.day, row.path, row.locale, row.country, row.referrerHost, row.source, row.medium, row.campaign, row.device, row.isEntry ? 1 : 0];
}

/** How long page views are kept. */
export const PAGE_VIEW_DAYS = 400;

const SEARCH = /(^|\.)(google|bing|duckduckgo|ecosia|yahoo|qwant|startpage|brave|yandex|baidu|naver|seznam)\./;
const SOCIAL = /(^|\.)(facebook|fb|instagram|pinterest|tiktok|twitter|x|t|reddit|linkedin|lnkd|youtube|threads|snapchat|tumblr|quora|whatsapp|messenger)\.(com|net|co|me|it|app|in)$|^lm\.facebook\.com$|^l\.instagram\.com$/;
const AI = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com|mistral\.ai)$/;
const MAIL = /(^|\.)(mail\.google\.com|outlook\.(live|office)\.com|mail\.yahoo\.com)$/;

export type Channel = "direct" | "search" | "social" | "ai" | "partner" | "campaign" | "mail" | "referral";

/** The channel a visit came through, for the source chart. */
export function channelOf(row: { referrerHost: string; source: string; medium: string }): Channel {
  if (row.source.startsWith("partner:")) return "partner";
  if (row.medium === "email" || row.medium === "newsletter" || MAIL.test(row.referrerHost)) return "mail";
  if (row.source) return "campaign";
  const host = row.referrerHost;
  if (!host) return "direct";
  if (AI.test(host)) return "ai";
  if (SEARCH.test(host)) return "search";
  if (SOCIAL.test(host)) return "social";
  return "referral";
}
