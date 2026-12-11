/**
 * Catalog facts taken from PRODUCTS.json (updated 2026-12-05) and
 * infosite-data.py (the SmartFormKit info site). Nothing here says a route
 * was or was not walked.
 *
 * Belgian shelf price, VAT included, the same in every city:
 * kids €9.95, adult €14.95, bundle €19.95.
 */
export const SHELF_CENTS = { kids: 995, adult: 1495, bundle: 1995 } as const;

type Lang = "nl" | "en" | "fr" | "de";
type Texts = { en: string } & Partial<Record<"nl" | "fr" | "de", string>>;

export type GameDestination = {
  slug: string;
  countryCode: string;
  sortOrder: number;
  name: Texts & { nl?: string };
  /** Info-site lead. */
  summary: Texts;
};

export type EtsyRef = {
  locale: Lang;
  etsyListingId: string;
  idStatus: "verified" | "reported";
  note: string;
};

export type GameProduct = {
  slug: string;
  sku: string;
  destinationSlug: string;
  kind: "kids" | "adult" | "bundle";
  stops: number;
  distanceKm: number;
  routeFrom: string;
  routeTo: string;
  ageMin: number;
  ageMax: number | null;
  playersMin: number;
  playersMax: number;
  fileLocales: Lang[];
  listings: EtsyRef[];
  name: string;
  /** Ages, as written in the info site. */
  ages: string;
  /** Stops, distance and time, as written in the info site. */
  facts: string;
  summary: Texts;
};

export const destinations: GameDestination[] = [
  {
    slug: "bruges",
    countryCode: "BE",
    sortOrder: 1,
    name: { en: "Bruges", nl: "Brugge", fr: "Bruges", de: "Brügge" },
    summary: {
      en: "A short, practical family guide to the medieval centre of Bruges, plus a printable self-guided treasure hunt that turns the walk into a story. The guide follows the route of the kids’ game, from the Markt to the Minnewater.",
      nl: "Een korte, praktische gids voor het middeleeuwse centrum van Brugge, plus een printbare schattenjacht die de wandeling in een verhaal verandert. De gids volgt de route van het kinderspel, van de Markt tot het Minnewater.",
    },
  },
  {
    slug: "amsterdam",
    countryCode: "NL",
    sortOrder: 2,
    name: { en: "Amsterdam", nl: "Amsterdam", fr: "Amsterdam", de: "Amsterdam" },
    summary: {
      en: "A short, practical family guide to the old centre of Amsterdam, plus a printable self-guided scavenger hunt. The guide follows the route of the kids’ game, from Dam Square to the Skinny Bridge over the Amstel. The games are available in English, Dutch, French and German.",
      nl: "Een korte, praktische gids voor het oude centrum van Amsterdam, plus een printbare speurtocht. De gids volgt de route van het kinderspel, van de Dam tot de Magere Brug over de Amstel. De spellen bestaan in het Nederlands, Engels, Frans en Duits.",
    },
  },
  {
    slug: "paris",
    countryCode: "FR",
    sortOrder: 3,
    name: { en: "Paris", nl: "Parijs", fr: "Paris", de: "Paris" },
    summary: {
      en: "A short, practical family guide to a classic walk through central Paris, plus a printable self-guided scavenger hunt. The guide follows the route of the kids’ game, from Notre-Dame to the Tuileries Garden.",
    },
  },
  {
    slug: "new-york",
    countryCode: "US",
    sortOrder: 4,
    name: { en: "New York", nl: "New York", fr: "New York", de: "New York" },
    summary: {
      en: "A short, practical family guide to a walk through Lower Manhattan, plus a printable self-guided scavenger hunt. The guide follows the route of the kids’ game, from Battery Park to the Brooklyn Bridge.",
    },
  },
  {
    slug: "london",
    countryCode: "GB",
    sortOrder: 5,
    name: { en: "London", nl: "Londen", fr: "Londres", de: "London" },
    summary: {
      en: "A short, practical family guide to a classic walk through Westminster, plus a printable self-guided scavenger hunt. The guide follows the route of the kids’ game, from Trafalgar Square to the London Eye. The games are available in English, Dutch, French and German.",
    },
  },
  {
    slug: "rome",
    countryCode: "IT",
    sortOrder: 6,
    name: { en: "Rome", nl: "Rome", fr: "Rome", de: "Rom" },
    summary: {
      en: "A short, practical family guide to a walk through the historic centre of Rome, plus a printable self-guided scavenger hunt. The guide follows the route of the kids’ game, from Piazza Navona to the Trevi Fountain. The games are available in English, Dutch, French and German.",
      nl: "Een korte, praktische gezinsgids voor een wandeling door het historische centrum van Rome, plus een printbare speurtocht. De gids volgt de route van het kinderspel, van Piazza Navona tot de Trevifontein. De spellen bestaan in het Nederlands, Engels, Frans en Duits.",
    },
  },
];

