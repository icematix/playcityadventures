import { prisma } from "./db";

/** First moment of the current calendar month in UTC, the same month the statements use. */
export function monthStart(now = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
}

/**
 * Real sales a partner earned commission on this month: accruals on orders that are not
 * test orders and not fully refunded.
 */
export async function partnerSalesThisMonth(partnerId: string, now = new Date()): Promise<number> {
  const rows = await prisma.commission.findMany({
    where: { partnerId, entryType: "accrual", createdAt: { gte: monthStart(now) }, order: { isTest: false } },
    select: { order: { select: { refundedCents: true, grossCents: true } } },
  });
  return rows.filter((row) => row.order.refundedCents < row.order.grossCents).length;
}
