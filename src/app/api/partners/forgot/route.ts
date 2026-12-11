import { NextResponse } from "next/server";
import { z } from "zod";
import { routing } from "@/i18n/routing";
import { prisma } from "@/lib/db";
import { sendPartnerReset } from "@/lib/mail";
import { resetToken } from "@/lib/partner-reset";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";

const schema = z.object({
  email: z.string().trim().email().max(200),
  locale: z.enum(routing.locales).catch("en"),
});

/** Mails a link to choose a new password. The answer is the same whether the address is known or not. */
export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`pforgot:${clientIp(request)}`, 5, 15 * 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const email = parsed.data.email.toLowerCase();
    if (!allow(`pforgot-mail:${email}`, 3, 60 * 60_000)) return NextResponse.json({ ok: true });
    const partner = await prisma.partner.findUnique({ where: { email } });
    if (partner && partner.status === "active" && partner.passwordHash) {
      await sendPartnerReset({
        to: partner.email,
        venue: partner.name,
        locale: parsed.data.locale,
        token: resetToken(partner),
      }).catch(() => false);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
