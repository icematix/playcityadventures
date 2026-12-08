import { splitBelgianGross } from "./vat";

/** No commission until an admin sets a rate and turns it on for that partner. */
export const DEFAULT_COMMISSION_BPS = 0;

export function commissionOnNet(netCents: number, commissionBps: number): number {
  if (commissionBps <= 0 || netCents <= 0) return 0;
  return Math.round((netCents * commissionBps) / 10000);
}

/** A rate creates a payable accrual only when it is switched on and above zero. */
export function partnerCommissionCents(netCents: number, commissionBps: number, enabled: boolean): number {
  if (!enabled) return 0;
  return commissionOnNet(netCents, commissionBps);
}

export function settlementAllowed(enabled: boolean, commissionBps: number, draftAmountCents: number): boolean {
  return enabled && commissionBps > 0 && draftAmountCents > 0;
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

/** A configured rate, not the default. The default rate is 0. */
export function acceptanceExample(commissionBps = 3000) {
  const grossCents = 1995;
  const { netCents, vatCents } = splitBelgianGross(grossCents);
  const commissionCents = commissionOnNet(netCents, commissionBps);
  return {
    grossCents,
    vatCents,
    netCents,
    commissionCents,
    contributionCents: netCents - commissionCents,
  };
}
