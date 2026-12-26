import Stripe from "stripe";
import { prisma } from "./db";
import { fulfillOrder, OrderError } from "./orders";
import { checkoutAttributionMetadata, type UtmParams } from "./utm";
import { marketingConsentFromMetadata, reportMetaPurchase } from "./meta-purchase";

export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new OrderError("stripe_not_configured", 503);
  // fetch works on the Worker and in Node; the default Node client does not run on workerd.
  return new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });
}

const CHECKOUT_LOCALES = { nl: "nl", en: "en", fr: "fr", de: "de" } as const;

export async function createStripeCheckout(
  orderNumber: string,
  locale: string,
  attribution?: { marketingConsent?: boolean; utm?: UtmParams },
) {
  const order = await prisma.order.findUnique({
    where: { number: orderNumber },
    include: { items: true },
  });
  if (!order) throw new OrderError("missing_order", 404);
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:4317").replace(/\/$/, "");
  const stripe = stripeClient();
  const description = order.items
    .map((item) => `${item.name} (${item.locale.toUpperCase()})${item.quantity > 1 ? ` × ${item.quantity}` : ""}`)
    .join(", ")
    .slice(0, 480);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: order.email,
    client_reference_id: order.number,
    locale: CHECKOUT_LOCALES[locale as keyof typeof CHECKOUT_LOCALES] ?? "auto",
    metadata: checkoutAttributionMetadata({
      orderNumber: order.number,
      marketingConsent: attribution?.marketingConsent === true,
      utm: attribution?.utm,
    }),
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: order.grossCents,
          product_data: {
            name: `City Adventures ${order.number}`,
            description: description || "Digital city games. VAT is included in the amount.",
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
  const stripe = stripeClient();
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
  const fulfilled = await fulfillOrder(order.id);
  await reportMetaPurchase({
    orderNumber,
    marketingConsent: marketingConsentFromMetadata(session.metadata),
    locale: order.locale,
  });
  return fulfilled;
}
