import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendPartnerWelcome } from "@/lib/mail";
import { assertSameOrigin } from "@/lib/rate-limit";
import { hashPassword, randomToken } from "@/lib/secrets";
import { isAdmin } from "@/lib/session";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    const partner = await prisma.partner.findUnique({ where: { id }, include: { properties: true } });
    if (!partner) return NextResponse.json({ error: "not_found" }, { status: 404 });
    if (partner.status !== "pending") return NextResponse.json({ error: "not_pending" }, { status: 409 });
    const password = `stay-${randomToken(9)}`;
    await prisma.partner.update({
      where: { id },
      data: { status: "active", passwordHash: await hashPassword(password) },
    });
    const mailed = await sendPartnerWelcome({
      to: partner.email,
      venue: partner.name,
      code: partner.code,
      password,
      slug: partner.properties[0]?.slug ?? "",
      countryCode: partner.countryCode,
    }).catch(() => false);
    return NextResponse.json({ password, code: partner.code, mailed });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
