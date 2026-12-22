import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { sendDueTeaserFollowups } from "@/lib/teaser-store";

/**
 * Sends Mail 2 to teaser signups older than 48 hours that have not unsubscribed.
 * Called by the Worker's daily cron (cloudflare/worker.ts) with AUTH_SECRET.
 */
export async function POST(request: Request) {
  const secret = process.env.AUTH_SECRET ?? "";
  const given = request.headers.get("x-teaser-followup") ?? "";
  const ok =
    secret.length >= 16 &&
    given.length === secret.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!ok) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const result = await sendDueTeaserFollowups();
  console.log("teaser_followup", result);
  return NextResponse.json(result);
}
