import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";
import { seoEngineEnabled } from "@/seo-engine/flag";
import { saveImage } from "@/seo-engine/image-store";
import { GuideError } from "@/seo-engine/store";

const MAX_BODY = 9_000_000;
const httpsOrEmpty = (value: string) => (value === "" || /^https:\/\/[^\s"'<>]+$/i.test(value) ? value : null);

/** One photo in its sizes, made in the admin's browser. */
export async function POST(request: Request) {
  try {
    if (!seoEngineEnabled()) return NextResponse.json({ error: "not_found" }, { status: 404 });
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    if (Number(request.headers.get("content-length") ?? MAX_BODY + 1) > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
    const form = await request.formData();
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const licenseUrl = httpsOrEmpty(text("licenseUrl"));
    const sourceUrl = httpsOrEmpty(text("sourceUrl"));
    if (!text("credit") || !text("license") || licenseUrl === null || sourceUrl === null) return NextResponse.json({ error: "validation" }, { status: 400 });
    const sizes = [];
    for (const entry of form.getAll("file")) {
      const match = typeof entry === "string" ? null : /^(\d{2,4})x(\d{2,4})$/.exec(entry.name);
      if (typeof entry === "string" || !match) return NextResponse.json({ error: "validation" }, { status: 400 });
      sizes.push({ width: Number(match[1]), height: Number(match[2]), data: new Uint8Array(await entry.arrayBuffer()) });
    }
    return NextResponse.json(await saveImage({ citySlug: text("citySlug"), ref: text("ref"), sizes, credit: text("credit"), license: text("license"), licenseUrl, sourceUrl }));
  } catch (error) {
    if (error instanceof GuideError) return NextResponse.json({ error: error.code }, { status: error.status });
    console.error("admin_guide_image_failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
