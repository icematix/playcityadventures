import { NextResponse } from "next/server";
import { z } from "zod";
import { createTrackingPartner, PartnerAdminError } from "@/lib/partner-admin";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";
import { TRACKING_CHANNELS } from "@/lib/tracking";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  code: z.string().trim().max(40).optional(),
  channel: z.enum(TRACKING_CHANNELS).optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const partner = await createTrackingPartner(parsed.data);
    return NextResponse.json({
      id: partner.id,
      code: partner.code,
      name: partner.name,
      commissionBps: partner.commissionBps,
      kind: partner.kind,
    });
  } catch (error) {
    if (error instanceof PartnerAdminError) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
