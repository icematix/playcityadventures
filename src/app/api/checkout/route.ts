import { NextResponse } from "next/server";
import { z } from "zod";
import { AGE_GROUPS, GAME_LOCALES, LOCALES } from "@/lib/locales";
import { referralCode, referralSessionId } from "@/lib/session";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { parseGiftSendOn } from "@/lib/gift";
import { createPendingOrder, OrderError } from "@/lib/orders";
import { paymentsMode } from "@/lib/company";
import { CHECKOUT_COUNTRIES } from "@/lib/vat";
import { createStripeCheckout } from "@/lib/stripe-fulfill";
import { parseUtmRecord, utmFromCookieHeader } from "@/lib/utm";

const schema = z.object({
  locale: z.enum(LOCALES),
  email: z.string().email().max(200),
  buyerName: z.string().trim().min(2).max(120),
  countryCode: z.string().regex(/^[A-Za-z]{2}$/),
  companyName: z.string().max(160).optional(),
  vatNumber: z.string().max(24).optional(),
  withdrawalConsent: z.literal(true),
  gift: z
    .object({
      recipientName: z.string().trim().min(1).max(120),
      recipientEmail: z.string().trim().email().max(200),
      message: z.string().max(600).default(""),
      sendOn: z.string().max(10).optional(),
    })
    .nullish(),
  lines: z
    .array(
      z.object({
        slug: z.string().min(1).max(80),
        fileLocale: z.enum(GAME_LOCALES),
        ageGroup: z.enum(AGE_GROUPS).optional(),
        qty: z.number().int().min(1).max(3),
      }),
    )
    .min(1)
    .max(12),
  marketingConsent: z.boolean().optional(),
  utm: z
    .object({
      utm_source: z.string().max(100).optional(),
      utm_medium: z.string().max(100).optional(),
      utm_campaign: z.string().max(100).optional(),
      utm_content: z.string().max(100).optional(),
      utm_term: z.string().max(100).optional(),
    })
    .optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`checkout:${clientIp(request)}`, 15, 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const country = parsed.data.countryCode.toUpperCase();
    if (!CHECKOUT_COUNTRIES.includes(country as (typeof CHECKOUT_COUNTRIES)[number])) {
      return NextResponse.json({ error: "validation" }, { status: 400 });
    }
    const sendOn = parseGiftSendOn(parsed.data.gift?.sendOn || undefined);
    if (sendOn === "invalid") return NextResponse.json({ error: "gift_date" }, { status: 400 });
    const partnerCode = await referralCode();
    const sessionId = await referralSessionId();
    const order = await createPendingOrder({
      lines: parsed.data.lines,
      email: parsed.data.email,
      buyerName: parsed.data.buyerName,
      countryCode: country,
      companyName: parsed.data.companyName,
      vatNumber: parsed.data.vatNumber,
      shopLocale: parsed.data.locale,
      referralSessionId: sessionId,
      partnerCode,
      gift: parsed.data.gift ? { ...parsed.data.gift, sendOn } : null,
    });
    if (paymentsMode() === "stripe") {
      const cookieHeader = request.headers.get("cookie");
      const url = await createStripeCheckout(order.orderNumber, parsed.data.locale, {
        marketingConsent: parsed.data.marketingConsent === true,
        utm: { ...utmFromCookieHeader(cookieHeader), ...parseUtmRecord(parsed.data.utm) },
      });
      return NextResponse.json({ ...order, url });
    }
    return NextResponse.json(order);
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    if (error instanceof Error && error.message.includes("origin")) {
      return NextResponse.json({ error: "origin" }, { status: 403 });
    }
    console.error(error);
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
