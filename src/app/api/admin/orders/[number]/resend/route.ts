import { NextResponse } from "next/server";
import { assertSameOrigin } from "@/lib/rate-limit";
import { OrderError, resendOrderMail } from "@/lib/orders";
import { isAdmin } from "@/lib/session";

export async function POST(request: Request, context: { params: Promise<{ number: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { number } = await context.params;
    const result = await resendOrderMail(number);
    if (!result.sent) return NextResponse.json({ error: result.reason ?? "mail_failed" }, { status: 502 });
    return NextResponse.json({ sent: true });
  } catch (error) {
    if (error instanceof OrderError) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
