/** Languages and public addresses of the guides: the same languages as the shop. */

export const GUIDE_LOCALES = ["nl", "en", "fr", "de", "es", "it"] as const;
export type GuideLocale = (typeof GUIDE_LOCALES)[number];

/** First path part after the language, for example /nl/gidsen/brugge-met-kinderen. */
export const GUIDE_SECTION: Record<GuideLocale, string> = {
  nl: "gidsen",
  en: "guides",
  fr: "guides",
  de: "reisefuehrer",
  es: "guias",
  it: "guide",
};

export const GUIDE_LOCALE_TAG: Record<GuideLocale, string> = {
  nl: "nl-BE",
  en: "en-GB",
  fr: "fr-BE",
  de: "de-DE",
  es: "es-ES",
  it: "it-IT",
};

export const GUIDE_LOCALE_NAME: Record<GuideLocale, string> = {
  nl: "Nederlands",
  en: "English",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
};

export function isGuideLocale(value: string): value is GuideLocale {
  return (GUIDE_LOCALES as readonly string[]).includes(value);
}

export function guideIndexPath(locale: GuideLocale): string {
  return `/${locale}/${GUIDE_SECTION[locale]}`;
}

export function guidePath(locale: GuideLocale, slug: string): string {
  return `${guideIndexPath(locale)}/${slug}`;
}

/** Path of the login-only preview of one translation. */
export function guidePreviewPath(locale: GuideLocale, id: string): string {
  return `/${locale}/guide-preview/${id}`;
}
