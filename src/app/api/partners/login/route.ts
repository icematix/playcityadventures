import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { verifyPassword } from "@/lib/secrets";
import { setPartnerSession } from "@/lib/session";

const schema = z.object({
  // Copied from the welcome mail, a password often carries a space or line break.
  email: z.string().trim().email(),
  password: z.string().trim().min(8).max(200),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`plogin:${clientIp(request)}`, 8, 15 * 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const partner = await prisma.partner.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });
    if (!partner || partner.status !== "active" || !partner.passwordHash) {
      return NextResponse.json({ error: "bad_login" }, { status: 401 });
    }
    if (!(await verifyPassword(parsed.data.password, partner.passwordHash))) {
      return NextResponse.json({ error: "bad_login" }, { status: 401 });
    }
    await setPartnerSession(partner.id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
