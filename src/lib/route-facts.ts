/**
 * The catalogue's free text ("12 stops · about 1.8 km · 60–90 minutes. …") repeats the stop count and
 * distance of the product record, and can fall behind it. Pages show those numbers from the record;
 * this returns only the rest (duration, remarks), and nothing at all when the text describes another route.
 */
export type RouteExtras = { duration: string | null; notes: string[] };

const NONE: RouteExtras = { duration: null, notes: [] };
const DURATION = /\d.*(?:minut|minuten|\buur\b|hours?\b|\bheures?\b|\d\s*h\b|stunden?\b)/i;
const PLAYERS = /\b(?:players?|spelers?|joueurs?|personen|spieler\w*)\b/i;

const firstNumber = (text: string) => {
  const match = /\d+(?:[.,]\d+)?/.exec(text);
  return match ? Number(match[0].replace(",", ".")) : null;
};

export function routeExtras(detail: string, product: { stops: number; distanceKm: number }): RouteExtras {
  const [stops, distance, ...rest] = detail.split(/\s+·\s+/);
  if (!stops || !distance || rest.length === 0 || !/\bkm\b/.test(distance)) return NONE;
  const km = firstNumber(distance);
  if (firstNumber(stops) !== product.stops || km === null || Math.abs(km - product.distanceKm) > 0.051) return NONE;

  const sentences = rest
    .join(" · ")
    .split(/(?<=\.)\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  const duration = sentences[0] && DURATION.test(sentences[0]) ? sentences.shift()!.replace(/\.$/, "") : null;
  // The number of players has its own row on the page.
  return { duration, notes: sentences.filter((sentence) => !PLAYERS.test(sentence)) };
}
