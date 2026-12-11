// Game titles in the shop language, as printed on the covers of the game files in that language.
const TITLES: Record<string, Partial<Record<string, string>>> = {
  "bruges-kids": {
    nl: "Het geheim van de Gouden Draak",
    fr: "Le secret du dragon d’or",
    de: "Das Geheimnis des Goldenen Drachen",
  },
  "bruges-adult": {
    nl: "Het mysterie van de verdwenen koopman",
    fr: "Le mystère du marchand disparu",
    de: "Das Rätsel um den verschwundenen Kaufmann",
  },
  "amsterdam-kids": {
    nl: "De Kaartmakers van de Grachten",
    fr: "Les Cartographes des Canaux",
    de: "Die Grachten-Kartenmacher",
  },
  "amsterdam-adult": {
    nl: "Het Genootschap van de Schuilnamen",
    fr: "La Société des Noms de Plume",
    de: "Die Gesellschaft der Pseudonyme",
  },
  "paris-kids": {
    nl: "De waterspuwer en de gouden ster",
    fr: "La gargouille et l’étoile d’or",
    de: "Der Wasserspeier und der goldene Stern",
  },
  "paris-adult": {
    nl: "De zaak van de verdwenen kaart",
    fr: "L’affaire du plan disparu",
    de: "Der verschwundene Stadtplan",
  },
  "new-york-kids": {
    nl: "De eekhoorn en de gouden appel",
    fr: "L’écureuil et la pomme d’or",
    de: "Das Eichhörnchen und der goldene Apfel",
  },
  "new-york-adult": {
    nl: "Het rendez-vous van de Hudson-ouverture",
    fr: "Le rendez-vous de l’Ouverture Hudson",
    de: "Das Treffen der Hudson-Ouvertüre",
  },
  "london-kids": {
    nl: "De kapotte Tijdmachine",
    fr: "La Machine temporelle en panne",
    de: "Die kaputte Zeitmaschine",
  },
  "london-adult": {
    nl: "De Kanarieval",
    fr: "Le Piège du Canari",
    de: "Die Kanarienfalle",
  },
  "rome-kids": {
    nl: "De Stenen Parade",
    fr: "La Parade de Pierre",
    de: "Die Steinparade",
  },
  "rome-adult": {
    nl: "Het Gebroken Medaillon",
    fr: "Le Médaillon Brisé",
    de: "Das zerbrochene Medaillon",
  },
};

const BUNDLE: Record<string, (city: string) => string> = {
  nl: (city) => `Bundel ${city}`,
  en: (city) => `${city} bundle`,
  fr: (city) => `Pack ${city}`,
  de: (city) => `${city}-Paket`,
};

/** The product name to show in a shop language. Falls back to the catalogue name. */
export function productName(slug: string, kind: string, locale: string, catalogName: string, cityName: string): string {
  if (kind === "bundle") return (BUNDLE[locale] ?? BUNDLE.en)(cityName);
  return TITLES[slug]?.[locale] ?? catalogName;
}
