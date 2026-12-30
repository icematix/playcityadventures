export const LOCALES = ["nl", "en", "fr", "de", "es", "it"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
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
