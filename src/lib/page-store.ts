/**
 * Keeps the last good copy of every public page in R2, next to the short-lived edge cache.
 * A deploy empties the edge cache, and rendering a page can fail when the Worker runs out of
 * CPU time. Visitors and search engines then get the last good copy instead of an error.
 */

export const PAGE_PREFIX = "page-html/";
export const WARM_STATE_KEY = `${PAGE_PREFIX}warm-state.json`;

/** A copy younger than this is served as it is; an older one is served and refreshed behind the scenes. */
export const FRESH_SECONDS = 3600;
/** A copy older than this is only served when rendering fails. */
export const MAX_STALE_SECONDS = 24 * 3600;
/** How long the edge keeps a copy that waits for a new render. */
export const RETRY_SECONDS = 60;

export type CopyMeta = { version: string; at: number };
export type CopyUse = "fresh" | "refresh" | "fallback";

export function pageKey(url: URL): string {
  return `${PAGE_PREFIX}${url.pathname.replace(/^\/+|\/+$/g, "") || "index"}`;
}

/** What to do with a stored copy: an older deploy's page points to scripts that are gone, so it is a fallback only. */
export function copyUse(meta: CopyMeta, version: string, now: number): CopyUse {
  const age = (now - meta.at) / 1000;
  if (meta.version !== version || age > MAX_STALE_SECONDS) return "fallback";
  return age > FRESH_SECONDS ? "refresh" : "fresh";
}

export function edgeSeconds(meta: CopyMeta, use: CopyUse, now: number): number {
  if (use !== "fresh") return RETRY_SECONDS;
  return Math.max(RETRY_SECONDS, Math.round(FRESH_SECONDS - (now - meta.at) / 1000));
}

/** A render that is cut off halfway still has status 200, so a page only counts when it is complete. */
export function isComplete(contentType: string | null, body: string): boolean {
  if (!body) return false;
  const type = contentType ?? "";
  if (type.includes("html")) return body.trimEnd().endsWith("</html>");
  if (type.includes("xml")) return body.trimEnd().endsWith("</urlset>");
  return true;
}

export type WarmState = { version: string; queue: string[]; fails: Record<string, number> };
const MAX_FAILS = 3;

/** Paths of the pages in the sitemap, in the order of the sitemap. */
export function sitemapPaths(xml: string): string[] {
  return [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname))];
}

/** The queue after one render: done pages leave it, failed ones go to the back, at most three times. */
export function afterRender(state: WarmState, path: string, ok: boolean): WarmState {
  const queue = state.queue.filter((item) => item !== path);
  const fails = { ...state.fails };
  if (ok) delete fails[path];
  else {
    fails[path] = (fails[path] ?? 0) + 1;
    if (fails[path] < MAX_FAILS) queue.push(path);
  }
  return { ...state, queue, fails };
}
