export const LOCALES = ["nl", "en", "fr", "de", "es", "it"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Game / file languages — independent of website UI locales.
 * Portugal Portuguese (pt / PT-PT) is a game language without adding a PT website UI locale.
 */
export const GAME_LOCALES = ["nl", "en", "fr", "de", "es", "it", "pt"] as const;
export type GameLocale = (typeof GAME_LOCALES)[number];

export function isGameLocale(value: string): value is GameLocale {
  return (GAME_LOCALES as readonly string[]).includes(value);
}

export type GameLanguageMeta = {
  code: GameLocale;
  bcp47: string;
  nativeName: string;
  flag: string;
  label: string;
};

export const GAME_LANGUAGE_META: Record<GameLocale, GameLanguageMeta> = {
  nl: { code: "nl", bcp47: "NL-BE", nativeName: "Nederlands", flag: "🇧🇪", label: "Nederlands (NL-BE)" },
  en: { code: "en", bcp47: "EN-GB", nativeName: "English", flag: "🇬🇧", label: "English (EN-GB)" },
  fr: { code: "fr", bcp47: "FR-FR", nativeName: "Français", flag: "🇫🇷", label: "Français (FR-FR)" },
  de: { code: "de", bcp47: "DE-DE", nativeName: "Deutsch", flag: "🇩🇪", label: "Deutsch (DE-DE)" },
  es: { code: "es", bcp47: "ES-ES", nativeName: "Español", flag: "🇪🇸", label: "Español (ES-ES)" },
  it: { code: "it", bcp47: "IT-IT", nativeName: "Italiano", flag: "🇮🇹", label: "Italiano (IT-IT)" },
  pt: {
    code: "pt",
    bcp47: "PT-PT",
    nativeName: "Português (Portugal)",
    flag: "🇵🇹",
    label: "Português (Portugal) (PT-PT)",
  },
};

export function gameLocaleLabel(code: string): string {
  return isGameLocale(code) ? GAME_LANGUAGE_META[code].label : code.toUpperCase();
}

export const AGE_GROUPS = ["6-8", "9-12"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];

export function isAgeGroup(value: string | null | undefined): value is AgeGroup {
  return typeof value === "string" && (AGE_GROUPS as readonly string[]).includes(value);
}

const AGE_SELECTABLE_SLUGS = new Set<string>(["lisbon-kids", "lisbon-bundle", "rome-kids", "rome-bundle"]);

export function productRequiresAgeGroup(slug: string): boolean {
  return AGE_SELECTABLE_SLUGS.has(slug);
}

/**
 * Filter a ProductFile role by the purchased ageGroup.
 * When ageGroup is null/undefined (all legacy & dual-age products like Bruges Kids),
 * every file for that product + game locale is entitled.
 */
export function fileMatchesAgeGroup(role: string, ageGroup: string | null | undefined): boolean {
  if (!ageGroup) return true;
  if (role.startsWith("kids-6-8-")) return ageGroup === "6-8";
  if (role.startsWith("kids-9-12-")) return ageGroup === "9-12";
  // Non-age-banded roles (e.g. adult-mobile, adult-a4-colour, adult-a4-inksaver in lisbon-bundle) always match
  return true;
}

export function ageGroupLabel(ageGroup: string | null | undefined, uiLocale: string): string | null {
  if (!isAgeGroup(ageGroup)) return null;
  if (ageGroup === "6-8") {
    switch (uiLocale) {
      case "nl": return "6–8 jaar";
      case "fr": return "6–8 ans";
      case "de": return "6–8 Jahre";
      case "es": return "6–8 años";
      case "it": return "6–8 anni";
      default: return "6–8 years";
    }
  }
  switch (uiLocale) {
    case "nl": return "9–12 jaar";
    case "fr": return "9–12 ans";
    case "de": return "9–12 Jahre";
    case "es": return "9–12 años";
    case "it": return "9–12 anni";
    default: return "9–12 years";
  }
}

export function localeTag(locale: string): string {
  switch (locale) {
    case "nl":
      return "nl-BE";
    case "fr":
      return "fr-BE";
    case "de":
      return "de-BE";
    case "es":
      return "es-ES";
    case "it":
      return "it-IT";
    case "pt":
      return "pt-PT";
    default:
      return "en-GB";
  }
}

export const FILE_ROLES = [
  "kids-6-8-mobile",
  "kids-6-8-a4-colour",
  "kids-6-8-a4-inksaver",
  "kids-9-12-mobile",
  "kids-9-12-a4-colour",
  "kids-9-12-a4-inksaver",
  "adult-mobile",
  "adult-a4-colour",
  "adult-a4-inksaver",
  "kids-a4",
  "kids-letter",
  "adult-a4",
  "adult-letter",
  "companions",
] as const;
export type FileRole = (typeof FILE_ROLES)[number];

export function rolesForKind(kind: string): FileRole[] {
  if (kind === "kids") return ["kids-a4", "kids-letter", "companions"];
  if (kind === "adult") return ["adult-a4", "adult-letter", "companions"];
  return ["kids-a4", "kids-letter", "adult-a4", "adult-letter", "companions"];
}
