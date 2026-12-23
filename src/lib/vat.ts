/**
 * EU standard VAT rates in basis points, for digital services sold B2C.
 * Confirm the rate for each country before taking live payments. Finland is
 * 25.5% (2550). Rates below reflect the commonly applied standard rates as
 * of late 2025 and can change.
 */
export const EU_STANDARD_VAT_BPS: Record<string, number> = {
  AT: 2000,
  BE: 2100,
  BG: 2000,
  HR: 2500,
  CY: 1900,
  CZ: 2100,
  DK: 2500,
  EE: 2400,
  FI: 2550,
  FR: 2000,
  DE: 1900,
  GR: 2400,
  HU: 2700,
  IE: 2300,
  IT: 2200,
  LV: 2100,
  LT: 2100,
  LU: 1700,
  MT: 1800,
  NL: 2100,
  PL: 2300,
  PT: 2300,
  RO: 2100,
  SK: 2300,
  SI: 2200,
  ES: 2100,
  SE: 2500,
};

export const CHECKOUT_COUNTRIES = [
  ...Object.keys(EU_STANDARD_VAT_BPS),
  "GB",
  "CH",
  "NO",
  "IS",
  "LI",
  "US",
  "CA",
  "AU",
  "NZ",
  "JP",
  "KR",
  "SG",
  "AE",
  "BR",
  "MX",
  "ZA",
  "TR",
  "MA",
] as const;

/** Partner applications can come from checkout countries plus Hong Kong and China. */
export const PARTNER_COUNTRIES = [...CHECKOUT_COUNTRIES, "HK", "CN"] as const;

export type VatTreatment = "standard" | "reverse_charge" | "non_eu";

export type PricedAmount = {
  netCents: number;
  vatCents: number;
  grossCents: number;
  rateBps: number;
  treatment: VatTreatment;
  vatNumber: string;
  vatFormatRecognised: boolean;
};

const BE_RATE = 2100;

/**
 * Intra-EU B2B reverse charge. Off until a live VIES check is connected: a VAT
 * number whose format looks right is not proof of a valid business, so every
 * buyer pays VAT. The number still goes on the invoice.
 */
export const REVERSE_CHARGE_ENABLED = false;

/** Split an advertised Belgian VAT-inclusive price so the gross stays exact. */
export function splitBelgianGross(grossCents: number): {
  netCents: number;
  vatCents: number;
} {
  const netCents = Math.round((grossCents * 10000) / (10000 + BE_RATE));
  return { netCents, vatCents: grossCents - netCents };
}

export function normaliseVatNumber(countryCode: string, raw: string): string {
  const compact = raw.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  if (!compact) return "";
  if (compact.startsWith(countryCode)) return compact;
  return `${countryCode}${compact}`;
}

/** Format check only. This build does not call VIES. */
export function vatFormatRecognised(countryCode: string, raw: string): boolean {
  const value = normaliseVatNumber(countryCode, raw);
  if (!value.startsWith(countryCode)) return false;
  const body = value.slice(countryCode.length);
  return /^[A-Z0-9]{8,12}$/.test(body) && /\d/.test(body);
}

export function priceFromBelgianGross(
  grossBeCents: number,
  countryCode: string,
  vatNumberRaw = "",
): PricedAmount {
  const country = countryCode.toUpperCase();
  const { netCents } = splitBelgianGross(grossBeCents);
  const rate = EU_STANDARD_VAT_BPS[country];
  const vatNumber = vatNumberRaw.trim()
    ? normaliseVatNumber(country, vatNumberRaw)
    : "";
  const formatOk = vatNumber ? vatFormatRecognised(country, vatNumber) : false;

  if (rate === undefined) {
    return {
      netCents,
      vatCents: 0,
      grossCents: netCents,
      rateBps: 0,
      treatment: "non_eu",
      vatNumber,
      vatFormatRecognised: formatOk,
    };
  }

  // Intra-EU B2B reverse charge. A Belgian sale stays subject to Belgian VAT.
  if (REVERSE_CHARGE_ENABLED && country !== "BE" && formatOk) {
    return {
      netCents,
      vatCents: 0,
      grossCents: netCents,
      rateBps: 0,
      treatment: "reverse_charge",
      vatNumber,
      vatFormatRecognised: true,
    };
  }

  if (country === "BE") {
    const split = splitBelgianGross(grossBeCents);
    return {
      netCents: split.netCents,
      vatCents: split.vatCents,
      grossCents: grossBeCents,
      rateBps: BE_RATE,
      treatment: "standard",
      vatNumber,
      vatFormatRecognised: formatOk,
    };
  }

  const vatCents = Math.round((netCents * rate) / 10000);
  return {
    netCents,
    vatCents,
    grossCents: netCents + vatCents,
    rateBps: rate,
    treatment: "standard",
    vatNumber,
    vatFormatRecognised: formatOk,
  };
}

export function sumAmounts(parts: PricedAmount[]): {
  netCents: number;
  vatCents: number;
  grossCents: number;
} {
  return parts.reduce(
    (total, part) => ({
      netCents: total.netCents + part.netCents,
      vatCents: total.vatCents + part.vatCents,
      grossCents: total.grossCents + part.grossCents,
    }),
    { netCents: 0, vatCents: 0, grossCents: 0 },
  );
}
