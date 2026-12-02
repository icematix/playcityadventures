import type { Locale } from "@/lib/locales";

export const KIT_PIECES = ["welcome-banner", "email-banner", "guest-text", "widget"] as const;

export type KitPiece = (typeof KIT_PIECES)[number];

export function isKitPiece(value: string | null): value is KitPiece {
  return (KIT_PIECES as readonly string[]).includes(value ?? "");
}

/** Digital channels only. Nothing here is a printed card or poster. */
export const PIECE_PLACEMENT: Record<KitPiece, "website" | "welcome-guide" | "confirmation" | "pre-arrival"> = {
  widget: "website",
  "welcome-banner": "welcome-guide",
  "email-banner": "confirmation",
  "guest-text": "pre-arrival",
};

type KitStrings = {
  piece: Record<KitPiece, string>;
  tagline: string;
  scan: string;
  bannerTitle: string;
  emailTitle: string;
  guestTitle: string;
  guestBody: string;
  example: string;
  noApp: string;
};

export const KIT: Record<Locale, KitStrings> = {
  nl: {
    piece: {
      "welcome-banner": "Online welkomstbanner",
      "email-banner": "E-mailbanner",
      "guest-text": "Tekst voor de mail vóór aankomst",
      widget: "Websitewidget",
    },
    tagline: "Elke stad heeft een geheim.",
    scan: "Open de link of scan de code.",
    bannerTitle: "Jullie verblijf heeft een stadsspel klaarliggen.",
    emailTitle: "Een stadsspel voor jullie aankomst.",
    guestTitle: "Een spel voor tijdens jullie verblijf",
    guestBody:
      "Jullie gastheer zet een City Adventure klaar: een wandeling die je zelf doet, met een verhaal, zonder gids en zonder ticket. Open de link of scan de code. Jullie kiezen de taal en betalen een keer voor de hele groep. Er wordt niets geprint of opgestuurd.",
    example: "Voorbeeld. Geen echt hotel.",
    noApp: "Geen app. Een prijs per groep. Alleen digitaal.",
  },
  en: {
    piece: {
      "welcome-banner": "Online welcome banner",
      "email-banner": "Email banner",
      "guest-text": "Pre-arrival email text",
      widget: "Website widget",
    },
    tagline: "Every city has a secret.",
    scan: "Open the link or scan the code.",
    bannerTitle: "Your stay has a city game waiting.",
    emailTitle: "A city game before you arrive.",
    guestTitle: "A game for your stay",
    guestBody:
      "Your host has a City Adventure ready: a walk you take yourselves, with a story, no guide and no ticket. Open the link or scan the code. You choose the language and pay once for the whole group. Nothing is printed or posted.",
    example: "Example. Not a real hotel.",
    noApp: "No app. One price per group. Digital only.",
  },
  fr: {
    piece: {
      "welcome-banner": "Bandeau d’accueil en ligne",
      "email-banner": "Bandeau e-mail",
      "guest-text": "Texte d’e-mail avant l’arrivée",
      widget: "Widget de site",
    },
    tagline: "Chaque ville a un secret.",
    scan: "Ouvrez le lien ou scannez le code.",
    bannerTitle: "Votre séjour a un jeu de ville qui vous attend.",
    emailTitle: "Un jeu de ville avant votre arrivée.",
    guestTitle: "Un jeu pour votre séjour",
    guestBody:
      "Votre hôte a préparé une City Adventure : une promenade que vous faites vous-mêmes, avec une histoire, sans guide et sans billet. Ouvrez le lien ou scannez le code. Vous choisissez la langue et vous payez une fois pour tout le groupe. Rien n’est imprimé ni envoyé.",
    example: "Exemple. Pas un vrai hôtel.",
    noApp: "Sans application. Un prix par groupe. Uniquement en ligne.",
  },
  de: {
    piece: {
      "welcome-banner": "Online-Willkommensbanner",
      "email-banner": "E-Mail-Banner",
      "guest-text": "Text für die Mail vor der Anreise",
      widget: "Website-Widget",
    },
    tagline: "Jede Stadt hat ein Geheimnis.",
    scan: "Öffnet den Link oder scannt den Code.",
    bannerTitle: "Euer Aufenthalt hat ein Stadtspiel bereit.",
    emailTitle: "Ein Stadtspiel vor eurer Anreise.",
    guestTitle: "Ein Spiel für euren Aufenthalt",
    guestBody:
      "Euer Gastgeber hat ein City Adventure bereit: ein Rundgang, den ihr selbst geht, mit einer Geschichte, ohne Führung und ohne Ticket. Öffnet den Link oder scannt den Code. Ihr wählt die Sprache und zahlt einmal für die ganze Gruppe. Es wird nichts gedruckt oder verschickt.",
    example: "Beispiel. Kein echtes Hotel.",
    noApp: "Keine App. Ein Preis pro Gruppe. Nur digital.",
  },
};
