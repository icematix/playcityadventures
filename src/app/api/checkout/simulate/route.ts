import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { fulfillByNonce, OrderError } from "@/lib/orders";
import { reportMetaPurchase } from "@/lib/meta-purchase";

const schema = z.object({
  orderNumber: z.string().regex(/^CA-\d+$/),
  nonce: z.string().min(16).max(200),
  marketingConsent: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`simulate:${clientIp(request)}`, 20, 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const result = await fulfillByNonce(parsed.data.orderNumber, parsed.data.nonce);
    await reportMetaPurchase({
      orderNumber: parsed.data.orderNumber,
      marketingConsent: parsed.data.marketingConsent === true,
    });
    return NextResponse.json({ token: result.token, orderNumber: parsed.data.orderNumber });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
