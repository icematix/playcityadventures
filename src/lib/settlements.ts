import { prisma } from "./db";
import {
  DEFAULT_HOLDING_DAYS,
  DEFAULT_MINIMUM_PAYOUT_CENTS,
  draftStatement,
  type StatementOrder,
} from "./settlement";
import { partnerEarnsCommission } from "./tracking";

export function holdingDays(): number {
  const value = Number(process.env.SETTLEMENT_HOLDING_DAYS);
  return Number.isFinite(value) && value >= 0 ? value : DEFAULT_HOLDING_DAYS;
}

export function minimumPayoutCents(): number {
  const value = Number(process.env.SETTLEMENT_MINIMUM_CENTS);
  return Number.isFinite(value) && value >= 0 ? value : DEFAULT_MINIMUM_PAYOUT_CENTS;
}

export async function statementOrders(partnerId: string): Promise<StatementOrder[]> {
  const rows = await prisma.commission.findMany({
    where: { partnerId },
    include: { order: true, settlementItem: true },
  });
  const byOrder = new Map<string, StatementOrder>();
  for (const row of rows) {
    const paidAt = row.order.paidAt ?? row.order.createdAt;
    const current = byOrder.get(row.orderId) ?? {
      orderId: row.orderId,
      paidAt,
      isTest: row.order.isTest,
      accrualId: null,
      accrualCents: 0,
      accrualSettled: false,
      reversalCents: 0,
      reversalIds: [],
      reversalsSettled: false,
    };
    if (row.entryType === "accrual") {
      current.accrualId = row.id;
      current.accrualCents = row.amountCents;
      current.accrualSettled = row.status === "paid" || Boolean(row.settlementItem);
    } else if (row.status !== "paid" && !row.settlementItem) {
      current.reversalCents += row.amountCents;
      current.reversalIds.push(row.id);
    }
    current.reversalsSettled = current.reversalIds.length === 0;
    byOrder.set(row.orderId, current);
  }
  return [...byOrder.values()];
}

export async function confirmMonth(input: {
  partnerId: string;
  year: number;
  month: number;
  belowThreshold: boolean;
  note: string;
}) {
  const partner = await prisma.partner.findUnique({ where: { id: input.partnerId }, select: { commissionBps: true } });
  if (!partnerEarnsCommission(partner)) {
    return { error: "nothing_to_settle" as const };
  }
  const existing = await prisma.settlement.findUnique({
    where: { partnerId_year_month: { partnerId: input.partnerId, year: input.year, month: input.month } },
  });
  if (existing) {
    return { error: "already_confirmed" as const };
  }
  const draft = draftStatement(
    await statementOrders(input.partnerId),
    input.year,
    input.month,
    new Date(),
    holdingDays(),
    minimumPayoutCents(),
  );
  if (draft.amountCents <= 0 || draft.commissionIds.length === 0) {
    return { error: "nothing_to_settle" as const };
  }
  if (!draft.meetsMinimum && !input.belowThreshold) {
    return { error: "below_minimum" as const, amountCents: draft.amountCents };
  }
  // Sequential writes: D1 has no interactive transactions. The unique
  // (partner, year, month) settlement row stops a second confirmation.
  const settlement = await (async () => {
    const created = await prisma.settlement
      .create({
        data: {
          partnerId: input.partnerId,
          year: input.year,
          month: input.month,
          amountCents: draft.amountCents,
          belowThreshold: !draft.meetsMinimum,
          note: input.note.slice(0, 240),
        },
      })
      .catch((error: unknown) => {
        // A confirmation that raced this one already holds the unique row.
        if ((error as { code?: string })?.code === "P2002") return null;
        throw error;
      });
    if (!created) return null;
    for (const commissionId of draft.commissionIds) {
      const row = await prisma.commission.findUnique({ where: { id: commissionId } });
      if (!row) continue;
      const signed = row.entryType === "reversal" ? -row.amountCents : row.amountCents;
      await prisma.settlementItem.create({
        data: { settlementId: created.id, commissionId, amountCents: signed },
      });
      await prisma.commission.update({
        where: { id: commissionId },
        data: { status: "paid" },
      });
    }
    return created;
  })();
  if (!settlement) return { error: "already_confirmed" as const };
  return { settlement };
}
