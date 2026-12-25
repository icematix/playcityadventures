export const COUNTRY_SLUG: Record<string, string> = {
  US: "united-states",
  FR: "france",
  BE: "belgium",
  GB: "united-kingdom",
  IT: "italy",
  NL: "netherlands",
  ES: "spain",
  CZ: "cz",
  DE: "de",
  PT: "pt",
};

/** Extra path names that should resolve to the same country as the live D1 slug. */
const COUNTRY_SLUG_ALIASES: Record<string, string> = {
  czechia: "CZ",
  "czech-republic": "CZ",
  germany: "DE",
  portugal: "PT",
};

export function countrySlug(code: string): string {
  return COUNTRY_SLUG[code.toUpperCase()] ?? code.toLowerCase();
}

export function countryCodeFromSlug(slug: string): string | null {
  const normalized = slug.toLowerCase();
  const found = Object.entries(COUNTRY_SLUG).find(([, value]) => value === normalized);
  if (found) return found[0];
  if (COUNTRY_SLUG_ALIASES[normalized]) return COUNTRY_SLUG_ALIASES[normalized];
  // Future D1 cities can use the ISO country code as the path slug.
  if (/^[a-z]{2}$/.test(normalized)) return normalized.toUpperCase();
  return null;
}

export function destinationPath(countryCode: string, citySlug: string): string {
  return `/destinations/${countrySlug(countryCode)}/${citySlug}`;
}

export const PLACEMENTS = ["website", "welcome-guide", "confirmation", "pre-arrival", "social", "messaging"] as const;

export type Placement = (typeof PLACEMENTS)[number];

export function isPlacement(value: string | undefined): value is Placement {
  return (PLACEMENTS as readonly string[]).includes(value ?? "");
}
