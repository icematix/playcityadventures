import { cache } from "react";
import { prisma } from "@/lib/db";
import { seoEngineEnabled } from "./flag";
import { GUIDE_LABELS } from "./labels";
import { GUIDE_SECTION, isGuideLocale } from "./locales";

export type GuideNav = { href: string; label: string; menu: string };

/** One short word: the menu on a laptop has no room for "Guides de voyage". */
const MENU_LABEL = { nl: "Reisgidsen", en: "Guides", fr: "Guides", de: "Reiseführer", es: "Guías", it: "Guide" } as const;

/**
 * The link to the guides for the menu and the footer: only in a language that has a published guide.
 * It is on every page, so a problem here leaves the link out and never breaks the page.
 */
export const guideNav = cache(async (locale: string): Promise<GuideNav | null> => {
  if (!seoEngineEnabled() || !isGuideLocale(locale)) return null;
  try {
    const live = await prisma.seoTranslation.findFirst({ where: { locale, liveSlug: { not: null } }, select: { id: true } });
    return live ? { href: `/${GUIDE_SECTION[locale]}`, label: GUIDE_LABELS[locale].guides, menu: MENU_LABEL[locale] } : null;
  } catch (error) {
    console.error("guide_nav", error instanceof Error ? error.message : error);
    return null;
  }
});
