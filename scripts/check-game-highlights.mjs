// Checks src/content/game-highlights.ts: coverage, lengths and claims the shop never makes.
// Run with: node scripts/check-game-highlights.mjs (Node 22.18+ or 24 reads the .ts file directly).
import { GAME_HIGHLIGHTS } from "../src/content/game-highlights.ts";

const CITIES = ["bruges", "amsterdam", "paris", "new-york", "london", "rome", "barcelona", "venice", "edinburgh", "prague", "florence", "berlin", "porto"];
const KINDS = ["kids", "adult", "bundle"];
const LOCALES = ["nl", "en", "fr", "de"];

const word = (list) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${list})(?![\\p{L}\\p{N}])`, "iu");
const FORBIDDEN = [
  // AI and "hand-drawn"
  /(?<![\p{L}\p{N}])(?:AI|KI|IA)(?![\p{L}\p{N}])/u,
  word("chatgpt|artificial intelligence|artificiële intelligentie|kunstmatige intelligentie|künstliche intelligenz|intelligence artificielle"),
  word("hand[- ]?drawn|handgetekende?|handgezeichnete?[nrs]?|dessinée?s? à la main"),
  // walked, tested, verified
  word("(?:walk|field|road|play)?[- ]?tested|we walked|walked by|getest|nagewandeld|voorgewandeld|getestet|abgelaufen|testée?s?|verified|geverifieerd|verifiziert|vérifiée?s?"),
  // reviews, ratings, awards, counts of customers
  word("customer reviews?|\\d+ reviews?|ratings?|beoordelingen|klantbeoordeling(?:en)?|kundenbewertung(?:en)?|bewertungen|avis clients?|\\d+ avis|award[- ]winning|bekroonde?|preisgekrönte?[nrs]?|primée?s?|best[- ]?sell(?:er|ing)|\\d+[.,]?\\d* (?:happy )?(?:customers|klanten|kunden|clients)"),
  word("[1-5](?:[.,]\\d)?[ -](?:stars?|sterren|sterne|étoiles)"),
];

const errors = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);
const slugs = [...CITIES.flatMap((city) => KINDS.map((kind) => `${city}-${kind}`)), "lisbon-adult", "lisbon-bundle"];
const seen = new Map();
let entries = 0;

for (const slug of Object.keys(GAME_HIGHLIGHTS)) if (!slugs.includes(slug)) fail(slug, "unknown game");

for (const slug of slugs) {
  for (const locale of LOCALES) {
    const where = `${slug}/${locale}`;
    const entry = GAME_HIGHLIGHTS[slug]?.[locale];
    if (!entry) {
      fail(where, "missing");
      continue;
    }
    entries += 1;
    const { missionHook, whoIsItFor, whatYouWillSee, whatToExpect, metaDescriptionSuggestion: meta } = entry;
    const texts = [missionHook, whoIsItFor, meta, ...whatToExpect, ...whatYouWillSee.flatMap((place) => [place.name, place.note])];
    if (texts.some((text) => typeof text !== "string" || !text.trim())) fail(where, "empty field");
    if (whatYouWillSee.length < 4 || whatYouWillSee.length > 6) fail(where, `${whatYouWillSee.length} landmarks, expected 4–6`);
    if (whatToExpect.length < 4 || whatToExpect.length > 5) fail(where, `${whatToExpect.length} expectations, expected 4–5`);
    if (meta.length < 120 || meta.length > 155) fail(where, `meta description is ${meta.length} characters, expected 120–155`);
    if (seen.has(meta)) fail(where, `same meta description as ${seen.get(meta)}`);
    seen.set(meta, where);
    for (const text of texts) {
      for (const pattern of FORBIDDEN) {
        const hit = pattern.exec(text ?? "");
        if (hit) fail(where, `forbidden claim "${hit[0]}" in "${text}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} error(s) in ${entries} entries`);
  process.exit(1);
}
console.log(`game highlights: ${slugs.length} games × ${LOCALES.length} languages = ${entries} entries, 0 errors`);
