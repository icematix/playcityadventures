import { NextResponse } from "next/server";
import { approvePartner, PartnerAdminError } from "@/lib/partner-admin";
import { assertSameOrigin } from "@/lib/rate-limit";
import { isAdmin } from "@/lib/session";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    assertSameOrigin(request);
    if (!(await isAdmin())) return NextResponse.json({ error: "forbidden" }, { status: 403 });
    const { id } = await context.params;
    return NextResponse.json(await approvePartner(id));
  } catch (error) {
    if (error instanceof PartnerAdminError) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
