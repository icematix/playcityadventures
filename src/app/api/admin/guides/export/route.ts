import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { seoEngineEnabled } from "@/seo-engine/flag";
import { exportCity } from "@/seo-engine/import-store";

/** One city as an import package. The browser fetches the photos and makes the ZIP. */
export async function GET(request: Request) {
  if (!seoEngineEnabled()) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const city = new URL(request.url).searchParams.get("city") ?? "";
  const result = /^[a-z0-9-]{2,60}$/.test(city) ? await exportCity(city) : null;
  if (!result) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
