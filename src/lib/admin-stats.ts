import { prisma } from "@/lib/db";

/** First day (UTC) of the month `offset` months before the month of `now`. */
export function monthStartUtc(offset = 0, now = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
}

export function monthKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export type SaleRow = {
  id: string;
  number: string;
  grossCents: number;
  netCents: number;
  refundedCents: number;
  countryCode: string;
  locale: string;
  partnerId: string | null;
  createdAt: Date;
  paidAt: Date | null;
  items: { productId: string; name: string; quantity: number; grossCents: number; locale: string }[];
};

/** Paid live orders (test orders excluded) since `since`. */
export async function liveSales(since?: Date): Promise<SaleRow[]> {
  return prisma.order.findMany({
    where: { status: "paid", isTest: false, ...(since ? { createdAt: { gte: since } } : {}) },
    select: {
      id: true,
      number: true,
      grossCents: true,
      netCents: true,
      refundedCents: true,
      countryCode: true,
      locale: true,
      partnerId: true,
      createdAt: true,
      paidAt: true,
      items: { select: { productId: true, name: true, quantity: true, grossCents: true, locale: true } },
    },
    orderBy: { createdAt: "asc" },
  });
}

/** Gross revenue after refunds. */
export function kept(rows: { grossCents: number; refundedCents: number }[]): number {
  return rows.reduce((sum, row) => sum + row.grossCents - row.refundedCents, 0);
}

export function byMonth(rows: SaleRow[], months: number, now = new Date()) {
  const buckets = Array.from({ length: months }, (_, index) => {
    const start = monthStartUtc(months - 1 - index, now);
    return { key: monthKey(start), start, cents: 0, orders: 0 };
  });
  const index = new Map(buckets.map((bucket, i) => [bucket.key, i]));
  for (const row of rows) {
    const i = index.get(monthKey(row.createdAt));
    if (i === undefined) continue;
    buckets[i].cents += row.grossCents - row.refundedCents;
    buckets[i].orders += 1;
  }
  return buckets;
}

export function groupSum<T>(rows: T[], key: (row: T) => string, value: (row: T) => number) {
  const map = new Map<string, { key: string; count: number; cents: number }>();
  for (const row of rows) {
    const k = key(row);
    const entry = map.get(k) ?? { key: k, count: 0, cents: 0 };
    entry.count += 1;
    entry.cents += value(row);
    map.set(k, entry);
  }
  return [...map.values()].sort((a, b) => b.cents - a.cents || b.count - a.count);
}
