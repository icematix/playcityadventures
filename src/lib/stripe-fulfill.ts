import Stripe from "stripe";
import { prisma } from "./db";
import { fulfillOrder, OrderError } from "./orders";

function client() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new OrderError("stripe_not_configured", 503);
  return new Stripe(key);
}

export async function createStripeCheckout(orderNumber: string, locale: string) {
  const order = await prisma.order.findUnique({ where: { number: orderNumber } });
  if (!order) throw new OrderError("missing_order", 404);
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:4317").replace(/\/$/, "");
  const stripe = client();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: order.email,
    client_reference_id: order.number,
    metadata: {
      orderNumber: order.number,
      discountCode: order.discountCode,
      discountBps: String(order.discountBps),
    },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: order.grossCents,
          product_data: {
            name: `City Adventures ${order.number}`,
            description: order.discountCode
              ? `Digital city games. Guest code ${order.discountCode} is included in this amount.`
              : "Digital city games. VAT is included in the amount.",
          },
        },
      },
    ],
    success_url: `${site}/${locale}/orders/${order.number}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site}/${locale}/checkout?cancelled=1`,
  });
  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: session.id },
  });
  if (!session.url) throw new OrderError("stripe_not_configured", 503);
  return session.url;
}

export async function fulfillStripeSession(sessionId: string, expectedNumber?: string) {
  const stripe = client();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const orderNumber = session.client_reference_id || session.metadata?.orderNumber;
  if (!orderNumber) throw new OrderError("missing_order", 404);
  if (expectedNumber && expectedNumber !== orderNumber) throw new OrderError("missing_order", 404);
  const order = await prisma.order.findUnique({ where: { number: orderNumber } });
  if (!order) throw new OrderError("missing_order", 404);
  if (session.payment_status !== "paid") throw new OrderError("not_paid", 409);
  if (session.amount_total !== order.grossCents || session.currency !== "eur") {
    throw new OrderError("amount_mismatch", 409);
  }
  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: session.id },
  });
  return fulfillOrder(order.id);
}
