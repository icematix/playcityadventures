// Game titles in the shop language, as printed on the covers of the game files in that language.
const TITLES: Record<string, Partial<Record<string, string>>> = {
  "lisbon-kids": {
    en: "The Lost Azulejo Compass",
    nl: "Het Verloren Azulejo-Kompas",
    fr: "La Boussole d’Azulejos Perdue",
    de: "Der Verlorene Azulejo-Kompass",
    es: "La Brújula de Azulejos Perdida",
    it: "La Bussola di Azulejos Perduta",
    pt: "A Bússola de Azulejos Perdida",
  },
  "lisbon-adult": {
    en: "Lisbon 1941 — The Last Passage",
    nl: "Lissabon 1941 — De Laatste Overtocht",
    fr: "Lisbonne 1941 — La Dernière Traversée",
    de: "Lissabon 1941 — Die Letzte Überfahrt",
    es: "Lisboa 1941 — La Última Travesía",
    it: "Lisbona 1941 — L’Ultimo Passaggio",
    pt: "Lisboa 1941 — A Última Travessia",
  },
  "bruges-kids": {
    en: "The Secret of the Golden Dragon",
    nl: "Het geheim van de Gouden Draak",
    fr: "Le secret du dragon d’or",
    de: "Das Geheimnis des Goldenen Drachen",
    es: "El secreto del Dragón Dorado",
    it: "Il segreto del Drago d’Oro",
  },
  "bruges-adult": {
    en: "The Mystery of the Missing Merchant",
    nl: "Het mysterie van de verdwenen koopman",
    fr: "Le mystère du marchand disparu",
    de: "Das Rätsel um den verschwundenen Kaufmann",
    es: "El misterio del mercader desaparecido",
    it: "Il mistero del mercante scomparso",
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
    en: "The Broken Time Machine",
    nl: "De kapotte Tijdmachine",
    fr: "La Machine temporelle en panne",
    de: "Die kaputte Zeitmaschine",
  },
  "london-adult": {
    en: "The Canary Trap",
    nl: "De Kanarieval",
    fr: "Le Piège du Canari",
    de: "Die Kanarienfalle",
  },
  "rome-kids": {
    en: "The Stone Parade",
    nl: "De Stenen Parade",
    fr: "La Parade de Pierre",
    de: "Die Steinparade",
    es: "El Desfile de Piedra",
    it: "La Parata di Pietra",
  },
  "rome-adult": {
    en: "Rome 1676 — The Passetto Protocol",
    nl: "Rome 1676 — Het Passetto-Protocol",
    fr: "Rome 1676 — Le Protocole du Passetto",
    de: "Rom 1676 — Das Passetto-Protokoll",
    es: "Roma 1676 — El Protocolo del Passetto",
    it: "Roma 1676 — Il Protocollo del Passetto",
  },
};

const BUNDLE: Record<string, (city: string) => string> = {
  nl: (city) => `Bundel ${city}`,
  en: (city) => `${city} bundle`,
  fr: (city) => `Pack ${city}`,
  de: (city) => `${city}-Paket`,
  es: (city) => `Pack ${city}`,
  it: (city) => `Pacchetto ${city}`,
};

/** The product name to show in a shop language. Falls back to the catalogue name. */
export function productName(slug: string, kind: string, locale: string, catalogName: string, cityName: string): string {
  if (kind === "bundle") return (BUNDLE[locale] ?? BUNDLE.en)(cityName);
  return TITLES[slug]?.[locale] ?? catalogName;
}

/**
 * A bundle's copy names its two games by their English catalogue titles. In another shop
 * language, use the titles printed on that language's files, and drop internal engine labels.
 */
export function localizeBundleCopy(bundleSlug: string, locale: string, text: string): string {
  const city = bundleSlug.replace(/-bundle$/, "");
  let out = text;
  for (const part of ["kids", "adult"]) {
    const titles = TITLES[`${city}-${part}`];
    const from = titles?.en;
    const to = titles?.[locale];
    if (from && to && from !== to) out = out.split(from).join(to);
  }
  return out.replace(/\s*\(Engine 6\.0\)/g, "").replace(/ Engine 6\.0-/g, "-").replace(/ Engine 6\.0\b/g, "");
}
