import { prisma } from "./db";

/** 15% off the VAT-inclusive shelf price. */
export const DEFAULT_GUEST_DISCOUNT_BPS = 1500;

export function normaliseGuestCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

/** City, a name token, and the percent. Brugge + Black Swan at 15% is BRUGGE-BLACKSWAN15. */
export function suggestGuestCode(city: string, name: string, percent = 15): string {
  const fold = (value: string, max: number) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9]/g, "")
      .toUpperCase()
      .slice(0, max);
  const cityPart = fold(city, 12) || "STAY";
  const namePart = fold(name, 16) || "GUEST";
  const rate = Math.min(90, Math.max(1, Math.round(percent)));
  return `${cityPart}-${namePart}${rate}`;
}

/**
 * Take the discount off a VAT-inclusive amount once.
 * €19.95 at 15% is 1995 × 0.85 = 1695.75, which rounds to 1696 (€16.96).
 */
export function discountGross(grossCents: number, discountBps: number): number {
  if (discountBps <= 0) return grossCents;
  const bps = Math.min(10000, discountBps);
  return Math.round((grossCents * (10000 - bps)) / 10000);
}

export type GuestCodeRecord = {
  id: string;
  status: string;
  guestCode: string;
  guestCodeActive: boolean;
  guestDiscountBps: number;
};

export type ResolvedGuestCode =
  | { ok: true; empty: true }
  | { ok: true; empty: false; partnerId: string; code: string; discountBps: number }
  | { ok: false; error: "invalid_code" | "inactive_code" };

export function interpretGuestCode(raw: string | null | undefined, partner: GuestCodeRecord | null): ResolvedGuestCode {
  const code = normaliseGuestCode(raw ?? "");
  if (!code) return { ok: true, empty: true };
  if (!partner || partner.guestCode !== code) return { ok: false, error: "invalid_code" };
  if (!partner.guestCodeActive || partner.status !== "active") return { ok: false, error: "inactive_code" };
  return { ok: true, empty: false, partnerId: partner.id, code, discountBps: partner.guestDiscountBps };
}

export async function findGuestCode(raw: string | null | undefined): Promise<ResolvedGuestCode> {
  const code = normaliseGuestCode(raw ?? "");
  if (!code) return { ok: true, empty: true };
  const partner = await prisma.partner.findFirst({
    where: { guestCode: code },
    select: {
      id: true,
      status: true,
      guestCode: true,
      guestCodeActive: true,
      guestDiscountBps: true,
    },
  });
  return interpretGuestCode(code, partner);
}

export async function allocateGuestCode(city: string, name: string, percent = 15, ignorePartnerId?: string): Promise<string> {
  const base = suggestGuestCode(city, name, percent);
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const candidate = attempt === 0 ? base : `${base}-${attempt + 1}`;
    const existing = await prisma.partner.findFirst({
      where: { guestCode: candidate, ...(ignorePartnerId ? { NOT: { id: ignorePartnerId } } : {}) },
      select: { id: true },
    });
    if (!existing) return candidate;
  }
  return `${base}-${Date.now().toString(36).toUpperCase()}`;
}

export type CodeOrderSlice = {
  status: string;
  isTest: boolean;
  grossCents: number;
  netCents: number;
  discountCode: string;
  commissionCents: number;
};

export function summariseGuestCode(orders: CodeOrderSlice[], code: string) {
  const matched = orders.filter((order) => order.discountCode === code && order.status !== "cancelled");
  const paid = matched.filter((order) => order.status === "paid" && !order.isTest);
  return {
    uses: matched.length,
    orders: paid.length,
    grossCents: paid.reduce((sum, order) => sum + order.grossCents, 0),
    netCents: paid.reduce((sum, order) => sum + order.netCents, 0),
    commissionCents: paid.reduce((sum, order) => sum + order.commissionCents, 0),
  };
}
