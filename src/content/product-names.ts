// Game titles in the shop language, as printed on the covers of the game files in that language.
// Games whose files exist only in English keep their English title, so the page matches what the buyer downloads.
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
