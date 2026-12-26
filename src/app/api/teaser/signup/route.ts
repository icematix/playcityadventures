import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { isTeaserLang, teaserPdfPath, teaserPdfUrl } from "@/lib/teaser";
import { sendTeaserMail1, upsertTeaserSignup } from "@/lib/teaser-store";
import { parseUtmRecord } from "@/lib/utm";
import { leadEventId } from "@/lib/meta-pixel";
import { sendMetaLead } from "@/lib/meta-capi";
import { siteUrl } from "@/lib/company";

const schema = z.object({
  email: z.string().trim().email().max(200),
  lang: z.string().trim().toLowerCase(),
  website: z.string().max(200).optional(),
  marketingConsent: z.boolean().optional(),
  eventId: z.string().trim().max(80).optional(),
  utm: z
    .object({
      utm_source: z.string().max(100).optional(),
      utm_medium: z.string().max(100).optional(),
      utm_campaign: z.string().max(100).optional(),
      utm_content: z.string().max(100).optional(),
      utm_term: z.string().max(100).optional(),
    })
    .optional(),
  utm_source: z.string().max(100).optional(),
  utm_medium: z.string().max(100).optional(),
  utm_campaign: z.string().max(100).optional(),
  utm_content: z.string().max(100).optional(),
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
  const eventId = leadEventId(parsed.data.eventId);
  const marketingConsent = parsed.data.marketingConsent === true;
  const utm = parseUtmRecord({
    ...parsed.data.utm,
    utm_source: parsed.data.utm?.utm_source ?? parsed.data.utm_source,
    utm_medium: parsed.data.utm?.utm_medium ?? parsed.data.utm_medium,
    utm_campaign: parsed.data.utm?.utm_campaign ?? parsed.data.utm_campaign,
    utm_content: parsed.data.utm?.utm_content ?? parsed.data.utm_content,
  });

  // Honeypot: bots that fill the hidden field get a quiet success and no mail.
  if (parsed.data.website?.trim()) {
    return NextResponse.json({ ok: true, pdfUrl, downloadPath });
  }

  try {
    const signup = await upsertTeaserSignup({ email: parsed.data.email, lang, utm });
    await sendTeaserMail1(signup);
    if (marketingConsent) {
      await sendMetaLead({
        eventId,
        email: signup.email,
        marketingConsent: true,
        eventSourceUrl: `${siteUrl()}/${lang}${lang === "nl" ? "/gratis-proefspel" : lang === "de" ? "/kostenlose-vorschau" : "/free-teaser"}`,
        clientIp: clientIp(request),
        userAgent: request.headers.get("user-agent") ?? undefined,
      });
    }
    return NextResponse.json({ ok: true, pdfUrl, downloadPath, eventId });
  } catch (error) {
    console.error("teaser_signup_failed", String(error));
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
