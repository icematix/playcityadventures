import { splitBelgianGross } from "./vat";

/** 30% is the default hospitality rate. Partners can override it. */
export const DEFAULT_COMMISSION_BPS = 3000;

export function commissionOnNet(netCents: number, commissionBps: number): number {
  return Math.round((netCents * commissionBps) / 10000);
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
