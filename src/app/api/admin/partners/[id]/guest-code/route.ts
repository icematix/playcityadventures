import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { allocateGuestCode, normaliseGuestCode } from "@/lib/guest-code";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

const schema = z.object({
  action: z.enum(["save", "deactivate", "regenerate"]),
  code: z.string().max(40).optional(),
  percent: z.number().int().min(1).max(90).optional(),
});

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    const partner = await prisma.partner.findUnique({ where: { id } });
    if (!partner) return NextResponse.json({ error: "not_found" }, { status: 404 });
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });

    if (parsed.data.action === "deactivate") {
      await prisma.partner.update({ where: { id }, data: { guestCodeActive: false } });
      return NextResponse.json({ ok: true });
    }
    if (parsed.data.action === "regenerate") {
      const percent = Math.round((partner.guestDiscountBps || 1500) / 100);
      const guestCode = await allocateGuestCode(partner.city, partner.name, percent, partner.id);
      await prisma.partner.update({ where: { id }, data: { guestCode, guestCodeActive: true } });
      return NextResponse.json({ ok: true, guestCode });
    }
    const guestCode = normaliseGuestCode(parsed.data.code ?? "");
    if (guestCode.length < 4) return NextResponse.json({ error: "validation" }, { status: 400 });
    const taken = await prisma.partner.findFirst({
      where: { guestCode, NOT: { id } },
      select: { id: true },
    });
    if (taken) return NextResponse.json({ error: "code_taken" }, { status: 409 });
    const percent = parsed.data.percent ?? Math.round(partner.guestDiscountBps / 100);
    await prisma.partner.update({
      where: { id },
      data: {
        guestCode,
        guestDiscountBps: percent * 100,
        guestCodeActive: true,
      },
    });
    return NextResponse.json({ ok: true, guestCode });
  } catch (error) {
    if (error instanceof Error && error.message.includes("origin")) {
      return NextResponse.json({ error: "origin" }, { status: 403 });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
