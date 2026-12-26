/** Bruges 3-stop mini-teaser: locales, public PDF URLs, landing paths and verified copy. */

export const TEASER_LANGS = ["nl", "en", "de"] as const;
export type TeaserLang = (typeof TEASER_LANGS)[number];

export const TEASER_CITY = "bruges";
export const TEASER_PUBLIC_ORIGIN = "https://playcityadventures.com";
export const TEASER_FOLLOWUP_MS = 48 * 60 * 60 * 1000;

export const TEASER_PATH: Record<TeaserLang, string> = {
  nl: "/gratis-proefspel",
  en: "/free-teaser",
  de: "/kostenlose-vorschau",
};

export const TEASER_PDF_FILE: Record<TeaserLang, string> = {
  nl: "City-Adventures-Bruges-3-Stop-Teaser-NL.pdf",
  en: "City-Adventures-Bruges-3-Stop-Teaser-EN.pdf",
  de: "City-Adventures-Bruges-3-Stop-Teaser-DE.pdf",
};

export const TEASER_DESTINATION: Record<TeaserLang, string> = {
  nl: `${TEASER_PUBLIC_ORIGIN}/nl/destinations/belgium/bruges`,
  en: `${TEASER_PUBLIC_ORIGIN}/en/destinations/belgium/bruges`,
  de: `${TEASER_PUBLIC_ORIGIN}/de/destinations/belgium/bruges`,
};

export function isTeaserLang(value: string): value is TeaserLang {
  return (TEASER_LANGS as readonly string[]).includes(value);
}

export function teaserPdfPath(lang: TeaserLang): string {
  return `/teasers/${TEASER_PDF_FILE[lang]}`;
}

/** Production PDF URL used in Mail 1 and as the canonical download address. */
export function teaserPdfUrl(lang: TeaserLang): string {
  return `${TEASER_PUBLIC_ORIGIN}${teaserPdfPath(lang)}`;
}

export function teaserLandingPath(lang: TeaserLang): string {
  return TEASER_PATH[lang];
}

/** Internal promo copy for pages that already exist. Facts match TEASER_LANDING. */
export type TeaserPromoCopy = {
  homeLink: string;
  cardTitle: string;
  cardText: string;
  cardCta: string;
};

export const TEASER_PROMO: Record<TeaserLang, TeaserPromoCopy> = {
  nl: {
    homeLink: "Probeer Brugge gratis in 3 raadsels",
    cardTitle: "Probeer Brugge eerst gratis",
    cardText:
      "Gratis mini-proefspel van 1 pagina met 3 klassieke stops langs de Grote Markt, de Burg en het Minnewater. Speel op papier of op je gsm, offline, zonder app.",
    cardCta: "Naar het gratis proefspel",
  },
  en: {
    homeLink: "Try Bruges for free in 3 clues",
    cardTitle: "Try Bruges for free first",
    cardText:
      "Free 1-page mini-teaser with 3 classic stops around Market Square, Burg Square, and Minnewater. Play on paper or your phone, offline, with no app.",
    cardCta: "Open the free teaser",
  },
  de: {
    homeLink: "Entdecke Brügge kostenlos in 3 Rätseln",
    cardTitle: "Brügge zuerst kostenlos ausprobieren",
    cardText:
      "Kostenlose 1-seitige Mini-Vorschau mit 3 klassischen Stationen rund um Markt, Burgplatz und Minnewater. Auf Papier oder am Handy, offline, ohne App.",
    cardCta: "Zur kostenlosen Vorschau",
  },
};

/** Homepage and city-page promo. French and unknown locales get nothing. */
export function teaserPromo(locale: string): (TeaserPromoCopy & { href: string; lang: TeaserLang }) | null {
  if (!isTeaserLang(locale)) return null;
  return { ...TEASER_PROMO[locale], href: teaserLandingPath(locale), lang: locale };
}

/** The free 3-stop teaser is Bruges-only, and only in nl, en and de. */
export function showBrugesTeaser(locale: string, citySlug: string): boolean {
  return citySlug === TEASER_CITY && isTeaserLang(locale);
}

export function teaserUnsubscribeUrl(token: string, origin = TEASER_PUBLIC_ORIGIN): string {
  return `${origin.replace(/\/$/, "")}/api/teaser/unsubscribe?token=${encodeURIComponent(token)}`;
}

export function teaserLanguageAlternates(origin = TEASER_PUBLIC_ORIGIN): Record<string, string> {
  const base = origin.replace(/\/$/, "");
  return {
    nl: `${base}/nl${TEASER_PATH.nl}`,
    en: `${base}/en${TEASER_PATH.en}`,
    de: `${base}/de${TEASER_PATH.de}`,
    "x-default": `${base}/en${TEASER_PATH.en}`,
  };
}

