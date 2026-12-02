import { NextResponse } from "next/server";
import { z } from "zod";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";
import { confirmMonth } from "@/lib/settlements";

const schema = z.object({
  partnerId: z.string().min(1),
  year: z.number().int().min(2020).max(2100),
  month: z.number().int().min(1).max(12),
  belowThreshold: z.boolean().optional(),
  note: z.string().max(240).optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const result = await confirmMonth({
      partnerId: parsed.data.partnerId,
      year: parsed.data.year,
      month: parsed.data.month,
      belowThreshold: parsed.data.belowThreshold === true,
      note: parsed.data.note ?? "Manual settlement. No automatic payout.",
    });
    if ("error" in result && result.error) {
      return NextResponse.json(result, { status: 409 });
    }
    return NextResponse.json({ id: result.settlement?.id, amountCents: result.settlement?.amountCents });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
