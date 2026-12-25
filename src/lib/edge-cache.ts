/**
 * Which requests the Worker may answer from Cloudflare's edge cache, so that
 * public pages do not run Next.js (and its CPU) on every visit.
 */

const LOCALES = new Set(["nl", "en", "fr", "de"]);

/** Public, cookie-free sections. Cart, checkout, orders, partners, admin, guest pages and the API never are. */
const PUBLIC_SECTIONS = new Set([
  "",
  "about",
  "adventures",
  "blog",
  "collections",
  "destinations",
  "faq",
  "free-teaser",
  "gratis-proefspel",
  "how-it-works",
  "indoor",
  "kostenlose-vorschau",
  "legal",
]);

const PUBLIC_FILES = new Set(["/sitemap.xml", "/robots.txt", "/llms.txt"]);

/**
 * Query parameters that only tell analytics where a visitor came from. They do not change the page,
 * so a URL with nothing else in its query shares the cached copy of the plain URL.
 * Not ?ref= or ?sid=: the middleware turns those into the partner cookies.
 */
const TRACKING_PARAMS = new Set(["gclid", "gbraid", "wbraid", "dclid", "fbclid", "msclkid", "ttclid", "twclid", "li_fat_id", "mc_cid", "mc_eid", "igshid", "_ga", "_gl"]);

export function isTrackingParam(name: string): boolean {
  return name.startsWith("utm_") || TRACKING_PARAMS.has(name);
}

/** True when the query is empty or holds tracking parameters only. */
export function onlyTrackingQuery(url: URL): boolean {
  for (const name of url.searchParams.keys()) if (!isTrackingParam(name.toLowerCase())) return false;
  return true;
}

/** The URL without its tracking parameters: the address the page is rendered and cached for. */
export function withoutTracking(url: URL): URL {
  const clean = new URL(url.toString());
  for (const name of [...clean.searchParams.keys()]) if (isTrackingParam(name.toLowerCase())) clean.searchParams.delete(name);
  if ([...clean.searchParams.keys()].length === 0) clean.search = "";
  return clean;
}

/** Seconds a cached copy is served. A deploy starts a new cache (the key carries the version). Matches the public page revalidate window. */
export const EDGE_TTL_SECONDS = 3600;

export function isEdgeCacheable(method: string, url: URL, headers: Headers): boolean {
  if (method !== "GET" && method !== "HEAD") return false;
  // Other query strings carry partner codes (?ref=), filters and React Server Component requests (?_rsc=).
  if (!onlyTrackingQuery(url)) return false;
  if (headers.has("rsc") || headers.has("next-router-prefetch") || headers.has("next-action")) return false;
  if (PUBLIC_FILES.has(url.pathname)) return true;
  if (/^\/api\/search-index\/(nl|en|fr|de)$/.test(url.pathname)) return true;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length === 0 || !LOCALES.has(parts[0])) return false;
  return isPublicPage(parts);
}

function isPublicPage(parts: string[]): boolean {
  // The partner programme page itself is public; everything below it is personal.
  if (parts[1] === "partners") return parts.length === 2;
  return PUBLIC_SECTIONS.has(parts[1] ?? "");
}

/** Request headers that decide what a page navigation or prefetch inside the shop returns. */
const RSC_HEADERS = ["rsc", "next-router-prefetch", "next-router-segment-prefetch", "next-router-state-tree", "next-url"];

/**
 * The cache key for a navigation or prefetch to a public page, else null. The headers themselves are
 * in the key, not the ?_rsc= hash the browser sends, so nobody can store a wrong answer under it.
 */
export function rscVariant(method: string, url: URL, headers: Headers): string | null {
  if (method !== "GET" || headers.get("rsc") !== "1" || headers.has("next-action")) return null;
  for (const name of url.searchParams.keys()) if (name !== "_rsc") return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (!LOCALES.has(parts[0]) || !isPublicPage(parts)) return null;
  return RSC_HEADERS.map((name) => headers.get(name) ?? "").join("\n");
}

/** The cache key: the page URL plus the deployed version, so a new deploy never serves old pages. */
export function edgeCacheKey(url: URL, version: string): string {
  const key = new URL(url.toString());
  key.search = `__v=${encodeURIComponent(version)}`;
  return key.toString();
}
