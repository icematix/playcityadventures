import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { issueLookupGrant, OrderError } from "@/lib/orders";

const schema = z.object({
  email: z.string().email().max(200),
  orderNumber: z.string().regex(/^CA-\d+$/),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`lookup:${clientIp(request)}`, 12, 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const result = await issueLookupGrant(parsed.data.orderNumber, parsed.data.email);
    return NextResponse.json({ orderNumber: result.order.number, token: result.token });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
