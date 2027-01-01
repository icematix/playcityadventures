/**
 * Retired example catalog. The shop seed loads ./games.ts.
 * Nothing should import this file.
 */
import type { Locale } from "../src/lib/locales";

export type Localized = Record<"nl" | "en" | "fr" | "de", string>;

type DestinationSeed = {
  slug: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  status: "ready" | "planned";
  name: Localized;
  tagline: Localized;
  summary: Localized;
};

type ProductSeed = {
  slug: string;
  sku: string;
  destinationSlug: string;
  kind: "bundle" | "kids" | "adult";
  priceGrossBeCents: number;
  stops: number;
  distanceKm: number;
  durationMin: number;
  durationMax: number;
  ageMin: number;
  ageMax: number | null;
  playersMin: number;
  playersMax: number;
  shorterFromStop?: number;
  shorterToStop?: number;
  shorterDistanceKm?: number;
  routeFrom: string;
  routeTo: string;
  name: Localized;
  subtitle: Localized;
  summary: Localized;
  detail: Localized;
  includes: Record<"nl" | "en" | "fr" | "de", string[]>;
};

const kidsIncludes: Record<"nl" | "en" | "fr" | "de", string[]> = {
  nl: [
    "Spelersboek",
    "Gids voor de volwassene, met oplossingen",
    "Hintboekje en antwoordblad",
    "Avonturenkaarten, verzegelde rol en certificaat",
    "A4 en US Letter, in kleur en printvriendelijk",
    "Mobiele editie, zodat je niet hoeft te printen",
  ],
  en: [
    "Player book",
    "Adult guide with solutions",
    "Hint booklet and answer sheet",
    "Adventure cards, sealed scroll and certificate",
    "A4 and US Letter, in colour and ink-saver",
    "Mobile edition, so you can play without printing",
  ],
  fr: [
    "Livret du joueur",
    "Guide de l’adulte avec les solutions",
    "Livret d’indices et feuille des réponses",
    "Cartes d’aventure, parchemin scellé et diplôme",
    "A4 et US Letter, en couleur et en version économe en encre",
    "Édition mobile, pour jouer sans imprimer",
  ],
  de: [
    "Spielerheft",
    "Begleitheft für Erwachsene mit Lösungen",
    "Hinweisheft und Lösungsblatt",
    "Abenteuerkarten, versiegelte Schriftrolle und Urkunde",
    "A4 und US Letter, in Farbe und druckerfreundlich",
    "Handy-Ausgabe, damit du nicht drucken musst",
  ],
};

const adultIncludes: Record<"nl" | "en" | "fr" | "de", string[]> = {
  nl: [
    "Onderzoeksdossier met route, briefing en minikaarten",
    "Kaarten of notitiebladzijden om te vouwen",
    "Hints in stappen, oplossingen en ontknoping",
    "Certificaat en een blad dat je eerst leest",
    "A4 en US Letter, in kleur en printvriendelijk",
    "Mobiele editie",
  ],
  en: [
    "Case file with the route, briefing and mini-maps",
    "Cards or notebook pages to fold",
    "Stepped hints, solutions and the conclusion",
    "Certificate and a read-this-first sheet",
    "A4 and US Letter, in colour and ink-saver",
    "Mobile edition",
  ],
  fr: [
    "Dossier d’enquête avec l’itinéraire, le briefing et des mini-cartes",
    "Cartes ou pages de carnet à plier",
    "Indices par paliers, solutions et dénouement",
    "Certificat et une feuille à lire en premier",
    "A4 et US Letter, en couleur et en version économe en encre",
    "Édition mobile",
  ],
  de: [
    "Ermittlungsakte mit Route, Briefing und Minikarten",
    "Karten oder Notizbuchseiten zum Falten",
    "Hinweise in Stufen, Lösungen und Auflösung",
    "Urkunde und ein Zuerst-lesen-Blatt",
    "A4 und US Letter, in Farbe und druckerfreundlich",
    "Handy-Ausgabe",
  ],
};

