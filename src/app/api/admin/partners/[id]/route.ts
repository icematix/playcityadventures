import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { approvePartner, movePartner, PartnerAdminError, resetPartnerLogin } from "@/lib/partner-admin";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("approve") }),
  z.object({ action: z.literal("reset") }),
  z.object({ action: z.enum(["suspend", "activate", "reject"]) }),
  z.object({ action: z.literal("note"), note: z.string().max(1000) }),
]);

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const body = parsed.data;
    if (body.action === "approve") return NextResponse.json(await approvePartner(id));
    if (body.action === "reset") return NextResponse.json(await resetPartnerLogin(id));
    if (body.action === "note") {
      await prisma.partner.update({ where: { id }, data: { note: body.note.trim() } });
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(await movePartner(id, body.action));
  } catch (error) {
    if (error instanceof PartnerAdminError) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
