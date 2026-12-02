import { NextResponse } from "next/server";
import { clearPartnerSession } from "@/lib/session";

export async function POST() {
  await clearPartnerSession();
  return NextResponse.json({ ok: true });
}
