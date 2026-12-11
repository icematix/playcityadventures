import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { dispatchDueGifts } from "@/lib/orders";

/**
 * Sends the gift mails whose send day has come. Called once a day by the Worker's
 * cron trigger (cloudflare/worker.ts), which passes the server secret in a header.
 */
export async function POST(request: Request) {
  const secret = process.env.AUTH_SECRET ?? "";
  const given = request.headers.get("x-gift-dispatch") ?? "";
  const ok =
    secret.length >= 16 &&
    given.length === secret.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!ok) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const result = await dispatchDueGifts();
  console.log("gift_dispatch", result);
  return NextResponse.json(result);
}
