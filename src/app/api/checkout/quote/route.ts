import { NextResponse } from "next/server";
import { z } from "zod";
import { AGE_GROUPS, GAME_LOCALES } from "@/lib/locales";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { OrderError, quoteLines } from "@/lib/orders";
import { CHECKOUT_COUNTRIES } from "@/lib/vat";

const schema = z.object({
  locale: z.enum(["nl", "en", "fr", "de", "es", "it"]),
  countryCode: z.string().regex(/^[A-Za-z]{2}$/),
  vatNumber: z.string().max(24).optional(),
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
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`quote:${clientIp(request)}`, 60, 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const country = parsed.data.countryCode.toUpperCase();
    if (!CHECKOUT_COUNTRIES.includes(country as (typeof CHECKOUT_COUNTRIES)[number])) {
      return NextResponse.json({ error: "validation" }, { status: 400 });
    }
    const priced = await quoteLines({
      lines: parsed.data.lines,
      countryCode: country,
      vatNumber: parsed.data.vatNumber,
    });
    return NextResponse.json({
      quote: {
        netCents: priced.totals.netCents,
        vatCents: priced.totals.vatCents,
        grossCents: priced.totals.grossCents,
        rateBps: priced.totals.rateBps,
        treatment: priced.treatment,
        vatFormatRecognised: priced.totals.vatFormatRecognised,
        vatNumber: priced.totals.vatNumber,
      },
    });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    if (error instanceof Error && error.message.includes("origin")) {
      return NextResponse.json({ error: "origin" }, { status: 403 });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
