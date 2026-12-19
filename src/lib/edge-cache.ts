/**
 * Which requests the Worker may answer from Cloudflare's edge cache, so that
 * public pages do not run Next.js (and its CPU) on every visit.
 */

const LOCALES = new Set(["nl", "en", "fr", "de"]);

/** Public, cookie-free sections. Cart, checkout, orders, partners, admin, guest pages and the API never are. */
const PUBLIC_SECTIONS = new Set(["", "about", "adventures", "collections", "destinations", "faq", "how-it-works", "indoor", "legal"]);

const PUBLIC_FILES = new Set(["/sitemap.xml", "/robots.txt", "/llms.txt"]);

/** Seconds a cached copy is served. A deploy starts a new cache (the key carries the version). */
export const EDGE_TTL_SECONDS = 600;

export function isEdgeCacheable(method: string, url: URL, headers: Headers): boolean {
  if (method !== "GET" && method !== "HEAD") return false;
  // Query strings carry partner codes (?ref=), filters and React Server Component requests (?_rsc=).
  if (url.search !== "") return false;
  if (headers.has("rsc") || headers.has("next-router-prefetch") || headers.has("next-action")) return false;
  if (PUBLIC_FILES.has(url.pathname)) return true;
  if (/^\/api\/search-index\/(nl|en|fr|de)$/.test(url.pathname)) return true;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length === 0 || !LOCALES.has(parts[0])) return false;
  return PUBLIC_SECTIONS.has(parts[1] ?? "");
}

/** The cache key: the page URL plus the deployed version, so a new deploy never serves old pages. */
export function edgeCacheKey(url: URL, version: string): string {
  const key = new URL(url.toString());
  key.search = `__v=${encodeURIComponent(version)}`;
  return key.toString();
}
