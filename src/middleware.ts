import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const response = handleI18n(request);
  const ref = request.nextUrl.searchParams.get("ref");
  if (ref && /^[A-Za-z0-9-]{3,24}$/.test(ref)) {
    response.cookies.set("ca_ref", ref.toUpperCase(), {
      maxAge: 60 * 60 * 24 * 30,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }
  const guestCode = request.nextUrl.searchParams.get("code");
  if (guestCode && /^[A-Za-z0-9-]{4,40}$/.test(guestCode)) {
    response.cookies.set("ca_guest", guestCode.toUpperCase(), {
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
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
