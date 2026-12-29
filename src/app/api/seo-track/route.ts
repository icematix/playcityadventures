import { NextResponse } from "next/server";
import { z } from "zod";
import { isBot } from "@/lib/bots";
import { consentFromCookieHeader, hasMarketingConsent } from "@/lib/cookie-consent";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { seoEngineEnabled } from "@/seo-engine/flag";
import { CHANNELS, GUIDE_EVENTS, isGuideKey } from "@/seo-engine/journey";
import { GUIDE_LOCALES } from "@/seo-engine/locales";
import { countEvent, recordPurchase } from "@/seo-engine/metrics-store";

const guide = z.string().refine(isGuideKey);
const locale = z.enum(GUIDE_LOCALES);
const channel = z.enum(CHANNELS);
const schema = z.union([
  z.object({ event: z.literal("guide_purchase"), order: z.string().regex(/^[A-Za-z0-9-]{4,40}$/), token: z.string().min(16).max(200), credits: z.array(z.object({ guide, locale, channel, role: z.enum(["direct", "assisted"]) })).min(1).max(12) }),
  z.object({ event: z.enum(GUIDE_EVENTS).exclude(["guide_purchase"]), guide, locale, channel }),
]);

/** Counts what readers of a guide do. Only with consent, and without anything that identifies the visitor. */
export async function POST(request: Request) {
  try {
    if (!seoEngineEnabled()) return NextResponse.json({ error: "not_found" }, { status: 404 });
    assertSameOrigin(request);
    if (isBot(request.headers.get("user-agent"))) return new NextResponse(null, { status: 204 });
    if (!hasMarketingConsent(consentFromCookieHeader(request.headers.get("cookie")))) return new NextResponse(null, { status: 204 });
    if (!allow(`seo-track:${clientIp(request)}`, 120, 60_000)) return new NextResponse(null, { status: 429 });
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    if (parsed.data.event === "guide_purchase") {
      return NextResponse.json({ result: await recordPurchase(parsed.data.order, parsed.data.token, parsed.data.credits) });
    }
    await countEvent(parsed.data);
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