const bundleIncludes: Record<"nl" | "en" | "fr" | "de", string[]> = {
  nl: [
    "Het kinderspel en het spel voor volwassenen",
    "Beide in A4 en US Letter",
    "Kleur en printvriendelijk",
    "Beide mobiele edities",
    "Beide gidsen met volledige oplossingen",
  ],
  en: [
    "The children’s game and the adult game",
    "Both in A4 and US Letter",
    "Colour and ink-saver",
    "Both mobile editions",
    "Both guides with complete solutions",
  ],
  fr: [
    "Le jeu pour enfants et le jeu pour adultes",
    "Les deux en A4 et en US Letter",
    "Couleur et version économe en encre",
    "Les deux éditions mobiles",
    "Les deux guides avec les solutions complètes",
  ],
  de: [
    "Das Kinderspiel und das Spiel für Erwachsene",
    "Beide in A4 und US Letter",
    "Farbe und druckerfreundlich",
    "Beide Handy-Ausgaben",
    "Beide Begleithefte mit vollständigen Lösungen",
  ],
};

export const destinations: DestinationSeed[] = [
  {
    slug: "new-york",
    countryCode: "US",
    latitude: 40.7484,
    longitude: -73.9857,
    status: "ready",
    name: { nl: "New York", en: "New York", fr: "New York", de: "New York" },
    tagline: {
      nl: "Twee wandelingen in Manhattan",
      en: "Two walks in Manhattan",
      fr: "Deux promenades à Manhattan",
      de: "Zwei Wanderungen in Manhattan",
    },
    summary: {
      nl: "Een speurtocht voor kinderen van Battery Park naar de Brooklyn Bridge, en een detectivewandeling voor volwassenen door Midtown. Elke aanwijzing is buiten te zien, zonder ticket.",
      en: "A children’s hunt from Battery Park to the Brooklyn Bridge, and an adult detective walk through Midtown. Every clue is outdoors, with no ticket required.",
      fr: "Une chasse pour les enfants de Battery Park au pont de Brooklyn, et une enquête pour adultes à Midtown. Chaque indice se voit dehors, sans billet.",
      de: "Eine Schnitzeljagd für Kinder vom Battery Park zur Brooklyn Bridge und ein Detektivrundgang für Erwachsene durch Midtown. Jeder Hinweis ist draußen zu sehen, ohne Ticket.",
    },
  },
  {
    slug: "paris",
    countryCode: "FR",
    latitude: 48.8606,
    longitude: 2.3376,
    status: "ready",
    name: { nl: "Parijs", en: "Paris", fr: "Paris", de: "Paris" },
    tagline: {
      nl: "Van de Seine tot de Tuilerieën",
      en: "From the Seine to the Tuileries",
      fr: "De la Seine aux Tuileries",
      de: "Von der Seine zu den Tuilerien",
    },
    summary: {
      nl: "Een kinderspeurtocht van Notre-Dame naar de Tuilerieën, en een detectivewandeling van de Pont Alexandre III terug naar Notre-Dame. De routes kruisen elkaar rond het Louvre.",
      en: "A children’s hunt from Notre-Dame to the Tuileries, and a detective walk from Pont Alexandre III back to Notre-Dame. The routes cross around the Louvre.",
      fr: "Une chasse pour enfants de Notre-Dame aux Tuileries, et une enquête du pont Alexandre-III jusqu’à Notre-Dame. Les parcours se croisent autour du Louvre.",
      de: "Eine Schnitzeljagd für Kinder von Notre-Dame zu den Tuilerien und ein Detektivrundgang vom Pont Alexandre III zurück nach Notre-Dame. Die Routen kreuzen sich am Louvre.",
    },
  },
  {
    slug: "knokke-heist",
    countryCode: "BE",
    latitude: 51.35,
    longitude: 3.283,
    status: "planned",
    name: {
      nl: "Knokke-Heist",
      en: "Knokke-Heist",
      fr: "Knokke-Heist",
      de: "Knokke-Heist",
    },
    tagline: {
      nl: "Onze thuisbasis",
      en: "Our home base",
      fr: "Notre port d’attache",
      de: "Unser Zuhause",
    },
    summary: {
      nl: "Hier wordt City Adventures gemaakt. Er staat nog geen kustspel in de catalogus. Deze plaats toont alleen waar de uitgever zit.",
      en: "This is where City Adventures is made. There is no coastal game in the catalog yet. The place is listed so you can see where the publisher is based.",
      fr: "C’est ici que City Adventures est préparé. Aucun jeu du littoral n’est encore au catalogue. La ville indique seulement où se trouve l’éditeur.",
      de: "Hier entsteht City Adventures. Ein Spiel für die Küste liegt noch nicht im Katalog. Der Ort zeigt nur, wo der Verlag sitzt.",
    },
  },
];

