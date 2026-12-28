import { splitBelgianGross } from "./vat";

/** 30% is the top hospitality rate, used in the acceptance example. */
export const DEFAULT_COMMISSION_BPS = 3000;

/**
 * Commission steps per partner and calendar month (UTC, like the monthly statements):
 * sales 1 to 9 earn 20%, from the 10th sale 25%, from the 25th sale 30%.
 * A sale earns the rate of its own rank in the month; earlier sales are not recalculated.
 */
export const COMMISSION_TIERS = [
  { fromSale: 1, bps: 2000 },
  { fromSale: 10, bps: 2500 },
  { fromSale: 25, bps: 3000 },
] as const;

/** The rate for the sale with this rank in the month (1 = first sale). */
export function tierBpsForSale(rank: number): number {
  let bps: number = COMMISSION_TIERS[0].bps;
  for (const tier of COMMISSION_TIERS) if (rank >= tier.fromSale) bps = tier.bps;
  return bps;
}

/** After `salesSoFar` sales this month: the next step and how many sales are left before it. */
export function nextTier(salesSoFar: number): { bps: number; salesLeft: number } | null {
  const tier = COMMISSION_TIERS.find((item) => item.fromSale > salesSoFar + 1);
  return tier ? { bps: tier.bps, salesLeft: tier.fromSale - 1 - salesSoFar } : null;
}

export function commissionOnNet(netCents: number, commissionBps: number): number {
  if (commissionBps <= 0) return 0;
  return Math.round((netCents * commissionBps) / 10000);
}

/** Accrual for one paid sale. Tracking partners (commissionBps <= 0) always earn 0. */
export function commissionCentsForSale(input: { partnerCommissionBps: number; netCents: number; salesBefore: number }): number {
  if (input.partnerCommissionBps <= 0) return 0;
  return commissionOnNet(input.netCents, tierBpsForSale(input.salesBefore + 1));
}

/**
 * A refund reverses a proportional share of the original accrual.
 * The original ledger row is left in place.
 */
export function reversalAmount(accrualCents: number, refundCents: number, orderGrossCents: number): number {
  if (accrualCents <= 0 || refundCents <= 0 || orderGrossCents <= 0) return 0;
  const share = Math.min(1, refundCents / orderGrossCents);
  return Math.round(accrualCents * share);
}

/** The acceptance example from the build spec: €19.95 at 21% Belgian VAT. */
export function acceptanceExample() {
  const grossCents = 1995;
  const { netCents, vatCents } = splitBelgianGross(grossCents);
  const commissionCents = commissionOnNet(netCents, DEFAULT_COMMISSION_BPS);
  return {
    grossCents,
    vatCents,
    netCents,
    commissionCents,
    contributionCents: netCents - commissionCents,
  };
}
