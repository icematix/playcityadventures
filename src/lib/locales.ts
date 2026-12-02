export const LOCALES = ["nl", "en", "fr", "de"] as const;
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
    default:
      return "en-GB";
  }
}

export const FILE_ROLES = [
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
