import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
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
    const partner = await prisma.partner.findUnique({ where: { id } });
    if (!partner) return NextResponse.json({ error: "not_found" }, { status: 404 });
    const password = `stay-${randomToken(9)}`;
    await prisma.partner.update({
      where: { id },
      data: { status: "active", passwordHash: await hashPassword(password) },
    });
    return NextResponse.json({ password, code: partner.code });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
