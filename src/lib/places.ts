export const COUNTRY_SLUG: Record<string, string> = {
  US: "united-states",
  FR: "france",
  BE: "belgium",
  GB: "united-kingdom",
  IT: "italy",
  NL: "netherlands",
  ES: "spain",
  CZ: "czechia",
};

export function countrySlug(code: string): string {
  return COUNTRY_SLUG[code] ?? code.toLowerCase();
}

export function countryCodeFromSlug(slug: string): string | null {
  const found = Object.entries(COUNTRY_SLUG).find(([, value]) => value === slug);
  return found ? found[0] : null;
}

export function destinationPath(countryCode: string, citySlug: string): string {
  return `/destinations/${countrySlug(countryCode)}/${citySlug}`;
}

export const PLACEMENTS = ["website", "welcome-guide", "confirmation", "pre-arrival", "social", "messaging"] as const;

export type Placement = (typeof PLACEMENTS)[number];

export function isPlacement(value: string | undefined): value is Placement {
  return (PLACEMENTS as readonly string[]).includes(value ?? "");
}
