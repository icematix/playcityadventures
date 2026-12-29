/** Languages and public addresses of the guides. Spanish and Italian exist for guides only: the shop has no pages in them. */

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

/** Languages that have guides but no shop. Their links to games go to the English shop. */
export const GUIDE_ONLY_LOCALES = ["es", "it"] as const;

export function isGuideLocale(value: string): value is GuideLocale {
  return (GUIDE_LOCALES as readonly string[]).includes(value);
}

export function shopLocale(locale: GuideLocale): "nl" | "en" | "fr" | "de" {
  return locale === "es" || locale === "it" ? "en" : locale;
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

/** True for /es/guias/…, /it/guide/… and their previews: paths the shop's language handling must leave alone. */
export function isGuideOnlyPath(pathname: string): boolean {
  const [, locale, section] = pathname.split("/");
  if (locale !== "es" && locale !== "it") return false;
  return section === GUIDE_SECTION[locale] || section === "guide-preview";
}
