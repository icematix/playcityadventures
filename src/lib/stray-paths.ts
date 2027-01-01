/**
 * Paths with a file extension outside a language (/wp-login.php, /apple-touch-icon.png, /.env)
 * would otherwise reach app/[locale] with the file name as "locale" and crash a page (500).
 * The middleware rewrites them to the same path inside a language, where the catch-all
 * route answers with the localized 404 page.
 */

import { INDEXNOW_KEY_PATH } from "./indexnow";

const LOCALES = ["nl", "en", "fr", "de"] as const;
const DEFAULT_LOCALE = "nl";

/** Files the app itself serves at the top level. */
const APP_FILES = new Set(["/favicon.ico", "/apple-icon.png", "/robots.txt", "/sitemap.xml", "/logo.png", "/llms.txt", INDEXNOW_KEY_PATH]);

/** Folders of static files in public/: a missing file there stays a plain 404. */
const FILE_FOLDERS = new Set(["previews", "og", "samples", "teasers", "fonts", "guide-images", "_next", "api"]);

/** The best shop language from an Accept-Language header, else Dutch. */
export function preferredLocale(acceptLanguage: string | null): string {
  const wanted = (acceptLanguage ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.split("-")[0], q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter((entry) => entry.lang && entry.q > 0)
    .sort((a, b) => b.q - a.q);
  const hit = wanted.find((entry) => (LOCALES as readonly string[]).includes(entry.lang));
  return hit ? hit.lang : DEFAULT_LOCALE;
}

/**
 * The path to rewrite to for a stray file path, or null when the request must go on as it is
 * (pages, a language prefix, app files and the static file folders).
 */
export function strayFileRewrite(pathname: string, acceptLanguage: string | null): string | null {
  if (!pathname.includes(".")) return null;
  if (APP_FILES.has(pathname)) return null;
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  if ((LOCALES as readonly string[]).includes(first)) return null;
  if (FILE_FOLDERS.has(first)) return null;
  return `/${preferredLocale(acceptLanguage)}${pathname}`;
}
