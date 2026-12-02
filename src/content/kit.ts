import type { Locale } from "@/lib/locales";

export const KIT_PIECES = [
  "a6-room",
  "a5-reception",
  "a4-poster",
  "table-card",
  "window-sticker",
  "welcome-banner",
  "email-banner",
  "guest-text",
  "staff-sheet",
] as const;

export type KitPiece = (typeof KIT_PIECES)[number];

export function isKitPiece(value: string | null): value is KitPiece {
  return (KIT_PIECES as readonly string[]).includes(value ?? "");
}

/** Which QR placement a printed piece should track. */
export const PIECE_PLACEMENT: Record<KitPiece, string> = {
  "a6-room": "room",
  "a5-reception": "reception",
  "a4-poster": "lobby",
  "table-card": "breakfast",
  "window-sticker": "lobby",
  "welcome-banner": "welcome-guide",
  "email-banner": "confirmation",
  "guest-text": "pre-arrival",
  "staff-sheet": "booklet",
};

type KitStrings = {
  piece: Record<KitPiece, string>;
  tagline: string;
  scan: string;
  roomTitle: string;
  roomBody: string;
  receptionTitle: string;
  posterTitle: string;
  posterBody: string;
  tableTitle: string;
  sticker: string;
  bannerTitle: string;
  guestTitle: string;
  guestBody: string;
  staffTitle: string;
  staff: string[];
  example: string;
  noApp: string;
};

