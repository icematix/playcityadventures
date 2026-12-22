import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { isTeaserLang, teaserPdfPath, teaserPdfUrl } from "@/lib/teaser";
import { sendTeaserMail1, upsertTeaserSignup } from "@/lib/teaser-store";

const schema = z.object({
  email: z.string().trim().email().max(200),
  lang: z.string().trim().toLowerCase(),
  website: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
  } catch {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  if (!allow(`teaser:${clientIp(request)}`, 8, 60 * 60_000)) {
    return NextResponse.json({ error: "rate" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success || !isTeaserLang(parsed.data.lang)) {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }

  const lang = parsed.data.lang;
  const pdfUrl = teaserPdfUrl(lang);
  const downloadPath = teaserPdfPath(lang);

  // Honeypot: bots that fill the hidden field get a quiet success and no mail.
  if (parsed.data.website?.trim()) {
    return NextResponse.json({ ok: true, pdfUrl, downloadPath });
  }

  try {
    const signup = await upsertTeaserSignup({ email: parsed.data.email, lang });
    await sendTeaserMail1(signup);
    return NextResponse.json({ ok: true, pdfUrl, downloadPath });
  } catch (error) {
    console.error("teaser_signup_failed", String(error));
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
