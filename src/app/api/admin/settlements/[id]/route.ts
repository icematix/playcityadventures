import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

/**
 * Bookkeeping only: marks a confirmed settlement as paid (or undoes that) after the admin made the
 * bank transfer themselves. Nothing here moves money.
 */
const schema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("paid"),
    paidCents: z.number().int().min(1).max(10_000_000),
    paidOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    reference: z.string().max(140).default(""),
  }),
  z.object({ action: z.literal("unpaid") }),
]);

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const settlement = await prisma.settlement.findUnique({ where: { id }, include: { partner: { select: { iban: true } } } });
    if (!settlement) return NextResponse.json({ error: "not_found" }, { status: 404 });
    const body = parsed.data;
    if (body.action === "unpaid") {
      await prisma.settlement.update({ where: { id }, data: { paidAt: null, paidCents: null, paidReference: "", paidIban: "" } });
      return NextResponse.json({ ok: true });
    }
    const paidAt = new Date(`${body.paidOn}T12:00:00Z`);
    if (Number.isNaN(paidAt.getTime()) || paidAt.getTime() > Date.now() + 2 * 24 * 60 * 60 * 1000) {
      return NextResponse.json({ error: "date" }, { status: 400 });
    }
    await prisma.settlement.update({
      where: { id },
      data: { paidAt, paidCents: body.paidCents, paidReference: body.reference.trim(), paidIban: settlement.partner.iban },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