export const KIT: Record<Locale, KitStrings> = {
  nl: {
    piece: {
      "a6-room": "Kamerkaart A6",
      "a5-reception": "Receptieposter A5",
      "a4-poster": "Poster A4",
      "table-card": "Tafelkaart",
      "window-sticker": "Raamsticker",
      "welcome-banner": "Banner welkomstgids",
      "email-banner": "E-mailbanner",
      "guest-text": "Tekst voor gasten",
      "staff-sheet": "Instructies receptie",
    },
    tagline: "Elke stad heeft een geheim.",
    scan: "Scan en begin.",
    roomTitle: "Een avontuur voor jullie verblijf",
    roomBody: "Een zelfgeleide wandeling voor kinderen, gezinnen of volwassenen. Een prijs per groep. Geen app.",
    receptionTitle: "Ontdek de stad vanuit dit huis",
    posterTitle: "Bezoek de stad niet alleen.",
    posterBody: "Ontdek haar geheimen, op jullie eigen tempo.",
    tableTitle: "Klaar voor een stadsspel?",
    sticker: "Scan. Wandel. Ontdek.",
    bannerTitle: "Jullie verblijf heeft een stadsspel klaarliggen.",
    guestTitle: "Een spel voor tijdens jullie verblijf",
    guestBody:
      "Jullie gastheer zet een City Adventure klaar: een wandeling die je zelf doet, met een verhaal, zonder gids en zonder ticket. Scan de code of open de link. Jullie kiezen de taal en betalen een keer voor de hele groep.",
    staffTitle: "Voor de receptie",
    staff: [
      "Leg de kamerkaart op het kussen of bij de sleutel.",
      "De code hoort alleen bij dit verblijf.",
      "Gasten betalen zelf. Jullie hoeven niets vooraf te kopen.",
      "Dit drukwerk is een voorbeeld tot het echte logo en de echte spellen erin staan.",
    ],
    example: "Voorbeeldmateriaal. Geen echt hotel.",
    noApp: "Geen app. Een prijs per groep.",
  },
  en: {
    piece: {
      "a6-room": "Room card A6",
      "a5-reception": "Reception poster A5",
      "a4-poster": "Poster A4",
      "table-card": "Table card",
      "window-sticker": "Window sticker",
      "welcome-banner": "Welcome-guide banner",
      "email-banner": "Email banner",
      "guest-text": "Guest message",
      "staff-sheet": "Reception notes",
    },
    tagline: "Every city has a secret.",
    scan: "Scan to begin.",
    roomTitle: "An adventure for your stay",
    roomBody: "A self-guided walk for children, families or adults. One price for the group. No app.",
    receptionTitle: "Discover the city from this house",
    posterTitle: "Don't just visit the city.",
    posterBody: "Discover its secrets, at your own pace.",
    tableTitle: "Ready for a city game?",
    sticker: "Scan. Walk. Discover.",
    bannerTitle: "Your stay has a city game waiting.",
    guestTitle: "A game for your stay",
    guestBody:
      "Your host has a City Adventure ready: a walk you take yourselves, with a story, no guide and no ticket. Scan the code or open the link. You choose the language and pay once for the whole group.",
    staffTitle: "For reception",
    staff: [
      "Leave the room card on the pillow or with the key.",
      "The code belongs only to this property.",
      "Guests pay themselves. You do not buy stock.",
      "This print set is an example until the real logo and the real games are in it.",
    ],
    example: "Example material. Not a real hotel.",
    noApp: "No app. One price per group.",
  },
  fr: {
    piece: {
      "a6-room": "Carte de chambre A6",
      "a5-reception": "Affiche réception A5",
      "a4-poster": "Affiche A4",
      "table-card": "Chevalet de table",
      "window-sticker": "Sticker vitrine",
      "welcome-banner": "Bandeau guide d’accueil",
      "email-banner": "Bandeau e-mail",
      "guest-text": "Message aux hôtes",
      "staff-sheet": "Notes de réception",
    },
    tagline: "Chaque ville a un secret.",
    scan: "Scannez pour commencer.",
    roomTitle: "Une aventure pour votre séjour",
    roomBody: "Une promenade autonome pour enfants, familles ou adultes. Un prix pour le groupe. Sans application.",
    receptionTitle: "Découvrez la ville depuis cette maison",
    posterTitle: "Ne vous contentez pas de visiter la ville.",
    posterBody: "Découvrez ses secrets, à votre rythme.",
    tableTitle: "Prêts pour un jeu de piste ?",
    sticker: "Scannez. Marchez. Découvrez.",
    bannerTitle: "Votre séjour a un jeu de ville qui vous attend.",
    guestTitle: "Un jeu pour votre séjour",
    guestBody:
      "Votre hôte a préparé une City Adventure : une promenade que vous faites vous-mêmes, avec une histoire, sans guide et sans billet. Scannez le code ou ouvrez le lien. Vous choisissez la langue et vous payez une fois pour tout le groupe.",
    staffTitle: "Pour la réception",
    staff: [
      "Posez la carte sur l’oreiller ou avec la clé.",
      "Le code n’appartient qu’à cet hébergement.",
      "Les hôtes paient eux-mêmes. Vous n’achetez pas de stock.",
      "Ce kit est un exemple, en attendant le vrai logo et les vrais jeux.",
    ],
    example: "Matériel d’exemple. Pas un vrai hôtel.",
    noApp: "Sans application. Un prix par groupe.",
  },
  de: {
    piece: {
      "a6-room": "Zimmerkarte A6",
      "a5-reception": "Rezeptionsplakat A5",
      "a4-poster": "Plakat A4",
      "table-card": "Tischkarte",
      "window-sticker": "Fensterscheibe",
      "welcome-banner": "Banner Willkommensguide",
      "email-banner": "E-Mail-Banner",
      "guest-text": "Text für Gäste",
      "staff-sheet": "Hinweise Rezeption",
    },
    tagline: "Jede Stadt hat ein Geheimnis.",
    scan: "Scannen und losgehen.",
    roomTitle: "Ein Abenteuer für euren Aufenthalt",
    roomBody: "Ein selbstgeführter Rundgang für Kinder, Familien oder Erwachsene. Ein Preis für die Gruppe. Keine App.",
    receptionTitle: "Die Stadt von diesem Haus aus entdecken",
    posterTitle: "Besucht die Stadt nicht nur.",
    posterBody: "Entdeckt ihre Geheimnisse, in eurem Tempo.",
    tableTitle: "Bereit für ein Stadtspiel?",
    sticker: "Scannen. Gehen. Entdecken.",
    bannerTitle: "Euer Aufenthalt hat ein Stadtspiel bereit.",
    guestTitle: "Ein Spiel für euren Aufenthalt",
    guestBody:
      "Euer Gastgeber hat ein City Adventure bereit: ein Rundgang, den ihr selbst geht, mit einer Geschichte, ohne Führung und ohne Ticket. Scan den Code oder öffne den Link. Ihr wählt die Sprache und zahlt einmal für die ganze Gruppe.",
    staffTitle: "Für die Rezeption",
    staff: [
      "Legt die Zimmerkarte aufs Kissen oder zum Schlüssel.",
      "Der Code gehört nur zu dieser Unterkunft.",
      "Die Gäste zahlen selbst. Ihr kauft kein Lager.",
      "Dieses Druckset ist ein Beispiel, bis das echte Logo und die echten Spiele drin sind.",
    ],
    example: "Beispielmaterial. Kein echtes Hotel.",
    noApp: "Keine App. Ein Preis pro Gruppe.",
  },
};
