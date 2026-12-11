import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { resetTokenMatches, resetTokenPartner } from "@/lib/partner-reset";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { hashPassword } from "@/lib/secrets";
import { setPartnerSession } from "@/lib/session";

const schema = z.object({
  token: z.string().min(10).max(1000),
  password: z.string().min(10).max(200),
});

/** Saves the new password from a reset link and logs the partner in. */
export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`preset:${clientIp(request)}`, 10, 15 * 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const token = resetTokenPartner(parsed.data.token);
    if (!token) return NextResponse.json({ error: "expired" }, { status: 410 });
    const partner = await prisma.partner.findUnique({ where: { id: token.id } });
    if (!partner || partner.status !== "active" || !resetTokenMatches(token, partner.passwordHash)) {
      return NextResponse.json({ error: "expired" }, { status: 410 });
    }
    const changed = await prisma.partner.updateMany({
      where: { id: partner.id, passwordHash: partner.passwordHash },
      data: { passwordHash: await hashPassword(parsed.data.password) },
    });
    if (changed.count === 0) return NextResponse.json({ error: "expired" }, { status: 410 });
    await setPartnerSession(partner.id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
