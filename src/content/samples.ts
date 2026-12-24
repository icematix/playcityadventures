// Free sample pages: public/samples/<city>-kids-<lang>.pdf, an intro page plus one real
// page from the kids' game (stop 1, the same page the gallery already shows).
export const SAMPLE_SETS: Record<string, readonly string[]> = {
  amsterdam: ["de", "en", "fr", "nl"],
  barcelona: ["en"],
  bruges: ["de", "en", "fr", "nl"],
  london: ["de", "en", "fr", "nl"],
  "new-york": ["de", "en", "fr", "nl"],
  paris: ["de", "en", "fr", "nl"],
  rome: ["de", "en", "fr", "nl"],
  venice: ["en"],
  edinburgh: ["en"],
  prague: ["en"],
};

/** The sample for a city in the shop language, else English; null when the city has none. */
export function sampleFor(citySlug: string, locale: string): { href: string; lang: string } | null {
  const langs = SAMPLE_SETS[citySlug];
  if (!langs) return null;
  const lang = langs.includes(locale) ? locale : langs.includes("en") ? "en" : langs[0];
  return { href: `/samples/${citySlug}-kids-${lang}.pdf`, lang };
}
