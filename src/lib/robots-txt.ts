/** Shared robots.txt body and headers for Next.js and the Cloudflare Worker. */

export const ROBOTS_CACHE_CONTROL = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400";

export const ROBOTS_HEADERS = {
  "content-type": "text/plain; charset=utf-8",
  "cache-control": ROBOTS_CACHE_CONTROL,
} as const;

const DISALLOW = ["/api/", "/*/admin", "/*/cart", "/*/checkout", "/*/orders", "/*/partners/dashboard", "/*/go/"];

export function siteIsIndexable(value: string | undefined | null): boolean {
  return value === "true";
}

/** Plain-text robots.txt. Indexable shops allow public pages; others block the whole site. */
export function robotsTxt(indexable: boolean, sitemapUrl: string): string {
  if (!indexable) {
    return "User-Agent: *\nDisallow: /\n";
  }
  return [
    "User-Agent: *",
    "Allow: /",
    ...DISALLOW.map((path) => `Disallow: ${path}`),
    "",
    `Sitemap: ${sitemapUrl}`,
    "",
  ].join("\n");
}

export function robotsTxtResponse(indexable: boolean, sitemapUrl: string, method = "GET"): Response {
  const body = robotsTxt(indexable, sitemapUrl);
  return new Response(method === "HEAD" ? null : body, { status: 200, headers: ROBOTS_HEADERS });
}