export const products: ProductSeed[] = [
  {
    slug: "new-york-kids",
    sku: "CA-NYC-KID",
    destinationSlug: "new-york",
    kind: "kids",
    priceGrossBeCents: 1295,
    stops: 12,
    distanceKm: 3.2,
    durationMin: 2,
    durationMax: 3,
    ageMin: 6,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    shorterFromStop: 6,
    shorterToStop: 12,
    shorterDistanceKm: 2.1,
    routeFrom: "Battery Park",
    routeTo: "Brooklyn Bridge",
    name: {
      nl: "De eekhoorn en de gouden appel",
      en: "The Squirrel and the Golden Apple",
      fr: "L’écureuil et la pomme d’or",
      de: "Das Eichhörnchen und der goldene Apfel",
    },
    subtitle: {
      nl: "Speurtocht voor kinderen van 6 tot 12",
      en: "A hunt for children aged 6 to 12",
      fr: "Chasse pour les 6 à 12 ans",
      de: "Schnitzeljagd für Kinder von 6 bis 12",
    },
    summary: {
      nl: "Twaalf checkpoints door Lower Manhattan, altijd met een volwassene. Jongere kinderen kunnen de kortere Kleine Appelroute lopen.",
      en: "Twelve checkpoints through Lower Manhattan, always with an adult. Younger children can walk the shorter Little Apple path.",
      fr: "Douze étapes dans Lower Manhattan, toujours avec un adulte. Les plus jeunes peuvent suivre le Petit Sentier de la Pomme.",
      de: "Zwölf Stationen durch Lower Manhattan, immer mit einem Erwachsenen. Jüngere Kinder können den kürzeren Kleinen Apfelpfad gehen.",
    },
    detail: {
      nl: "Je zoekt buiten naar een echt detail dat vanaf de openbare weg te zien is. Geen museum, geen ticket, geen app. Elk checkpoint heeft een Plan B voor als een doorgang dicht is.",
      en: "You look outdoors for a real detail that can be seen from public space. No museum, no ticket, no app. Every checkpoint has a Plan B if a way through is closed.",
      fr: "Vous cherchez dehors un détail réel, visible depuis la voie publique. Pas de musée, pas de billet, pas d’application. Chaque étape a un plan B si un passage est fermé.",
      de: "Ihr sucht draußen ein echtes Detail, das vom öffentlichen Raum aus zu sehen ist. Kein Museum, kein Ticket, keine App. Jede Station hat einen Plan B, falls ein Durchgang geschlossen ist.",
    },
    includes: kidsIncludes,
  },
  {
    slug: "new-york-adult",
    sku: "CA-NYC-ADT",
    destinationSlug: "new-york",
    kind: "adult",
    priceGrossBeCents: 1995,
    stops: 12,
    distanceKm: 5.8,
    durationMin: 3,
    durationMax: 3.5,
    ageMin: 16,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    routeFrom: "Grand Army Plaza",
    routeTo: "Flatiron Building",
    name: {
      nl: "Het rendez-vous van de Hudson-ouverture",
      en: "The Hudson Overture Rendezvous",
      fr: "Le rendez-vous de l’Ouverture Hudson",
      de: "Das Treffen der Hudson-Ouvertüre",
    },
    subtitle: {
      nl: "Detectivewandeling vanaf 16 jaar",
      en: "A detective walk from age 16",
      fr: "Enquête à partir de 16 ans",
      de: "Detektivrundgang ab 16 Jahren",
    },
    summary: {
      nl: "Een gecodeerd notitieboek leidt door Midtown. Twaalf haltes, één plaats en één uur die bij elk echt spoor passen.",
      en: "A coded notebook leads through Midtown. Twelve stops, and one place and time that fit every true clue.",
      fr: "Un carnet codé traverse Midtown. Douze étapes, et un seul lieu et une seule heure qui collent à chaque vrai indice.",
      de: "Ein verschlüsseltes Notizbuch führt durch Midtown. Zwölf Stationen, und genau ein Ort und eine Uhrzeit, die zu jedem echten Hinweis passen.",
    },
    detail: {
      nl: "De wandeling komt langs Grand Army Plaza, Fifth Avenue, Rockefeller Center, St. Patrick’s Cathedral, Times Square, Bryant Park, de New York Public Library, Grand Central, het Chrysler Building, het Empire State Building, Madison Square Park en het Flatiron Building.",
      en: "The walk passes Grand Army Plaza, Fifth Avenue, Rockefeller Center, St. Patrick’s Cathedral, Times Square, Bryant Park, the New York Public Library, Grand Central, the Chrysler Building, the Empire State Building, Madison Square Park and the Flatiron Building.",
      fr: "Le parcours passe par Grand Army Plaza, la Cinquième Avenue, le Rockefeller Center, la cathédrale Saint-Patrick, Times Square, Bryant Park, la New York Public Library, Grand Central, le Chrysler Building, l’Empire State Building, Madison Square Park et le Flatiron Building.",
      de: "Der Rundgang führt an Grand Army Plaza, der Fifth Avenue, dem Rockefeller Center, der St. Patrick’s Cathedral, dem Times Square, dem Bryant Park, der New York Public Library, Grand Central, dem Chrysler Building, dem Empire State Building, dem Madison Square Park und dem Flatiron Building vorbei.",
    },
    includes: adultIncludes,
  },
  {
    slug: "new-york-bundle",
    sku: "CA-NYC-BND",
    destinationSlug: "new-york",
    kind: "bundle",
    priceGrossBeCents: 2795,
    stops: 24,
    distanceKm: 9,
    durationMin: 5,
    durationMax: 6.5,
    ageMin: 6,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    routeFrom: "Lower Manhattan",
    routeTo: "Midtown",
    name: {
      nl: "New York, gezin en detective",
      en: "New York, family and detective",
      fr: "New York, famille et enquête",
      de: "New York, Familie und Detektiv",
    },
    subtitle: {
      nl: "Beide Manhattan-avonturen in één download",
      en: "Both Manhattan adventures in one download",
      fr: "Les deux aventures de Manhattan en un téléchargement",
      de: "Beide Manhattan-Abenteuer in einem Download",
    },
    summary: {
      nl: "De eekhoorn en de gouden appel voor kinderen, en het rendez-vous van de Hudson-ouverture voor volwassenen. Speel ze op twee dagen, of splits de groep.",
      en: "The Squirrel and the Golden Apple for children, and the Hudson Overture Rendezvous for adults. Play them on different days, or split the group.",
      fr: "L’écureuil et la pomme d’or pour les enfants, et le rendez-vous de l’Ouverture Hudson pour les adultes. Jouez-les sur deux jours, ou séparez le groupe.",
      de: "Das Eichhörnchen und der goldene Apfel für Kinder und das Treffen der Hudson-Ouvertüre für Erwachsene. Spielt sie an zwei Tagen oder teilt die Gruppe.",
    },
    detail: {
      nl: "Twee verschillende delen van Manhattan. Het gezinsspel blijft in Lower Manhattan, ongeveer 3,2 km. De detectivewandeling gaat door Midtown, ongeveer 5,8 km.",
      en: "Two different parts of Manhattan. The family game stays in Lower Manhattan, about 3.2 km. The detective walk crosses Midtown, about 5.8 km.",
      fr: "Deux quartiers différents de Manhattan. Le jeu en famille reste dans Lower Manhattan, environ 3,2 km. L’enquête traverse Midtown, environ 5,8 km.",
      de: "Zwei verschiedene Teile Manhattans. Das Familienspiel bleibt in Lower Manhattan, etwa 3,2 km. Der Detektivrundgang geht durch Midtown, etwa 5,8 km.",
    },
    includes: bundleIncludes,
  },
  {
    slug: "paris-kids",
    sku: "CA-PAR-KID",
    destinationSlug: "paris",
    kind: "kids",
    priceGrossBeCents: 1295,
    stops: 12,
    distanceKm: 3.9,
    durationMin: 2,
    durationMax: 3,
    ageMin: 6,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    shorterFromStop: 7,
    shorterToStop: 12,
    shorterDistanceKm: 1.9,
    routeFrom: "Notre-Dame",
    routeTo: "Tuileries",
    name: {
      nl: "De waterspuwer en de gouden ster",
      en: "The Gargoyle and the Golden Star",
      fr: "La gargouille et l’étoile d’or",
      de: "Der Wasserspeier und der goldene Stern",
    },
    subtitle: {
      nl: "Speurtocht voor kinderen van 6 tot 12",
      en: "A hunt for children aged 6 to 12",
      fr: "Chasse pour les 6 à 12 ans",
      de: "Schnitzeljagd für Kinder von 6 bis 12",
    },
    summary: {
      nl: "Twaalf checkpoints van Notre-Dame naar de Tuilerieën, met een volwassene. De kortere sterrenroute is er voor jongere kinderen.",
      en: "Twelve checkpoints from Notre-Dame to the Tuileries, with an adult. A shorter star path is there for younger children.",
      fr: "Douze étapes de Notre-Dame aux Tuileries, avec un adulte. Le Petit Parcours des étoiles est prévu pour les plus jeunes.",
      de: "Zwölf Stationen von Notre-Dame zu den Tuilerien, mit einem Erwachsenen. Der kürzere Sternenpfad ist für jüngere Kinder da.",
    },
    detail: {
      nl: "Alles wat je zoekt staat buiten en is gratis te zien. Kinderen blijven bij een volwassene. Elk checkpoint heeft een Plan B.",
      en: "Everything you look for is outdoors and free to see. Children stay with an adult. Every checkpoint has a Plan B.",
      fr: "Tout ce que vous cherchez est dehors et se voit gratuitement. Les enfants restent avec un adulte. Chaque étape a un plan B.",
      de: "Alles, was ihr sucht, ist draußen und kostenlos zu sehen. Kinder bleiben bei einem Erwachsenen. Jede Station hat einen Plan B.",
    },
    includes: kidsIncludes,
  },
  {
    slug: "paris-adult",
    sku: "CA-PAR-ADT",
    destinationSlug: "paris",
    kind: "adult",
    priceGrossBeCents: 1995,
    stops: 12,
    distanceKm: 5.8,
    durationMin: 3,
    durationMax: 3.5,
    ageMin: 16,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    routeFrom: "Pont Alexandre III",
    routeTo: "Notre-Dame",
    name: {
      nl: "De zaak van de verdwenen kaart",
      en: "The Case of the Vanished Map",
      fr: "L’affaire du plan disparu",
      de: "Der verschwundene Stadtplan",
    },
    subtitle: {
      nl: "Detectivewandeling vanaf 16 jaar",
      en: "A detective walk from age 16",
      fr: "Enquête à partir de 16 ans",
      de: "Detektivrundgang ab 16 Jahren",
    },
    summary: {
      nl: "Een onderzoeksdossier van de Pont Alexandre III tot Notre-Dame. Twaalf haltes, bewijskaarten, en een ontknoping die je zelf bij elkaar legt.",
      en: "A case file from Pont Alexandre III to Notre-Dame. Twelve stops, evidence cards, and a conclusion you assemble yourself.",
      fr: "Un dossier d’enquête du pont Alexandre-III à Notre-Dame. Douze étapes, des cartes-indices, et un dénouement que vous assemblez vous-même.",
      de: "Eine Ermittlungsakte vom Pont Alexandre III bis Notre-Dame. Zwölf Stationen, Beweiskarten und eine Auflösung, die ihr selbst zusammensetzt.",
    },
    detail: {
      nl: "Je wandelt met het dossier en een pen. Op een telefoon volstaat de mobiele editie. Geen QR-codes. Een fout antwoord leidt naar een doodlopende kaart, daarna kijk je opnieuw.",
      en: "You walk with the case file and a pen. On a phone, the mobile edition is enough. No QR codes. A wrong answer leads to a dead-end card, and then you look again.",
      fr: "Vous marchez avec le dossier et un stylo. Sur un téléphone, l’édition mobile suffit. Pas de codes QR. Une mauvaise réponse mène à une carte sans issue, puis vous regardez à nouveau.",
      de: "Ihr geht mit der Akte und einem Stift. Auf dem Handy genügt die Handy-Ausgabe. Keine QR-Codes. Eine falsche Antwort führt zu einer Sackgassenkarte, danach schaut ihr noch einmal.",
    },
    includes: adultIncludes,
  },
  {
    slug: "paris-bundle",
    sku: "CA-PAR-BND",
    destinationSlug: "paris",
    kind: "bundle",
    priceGrossBeCents: 2795,
    stops: 24,
    distanceKm: 9.7,
    durationMin: 5,
    durationMax: 6.5,
    ageMin: 6,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    routeFrom: "Pont Alexandre III",
    routeTo: "Tuileries",
    name: {
      nl: "Parijs, gezin en detective",
      en: "Paris, family and detective",
      fr: "Paris, famille et enquête",
      de: "Paris, Familie und Detektiv",
    },
    subtitle: {
      nl: "Beide Parijse avonturen in één download",
      en: "Both Paris adventures in one download",
      fr: "Les deux aventures parisiennes en un téléchargement",
      de: "Beide Paris-Abenteuer in einem Download",
    },
    summary: {
      nl: "De waterspuwer en de gouden ster voor kinderen, en de zaak van de verdwenen kaart voor volwassenen. De routes kruisen elkaar rond het Louvre, de Pont Neuf en Notre-Dame.",
      en: "The Gargoyle and the Golden Star for children, and the Case of the Vanished Map for adults. The routes cross around the Louvre, the Pont Neuf and Notre-Dame.",
      fr: "La gargouille et l’étoile d’or pour les enfants, et l’affaire du plan disparu pour les adultes. Les parcours se croisent autour du Louvre, du Pont-Neuf et de Notre-Dame.",
      de: "Der Wasserspeier und der goldene Stern für Kinder und der verschwundene Stadtplan für Erwachsene. Die Routen kreuzen sich am Louvre, am Pont Neuf und an Notre-Dame.",
    },
    detail: {
      nl: "Het kinderspel is ongeveer 3,9 km, met een kortere route van 1,9 km. De detectivewandeling is 5,8 km. Reken op twee halve dagen.",
      en: "The children’s game is about 3.9 km, with a shorter 1.9 km path. The detective walk is 5.8 km. Plan on two half-days.",
      fr: "Le jeu pour enfants fait environ 3,9 km, avec un parcours court de 1,9 km. L’enquête fait 5,8 km. Prévoyez deux demi-journées.",
      de: "Das Kinderspiel ist etwa 3,9 km lang, mit einem kürzeren Weg von 1,9 km. Der Detektivrundgang ist 5,8 km. Plant zwei halbe Tage ein.",
    },
    includes: bundleIncludes,
  },
];

/**
 * Example shelf prices in EUR, Belgian VAT included.
 * The unpublished Etsy drafts priced the New York bundle at USD 19.95,
 * the New York adult game at USD 14.95, and an earlier Paris bundle at
 * USD 12.50. The shop now uses the suggested editable prices:
 * kids €12.95, adult €19.95, family bundle €27.95.
 */
export const PRICE_NOTE =
  "Suggested example EUR shelf prices, Belgian VAT included. Editable, not a fixed commitment.";
