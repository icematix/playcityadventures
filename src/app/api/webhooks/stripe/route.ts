import { NextResponse } from "next/server";
import Stripe from "stripe";
import { fulfillStripeSession, stripeClient } from "@/lib/stripe-fulfill";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) return NextResponse.json({ error: "stripe_not_configured" }, { status: 503 });
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "validation" }, { status: 400 });
  const stripe = stripeClient();
  const raw = await request.text();
  let event: Stripe.Event;
  try {
    // The async check uses Web Crypto, which is what the Worker has.
    event = await stripe.webhooks.constructEventAsync(raw, signature, secret);
  } catch {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === "paid" && session.id) {
      await fulfillStripeSession(session.id);
    }
  }
  return NextResponse.json({ received: true });
}
