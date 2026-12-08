import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

const schema = z.object({
  enabled: z.boolean(),
  percent: z.number().int().min(0).max(100),
});

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    const partner = await prisma.partner.findUnique({ where: { id }, select: { id: true } });
    if (!partner) return NextResponse.json({ error: "not_found" }, { status: 404 });
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const enabled = parsed.data.enabled && parsed.data.percent > 0;
    await prisma.partner.update({
      where: { id },
      data: { commissionEnabled: enabled, commissionBps: parsed.data.percent * 100 },
    });
    return NextResponse.json({ ok: true, enabled });
  } catch (error) {
    if (error instanceof Error && error.message.includes("origin")) {
      return NextResponse.json({ error: "origin" }, { status: 403 });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