function listing(locale: Lang, id: string, status: "verified" | "reported", note: string): EtsyRef {
  return { locale, etsyListingId: String(id), idStatus: status, note };
}

export const products: GameProduct[] = [
  {
    slug: "bruges-kids",
    sku: "CA-BRU-KID",
    destinationSlug: "bruges",
    kind: "kids",
    stops: 12,
    distanceKm: 1.8,
    routeFrom: "Markt",
    routeTo: "Minnewater",
    ageMin: 6,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4626791603", "verified", "Owner confirmed 2026-12-07: kids game The Secret of the Golden Dragon.")],
    name: "The Secret of the Golden Dragon",
    ages: "6–12 with a grown-up",
    facts: "12 checkpoints · about 1.8 km (1.1 miles) · 60–90 minutes. For 2–6 players.",
    summary: {
      en: "A printable treasure hunt for children aged 6–12 and their grown-ups. A golden dragon egg has been hidden somewhere in Bruges. Young dragon keeper Fien, the tiny golden dragon Glinster and Ekster the magpie follow 12 outdoor clues from the Markt to the Minnewater. Available in English, Dutch, French and German.",
      nl: "Een printbare schattenjacht voor kinderen van 6–12 jaar en hun volwassenen. Ergens in Brugge ligt een gouden drakenei verstopt. Fien, het draakje Glinster en de ekster Ekster volgen 12 aanwijzingen buiten, van de Markt tot het Minnewater. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
    },
  },
  {
    slug: "bruges-adult",
    sku: "CA-BRU-ADT",
    destinationSlug: "bruges",
    kind: "adult",
    stops: 12,
    distanceKm: 2.1,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 16,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4626801882", "verified", "Owner confirmed 2026-12-07: adult game The Mystery of the Missing Merchant.")],
    name: "The Mystery of the Missing Merchant",
    ages: "adults and teens (written for 16+)",
    facts: "12 checkpoints plus a prologue · about 2.1 km (1.3 miles) · 90–150 minutes.",
    summary: {
      en: "A self-guided detective game through the old merchant quarter. An antique dealer has vanished and his ledger has been swapped for a forgery. It is written for ages 16 and up. Available in English, Dutch, French and German.",
      nl: "Een detectivespel door de oude koopmanswijk. Een antiquair is verdwenen en zijn grootboek is vervangen door een vervalsing. Geschreven voor 16 jaar en ouder. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
    },
  },
  {
    slug: "bruges-bundle",
    sku: "CA-BRU-BND",
    destinationSlug: "bruges",
    kind: "bundle",
    stops: 24,
    distanceKm: 0,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 6,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    // The R2 packs exist in Dutch, French and German. There is no English bundle pack.
    fileLocales: ["nl", "fr", "de"],
    listings: [],
    name: "Bruges bundle",
    ages: "families with older kids, teens and adults",
    facts: "Two walks, 24 stops in total: 1.8 km for the kids’ game and 2.1 km for the adult game.",
    summary: {
      en: "The Secret of the Golden Dragon and The Mystery of the Missing Merchant together. Available in Dutch, French and German.",
      nl: "The Secret of the Golden Dragon en The Mystery of the Missing Merchant samen. Verkrijgbaar in het Nederlands, Frans en Duits.",
    },
  },
  {
    slug: "amsterdam-kids",
    sku: "CA-AMS-KID",
    destinationSlug: "amsterdam",
    kind: "kids",
    stops: 7,
    distanceKm: 2.2,
    routeFrom: "Dam Square",
    routeTo: "Magere Brug",
    ageMin: 5,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4632605857", "verified", "PRODUCTS.json id, language English.")],
    name: "The Canal Map Makers",
    ages: "5–12 with a grown-up",
    facts: "7 stops · about 2.2 km (1.4 miles) · 2–3 hours with breaks. Two age tracks on the same page.",
    summary: {
      en: "A printable, illustrated story adventure for children aged 5–12 and their grown-ups. Captain Gull, the canal map maker, has lost her map: a wind called Gale tore it into seven tiles. The walk runs from Dam Square to the Skinny Bridge. Available in English, Dutch, French and German.",
      nl: "Een printbaar, geïllustreerd verhaalavontuur voor kinderen van 5–12 jaar. Kapitein Gull is haar kaart kwijt. De wandeling loopt van de Dam tot de Magere Brug. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
    },
  },
  {
    slug: "amsterdam-adult",
    sku: "CA-AMS-ADT",
    destinationSlug: "amsterdam",
    kind: "adult",
    stops: 8,
    distanceKm: 3,
    routeFrom: "Centraal Station",
    routeTo: "Jordaan",
    ageMin: 14,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4632606677", "verified", "PRODUCTS.json id, language English.")],
    name: "The Pen-Name Society",
    ages: "adults and teens from 14",
    facts: "8 stops · about 3.0 km (1.9 miles) · 2½–3½ hours with breaks.",
    summary: {
      en: "A cipher mystery from Centraal Station to the Jordaan. A fictional society of writers who sign only with pen names meets tonight, and one of six letters is forged. Available in English, Dutch, French and German.",
      nl: "Een codemysterie van Centraal Station naar de Jordaan. Een fictief genootschap van schrijvers komt vanavond bijeen, en één van de zes brieven is vervalst. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
    },
  },
  {
    slug: "amsterdam-bundle",
    sku: "CA-AMS-BND",
    destinationSlug: "amsterdam",
    kind: "bundle",
    stops: 15,
    distanceKm: 0,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 5,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4632613194", "verified", "PRODUCTS.json id, language English.")],
    name: "Amsterdam bundle",
    ages: "families with older kids, teens and adults",
    facts: "Two walks, 15 stops in total: 2.2 km for the kids’ game and 3.0 km for the adult game.",
    summary: {
      en: "The Canal Map Makers and The Pen-Name Society. Available in English, Dutch, French and German.",
      nl: "De Kaartmakers van de Grachten en Het Genootschap van de Schuilnamen. Verkrijgbaar in het Nederlands, Engels, Frans en Duits.",
    },
  },
  {
    slug: "paris-kids",
    sku: "CA-PAR-KID",
    destinationSlug: "paris",
    kind: "kids",
    stops: 12,
    distanceKm: 3.9,
    routeFrom: "Notre-Dame",
    routeTo: "Tuileries",
    ageMin: 6,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4627419647", "verified", "PRODUCTS.json id.")],
    name: "The Gargoyle and the Golden Star",
    ages: "6–12 with a grown-up",
    facts: "12 checkpoints · about 3.9 km (2.4 miles) · 2–3 hours with breaks. A shorter trail, checkpoints 7–12, is about 1.9 km and 1 to 1½ hours.",
    summary: {
      en: "A printable scavenger hunt for children aged 6–12 and their grown-ups. Bijou the pigeon has stolen the golden star. Gus, the little stone gargoyle of Notre-Dame, follows 12 outdoor clues from the cathedral square to the Tuileries Garden. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "paris-adult",
    sku: "CA-PAR-ADT",
    destinationSlug: "paris",
    kind: "adult",
    stops: 12,
    distanceKm: 5.8,
    routeFrom: "Pont Alexandre III",
    routeTo: "Notre-Dame",
    ageMin: 16,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4627433318", "verified", "PRODUCTS.json id.")],
    name: "The Case of the Vanished Map",
    ages: "adults and teens (written for 16+)",
    facts: "12 stops · about 5.8 km (3.6 miles) · 3–3½ hours with breaks.",
    summary: {
      en: "A self-guided detective game from the Pont Alexandre III to Notre-Dame. A rare map has been swapped for a fake. Written for ages 16 and up. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "paris-bundle",
    sku: "CA-PAR-BND",
    destinationSlug: "paris",
    kind: "bundle",
    stops: 24,
    distanceKm: 0,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 6,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4627434738", "verified", "PRODUCTS.json id.")],
    name: "Paris bundle",
    ages: "families with older kids, teens and adults",
    facts: "Two walks, 24 stops in total: 3.9 km for the kids’ game and 5.8 km for the adult game.",
    summary: { en: "The Gargoyle and the Golden Star and The Case of the Vanished Map. Available in English, Dutch, French and German." },
  },
  {
    slug: "new-york-kids",
    sku: "CA-NYC-KID",
    destinationSlug: "new-york",
    kind: "kids",
    stops: 12,
    distanceKm: 3.2,
    routeFrom: "Battery Park",
    routeTo: "Brooklyn Bridge",
    ageMin: 6,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4628763762", "verified", "PRODUCTS.json id.")],
    name: "The Squirrel and the Golden Apple",
    ages: "6–12 with a grown-up",
    facts: "12 checkpoints · about 3.2 km (2.0 miles) · 2–3 hours with breaks. A shorter trail of about 1.3 miles, about 1½ hours, is included.",
    summary: {
      en: "A printable self-guided scavenger hunt from Battery Park to the Brooklyn Bridge, for children aged 6–12 and a grown-up. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "new-york-adult",
    sku: "CA-NYC-ADT",
    destinationSlug: "new-york",
    kind: "adult",
    stops: 12,
    distanceKm: 5.8,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 16,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4628754069", "verified", "PRODUCTS.json id.")],
    name: "The Hudson Overture Rendezvous",
    ages: "adults and teens (written for 16+)",
    facts: "12 stops · about 5.8 km (3.6 miles) · 3–3½ hours with breaks.",
    summary: {
      en: "A self-guided detective game for ages 16 and up: a separate 12-stop, 5.8 km walk, apart from the kids’ route through Lower Manhattan. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "new-york-bundle",
    sku: "CA-NYC-BND",
    destinationSlug: "new-york",
    kind: "bundle",
    stops: 24,
    distanceKm: 0,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 6,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [listing("en", "4628764916", "verified", "PRODUCTS.json id.")],
    name: "New York bundle",
    ages: "families with older kids, teens and adults",
    facts: "Two walks, 24 stops in total: 3.2 km for the kids’ game and 5.8 km for the adult game.",
    summary: { en: "The Squirrel and the Golden Apple and The Hudson Overture Rendezvous. Available in English, Dutch, French and German." },
  },
  {
    slug: "london-kids",
    sku: "CA-LON-KID",
    destinationSlug: "london",
    kind: "kids",
    stops: 7,
    distanceKm: 2.6,
    routeFrom: "Trafalgar Square",
    routeTo: "London Eye",
    ageMin: 5,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [
      listing("en", "4631432696", "verified", "PRODUCTS.json, English."),
      listing("nl", "4631663597", "verified", "PRODUCTS.json, Dutch edition."),
      listing("fr", "4631670593", "verified", "PRODUCTS.json, French edition."),
      listing("de", "4631683138", "verified", "PRODUCTS.json, German edition."),
    ],
    name: "The Broken Time Machine",
    ages: "5–12 with a grown-up",
    facts: "7 stops · about 2.6 km (1.6 miles) · 2–3 hours with breaks.",
    summary: {
      en: "A printable self-guided scavenger hunt from Trafalgar Square to the London Eye, for children aged 5–12 and a grown-up. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "london-adult",
    sku: "CA-LON-ADT",
    destinationSlug: "london",
    kind: "adult",
    stops: 11,
    distanceKm: 4.4,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 14,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [
      listing("en", "4631425357", "verified", "PRODUCTS.json, English. Etsy title places it in the City of London."),
      listing("nl", "4631665623", "verified", "PRODUCTS.json, Dutch edition."),
      listing("fr", "4631679478", "verified", "PRODUCTS.json, French edition."),
      listing("de", "4631684076", "verified", "PRODUCTS.json, German edition."),
    ],
    name: "The Canary Trap",
    ages: "adults and teens from 14",
    facts: "11 stops · about 4.4 km (2.7 miles) · 3–4 hours with breaks.",
    summary: {
      en: "A self-guided spy mystery in the City of London, on a different route from the kids’ Westminster walk. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "london-bundle",
    sku: "CA-LON-BND",
    destinationSlug: "london",
    kind: "bundle",
    stops: 18,
    distanceKm: 0,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 5,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [
      listing("en", "4631434474", "verified", "PRODUCTS.json, English."),
      listing("nl", "4631666717", "verified", "PRODUCTS.json, Dutch edition."),
      listing("fr", "4631680584", "verified", "PRODUCTS.json, French edition."),
      listing("de", "4631678115", "verified", "PRODUCTS.json, German edition."),
    ],
    name: "London bundle",
    ages: "families with older kids, teens and adults",
    facts: "Two walks, 18 stops in total: 2.6 km for the kids’ game and 4.4 km for the adult game.",
    summary: { en: "The Broken Time Machine and The Canary Trap. Available in English, Dutch, French and German." },
  },
  {
    slug: "rome-kids",
    sku: "CA-ROM-KID",
    destinationSlug: "rome",
    kind: "kids",
    stops: 6,
    distanceKm: 1.9,
    routeFrom: "Piazza Navona",
    routeTo: "Trevi Fountain",
    ageMin: 5,
    ageMax: 12,
    playersMin: 2,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [
      listing("en", "4633319989", "verified", "PRODUCTS.json etsy_listing_id, published 2026-12-06."),
      listing("nl", "4633323031", "verified", "PRODUCTS.json, Dutch edition."),
      listing("fr", "4633331018", "verified", "PRODUCTS.json, French edition."),
      listing("de", "4633334110", "verified", "PRODUCTS.json, German edition."),
    ],
    name: "The Stone Parade",
    ages: "5–12 with a grown-up",
    facts: "6 stops · about 1.9 km (1.2 miles) · about 2 hours with breaks.",
    summary: {
      en: "A printable self-guided scavenger hunt from Piazza Navona to the Trevi Fountain, for children aged 5–12 and a grown-up. Available in English, Dutch, French and German.",
      nl: "Een printbare speurtocht van Piazza Navona tot de Trevifontein, voor kinderen van 5–12 jaar met een volwassene. Er is een Nederlandse editie, en ook Franse, Duitse en Engelse edities.",
    },
  },
  {
    slug: "rome-adult",
    sku: "CA-ROM-ADT",
    destinationSlug: "rome",
    kind: "adult",
    stops: 9,
    distanceKm: 2.7,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 14,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [
      listing("en", "4633325866", "verified", "PRODUCTS.json, published 2026-12-06."),
      listing("nl", "4633328828", "verified", "PRODUCTS.json, Dutch edition."),
      listing("fr", "4633331790", "verified", "PRODUCTS.json, French edition."),
      listing("de", "4633334842", "verified", "PRODUCTS.json, German edition."),
    ],
    name: "The Broken Medallion",
    ages: "adults and teens from 14",
    facts: "9 stops · about 2.7 km (1.7 miles) · 2½–3½ hours with breaks.",
    summary: {
      en: "A self-guided history puzzle hunt for adults and teens from 14. Available in English, Dutch, French and German.",
    },
  },
  {
    slug: "rome-bundle",
    sku: "CA-ROM-BND",
    destinationSlug: "rome",
    kind: "bundle",
    stops: 15,
    distanceKm: 0,
    routeFrom: "not stated",
    routeTo: "not stated",
    ageMin: 5,
    ageMax: null,
    playersMin: 1,
    playersMax: 6,
    fileLocales: ["en", "nl", "fr", "de"],
    listings: [
      listing("en", "4633321515", "verified", "PRODUCTS.json, published 2026-12-06."),
      listing("nl", "4633324627", "verified", "PRODUCTS.json, Dutch edition."),
      listing("fr", "4633328329", "verified", "PRODUCTS.json, French edition."),
      listing("de", "4633335732", "verified", "PRODUCTS.json, German edition."),
    ],
    name: "Rome bundle",
    ages: "families with older kids, teens and adults",
    facts: "Two walks, 15 stops in total: 1.9 km for the kids’ game and 2.7 km for the adult game.",
    summary: { en: "The Stone Parade and The Broken Medallion. Available in English, Dutch, French and German." },
  },
];
