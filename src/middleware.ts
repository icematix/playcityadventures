import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { legacyCountryRedirectPath } from "./lib/legacy-country-redirect";
import { strayFileRewrite } from "./lib/stray-paths";
import { seoEngineEnabled } from "./seo-engine/flag";
import { isGuideOnlyPath } from "./seo-engine/locales";

const handleI18n = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Crawlers must get robots.txt and sitemap.xml without language redirects or cookies.
  if (pathname === "/robots.txt" || pathname === "/sitemap.xml") {
    return NextResponse.next();
  }
  if (pathname.includes(".")) {
    // File-like paths skip the language handling. Unknown ones outside a language get the localized 404.
    const target = strayFileRewrite(pathname, request.headers.get("accept-language"));
    return target ? NextResponse.rewrite(new URL(target, request.url)) : NextResponse.next();
  }
  const canonicalCountry = legacyCountryRedirectPath(pathname);
  if (canonicalCountry) {
    const url = request.nextUrl.clone();
    url.pathname = canonicalCountry;
    return NextResponse.redirect(url, 301);
  }
  // Spanish and Italian have guides but no shop, so the shop's language handling leaves those paths alone.
  const response = seoEngineEnabled() && isGuideOnlyPath(pathname) ? NextResponse.next() : handleI18n(request);
  const ref = request.nextUrl.searchParams.get("ref");
  if (ref && /^[A-Za-z0-9-]{3,24}$/.test(ref)) {
    // Last click wins: a code link replaces an earlier partner visit.
    if (request.cookies.get("ca_ref")?.value !== ref.toUpperCase()) response.cookies.delete("ca_sid");
    response.cookies.set("ca_ref", ref.toUpperCase(), {
      maxAge: 60 * 60 * 24 * 30,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }
  const sid = request.nextUrl.searchParams.get("sid");
  if (sid && /^c[a-z0-9]{8,}$/i.test(sid)) {
    response.cookies.set("ca_sid", sid, {
      maxAge: 60 * 60 * 24 * 30,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }
  return response;
}

export const config = {
  // File-like paths run through here too, so stray ones (/wp-login.php) can get a 404 instead of a 500.
  matcher: ["/((?!api|_next|robots.txt|sitemap.xml).*)"],
};
