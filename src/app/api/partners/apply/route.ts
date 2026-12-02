import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { sendPartnerApplicationNotice } from "@/lib/mail";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { randomToken } from "@/lib/secrets";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  kind: z.enum(["hotel", "bnb", "tourism", "other"]),
  city: z.string().trim().min(2).max(80),
  countryCode: z.string().trim().regex(/^[A-Za-z]{2}$/),
  contactName: z.string().trim().min(2).max(120),
  email: z.string().email().max(200),
  note: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`apply:${clientIp(request)}`, 8, 60 * 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
    const code = `STAY-${randomToken(4).replace(/[^A-Za-z0-9]/g, "X").slice(0, 4).toUpperCase()}`;
    const partner = await prisma.partner.create({
      data: {
        code,
        name: parsed.data.name,
        kind: parsed.data.kind,
        city: parsed.data.city,
        countryCode: parsed.data.countryCode.toUpperCase(),
        contactName: parsed.data.contactName,
        email: parsed.data.email.toLowerCase(),
        status: "pending",
        commissionBps: 1500,
        isExample: false,
        note: parsed.data.note?.trim() || "",
      },
    });
    await sendPartnerApplicationNotice({
      venue: partner.name,
      email: partner.email,
      code: partner.code,
    });
    return NextResponse.json({ code: partner.code });
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
