import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { isValidBic, isValidIban, normalizeBic, normalizeIban } from "@/lib/iban";
import { approvePartner, movePartner, PartnerAdminError, resetPartnerLogin } from "@/lib/partner-admin";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("approve") }),
  z.object({ action: z.literal("reset") }),
  z.object({ action: z.enum(["suspend", "activate", "reject"]) }),
  z.object({ action: z.literal("note"), note: z.string().max(1000) }),
  z.object({
    action: z.literal("commission"),
    commissionBps: z.number().int().min(0).max(10000),
  }),
  z.object({
    action: z.literal("payout"),
    payoutName: z.string().max(120),
    iban: z.string().max(50),
    bic: z.string().max(20),
    vatNumber: z.string().max(30),
  }),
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
    if (body.action === "commission") {
      const partner = await prisma.partner.findUnique({ where: { id }, select: { id: true } });
      if (!partner) return NextResponse.json({ error: "not_found" }, { status: 404 });
      await prisma.partner.update({ where: { id }, data: { commissionBps: body.commissionBps } });
      return NextResponse.json({ ok: true, commissionBps: body.commissionBps });
    }
    if (body.action === "payout") {
      const iban = normalizeIban(body.iban);
      const bic = normalizeBic(body.bic);
      if (iban && !isValidIban(iban)) return NextResponse.json({ error: "iban" }, { status: 400 });
      if (bic && !isValidBic(bic)) return NextResponse.json({ error: "bic" }, { status: 400 });
      await prisma.partner.update({
        where: { id },
        data: { payoutName: body.payoutName.trim(), iban, bic, vatNumber: body.vatNumber.replace(/\s/g, "").toUpperCase() },
      });
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(await movePartner(id, body.action));
  } catch (error) {
    if (error instanceof PartnerAdminError) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