/** Language-switch target for the three teaser landings. French visitors go to the Bruges city page. */
export function teaserAlternatePath(pathname: string, targetLocale: string): string | null {
  const slug = pathname.replace(/^\//, "");
  const from = TEASER_LANGS.find((lang) => TEASER_PATH[lang] === `/${slug}`);
  if (!from) return null;
  if (isTeaserLang(targetLocale)) return TEASER_PATH[targetLocale];
  return "/destinations/belgium/bruges";
}

export function followupIsDue(createdAt: Date, now: Date = new Date()): boolean {
  return createdAt.getTime() <= now.getTime() - TEASER_FOLLOWUP_MS;
}

export type TeaserLandingCopy = {
  title: string;
  description: string;
  headline: string;
  intro: string;
  bullets: [string, string, string];
  emailLabel: string;
  cta: string;
  gdpr: string;
  sending: string;
  error: string;
  rateError: string;
  thanksTitle: string;
  thanksLead: string;
  download: string;
  unsubscribedTitle: string;
  unsubscribedLead: string;
  invalidToken: string;
};

export const TEASER_LANDING: Record<TeaserLang, TeaserLandingCopy> = {
  nl: {
    title: "Probeer Brugge gratis in 3 raadsels",
    description: "Gratis mini-proefspel van 1 pagina met 3 klassieke stops langs de Grote Markt, de Burg en het Minnewater.",
    headline: "Probeer Brugge gratis in 3 raadsels",
    intro:
      "Benieuwd hoe een stadsspel van City Adventures voelt? Download ons gratis mini-proefspel van 1 pagina met 3 klassieke stops langs de Grote Markt, de Burg en het Minnewater. Speel ter plaatse tijdens je wandeling of los de raadsels alvast gezellig thuis op.",
    bullets: [
      "3 korte raadsels op iconische plekken in Brugge (inclusief antwoorden)",
      "Geen app of account nodig — direct leesbaar op je gsm of als A4-print",
      "Leuk voor gezinnen met kinderen én nieuwsgierige volwassenen",
    ],
    emailLabel: "E-mailadres",
    cta: "Stuur mij het gratis proefspel",
    gdpr: "Door je e-mailadres in te vullen ontvang je direct het gratis proefspel en na 2 dagen één opvolgmail over onze Brugge-spellen. Uitschrijven kan met 1 klik.",
    sending: "Bezig…",
    error: "Controleer je e-mailadres en probeer het opnieuw.",
    rateError: "Te veel pogingen. Probeer het later opnieuw.",
    thanksTitle: "Je proefspel staat klaar",
    thanksLead: "Download het PDF hieronder. We sturen de link ook naar je e-mailadres.",
    download: "Download het proefspel (PDF)",
    unsubscribedTitle: "Je bent uitgeschreven",
    unsubscribedLead: "Je ontvangt geen opvolgmail meer over onze Brugge-spellen.",
    invalidToken: "Deze uitschrijflink is ongeldig of verlopen.",
  },
  en: {
    title: "Try Bruges for free in 3 clues",
    description: "Free 1-page mini-teaser with 3 classic stops around Market Square, Burg Square, and Minnewater.",
    headline: "Try Bruges for free in 3 clues",
    intro:
      "Curious what a City Adventures self-guided city game feels like? Download our free 1-page mini-teaser with 3 classic stops around Market Square, Burg Square, and Minnewater. Play on foot in Bruges or solve the clues together at home first.",
    bullets: [
      "3 bite-sized clues at iconic Bruges landmarks (answers included)",
      "No app or sign-up required — works on your phone or as an A4 print",
      "Fun for families with kids and curious adults alike",
    ],
    emailLabel: "Email address",
    cta: "Send me the free teaser",
    gdpr: "By entering your email, you'll receive the free teaser right away plus one follow-up email about our Bruges games after 2 days. Unsubscribe in 1 click.",
    sending: "Sending…",
    error: "Check your email address and try again.",
    rateError: "Too many attempts. Please try again later.",
    thanksTitle: "Your free teaser is ready",
    thanksLead: "Download the PDF below. We also send the link to your email address.",
    download: "Download your free teaser (PDF)",
    unsubscribedTitle: "You are unsubscribed",
    unsubscribedLead: "You will not receive the follow-up email about our Bruges games.",
    invalidToken: "This unsubscribe link is invalid or has expired.",
  },
  de: {
    title: "Entdecke Brügge kostenlos in 3 Rätseln",
    description: "Kostenlose 1-seitige Mini-Vorschau mit 3 klassischen Stationen rund um Markt, Burgplatz und Minnewater.",
    headline: "Entdecke Brügge kostenlos in 3 Rätseln",
    intro:
      "Neugierig, wie sich ein Stadtspiel von City Adventures anfühlt? Lade unsere kostenlose 1-seitige Mini-Vorschau mit 3 klassischen Stationen rund um Markt, Burgplatz und Minnewater herunter. Spiele direkt vor Ort in Brügge oder löse die Rätsel schon gemütlich zu Hause.",
    bullets: [
      "3 kurze Rätsel an berühmten Orten in Brügge (inklusive Lösungen)",
      "Keine App und kein Konto nötig — direkt auf dem Handy oder als A4-Ausdruck",
      "Ideal für Familien mit Kindern und neugierige Erwachsene",
    ],
    emailLabel: "E-Mail-Adresse",
    cta: "Kostenlose Vorschau zusenden",
    gdpr: "Mit deiner E-Mail-Adresse erhältst du sofort die kostenlose Vorschau sowie nach 2 Tagen eine einmalige E-Mail zu unseren Brügge-Spielen. Abmeldung jederzeit mit 1 Klick.",
    sending: "Wird gesendet…",
    error: "Prüfe deine E-Mail-Adresse und versuche es erneut.",
    rateError: "Zu viele Versuche. Bitte später erneut versuchen.",
    thanksTitle: "Deine Vorschau ist bereit",
    thanksLead: "Lade das PDF unten herunter. Wir schicken den Link auch an deine E-Mail-Adresse.",
    download: "Vorschau herunterladen (PDF)",
    unsubscribedTitle: "Du bist abgemeldet",
    unsubscribedLead: "Du erhältst keine weitere E-Mail zu unseren Brügge-Spielen.",
    invalidToken: "Dieser Abmeldelink ist ungültig oder abgelaufen.",
  },
};
