import { LOCALES } from "@/lib/locales";
import { countryCodeFromSlug, countrySlug } from "@/lib/places";

/**
 * Permanent destination for a legacy country slug such as /germany or /czechia.
 * Returns null when the path is already canonical or is not a country destination.
 */
export function legacyCountryRedirectPath(pathname: string): string | null {
  const parts = pathname.split("/").filter(Boolean);
  let index = 0;
  if (parts[0] && (LOCALES as readonly string[]).includes(parts[0])) index = 1;
  if (parts[index] !== "destinations" || !parts[index + 1]) return null;

  const slug = parts[index + 1].toLowerCase();
  const code = countryCodeFromSlug(slug);
  if (!code) return null;
  const canonical = countrySlug(code);
  if (canonical === slug) return null;

  parts[index + 1] = canonical;
  return `/${parts.join("/")}`;
}
