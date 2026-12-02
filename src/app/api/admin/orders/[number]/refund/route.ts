import { NextResponse } from "next/server";
import { z } from "zod";
import { assertSameOrigin } from "@/lib/rate-limit";
import { refundOrder, OrderError } from "@/lib/orders";
import { isAdmin } from "@/lib/session";

const schema = z.object({
  amountCents: z.number().int().positive(),
  reason: z.string().max(240).optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ number: string }> },
) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { number } = await context.params;
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const result = await refundOrder(number, parsed.data.amountCents, parsed.data.reason ?? "admin");
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
