/** Manual settlement only. Nothing here calls a bank or Stripe. */

export const DEFAULT_HOLDING_DAYS = 14;
export const DEFAULT_MINIMUM_PAYOUT_CENTS = 2500;

export type StatementOrder = {
  orderId: string;
  paidAt: Date;
  isTest: boolean;
  accrualId: string | null;
  accrualCents: number;
  accrualSettled: boolean;
  reversalCents: number;
  reversalIds: string[];
  reversalsSettled: boolean;
};

export function monthOf(date: Date): { year: number; month: number } {
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
}

export function inMonth(date: Date, year: number, month: number): boolean {
  return date.getUTCFullYear() === year && date.getUTCMonth() + 1 === month;
}

export function holdingElapsed(paidAt: Date, now: Date, holdingDays: number): boolean {
  return now.getTime() >= paidAt.getTime() + holdingDays * 24 * 60 * 60 * 1000;
}

export type StatementDraft = {
  amountCents: number;
  commissionIds: string[];
  heldCount: number;
  meetsMinimum: boolean;
};

/**
 * A month's statement includes live orders paid in that month.
 * Test orders are ignored. An accrual waits out the holding period.
 * A reversal in that month reduces the same statement, and is held back
 * while its accrual is still held. Already settled rows are skipped.
 */
export function draftStatement(
  orders: StatementOrder[],
  year: number,
  month: number,
  now: Date,
  holdingDays = DEFAULT_HOLDING_DAYS,
  minimumCents = DEFAULT_MINIMUM_PAYOUT_CENTS,
): StatementDraft {
  let amountCents = 0;
  const commissionIds: string[] = [];
  let heldCount = 0;

  for (const order of orders) {
    if (order.isTest || !inMonth(order.paidAt, year, month)) continue;
    const ready = holdingElapsed(order.paidAt, now, holdingDays);
    if (!ready) {
      heldCount += 1;
      continue;
    }
    if (order.accrualId && !order.accrualSettled) {
      amountCents += order.accrualCents;
      commissionIds.push(order.accrualId);
    }
    if (!order.reversalsSettled && order.reversalCents > 0) {
      amountCents -= order.reversalCents;
      commissionIds.push(...order.reversalIds);
    }
  }

  return {
    amountCents,
    commissionIds,
    heldCount,
    meetsMinimum: amountCents >= minimumCents,
  };
}
