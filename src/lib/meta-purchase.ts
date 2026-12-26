import { prisma } from "./db";
import { siteUrl } from "./company";
import { sendMetaPurchase } from "./meta-capi";

/** Server-side Purchase. Failures never interrupt checkout or webhooks. */
export async function reportMetaPurchase(input: {
  orderNumber: string;
  marketingConsent: boolean;
  locale?: string;
}): Promise<void> {
  try {
    if (!input.marketingConsent) return;
    const order = await prisma.order.findUnique({
      where: { number: input.orderNumber },
      include: { items: { include: { product: { select: { slug: true } } } } },
    });
    if (!order || order.status !== "paid") return;
    const locale = input.locale || order.locale || "en";
    await sendMetaPurchase({
      orderNumber: order.number,
      email: order.email,
      valueEur: order.grossCents / 100,
      contentIds: order.items.map((item) => item.product.slug),
      numItems: order.items.reduce((sum, item) => sum + item.quantity, 0),
      marketingConsent: true,
      eventSourceUrl: `${siteUrl()}/${locale}/orders/${encodeURIComponent(order.number)}`,
    });
  } catch (error) {
    console.error("meta_purchase_failed", error instanceof Error ? error.message : "error");
  }
}

export function marketingConsentFromMetadata(metadata: Record<string, string> | null | undefined): boolean {
  return metadata?.marketing_consent === "true";
}
