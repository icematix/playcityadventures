import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { setAdminSession } from "@/lib/session";

const schema = z.object({ password: z.string().min(1).max(200) });

function same(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`admin:${clientIp(request)}`, 8, 15 * 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected || expected.length < 12) {
      return NextResponse.json({ error: "not_configured" }, { status: 503 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success || !same(parsed.data.password, expected)) {
      return NextResponse.json({ error: "bad_login" }, { status: 401 });
    }
    await setAdminSession();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
