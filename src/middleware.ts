import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { INDEXNOW_KEY_PATH } from "./lib/indexnow";

const handleI18n = createMiddleware(routing);

const PUBLIC_FILE = new Set([
  "/llms.txt",
  "/robots.txt",
  "/sitemap.xml",
  "/favicon.ico",
  "/apple-icon.png",
  "/logo.png",
  INDEXNOW_KEY_PATH,
]);

function isPublicAsset(pathname: string): boolean {
  if (PUBLIC_FILE.has(pathname)) return true;
  return pathname.startsWith("/og/") || pathname.startsWith("/samples/") || pathname.startsWith("/previews/");
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Root files skip the locale prefix. Unknown ones must 404 instead of entering [locale].
  if (pathname.includes(".")) {
    if (isPublicAsset(pathname)) return NextResponse.next();
    return new NextResponse("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const response = handleI18n(request);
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
  matcher: ["/((?!api|_next).*)"],
};
