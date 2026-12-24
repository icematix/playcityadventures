import { destinations, products, SHELF_CENTS } from "../../prisma/games";
import { destinationPath } from "@/lib/places";

const SITE = "https://playcityadventures.com";

function euros(cents: number): string {
  return `€${(cents / 100).toFixed(2)}`;
}

function languageNote(slug: string): string {
  const locales = [...new Set(products.filter((item) => item.destinationSlug === slug).flatMap((item) => item.fileLocales))];
  if (locales.length === 1 && locales[0] === "en") return "game files English-only";
  return "game files EN/NL/FR/DE";
}

/** Plain-text summary of City Adventures for AI crawlers and other automated readers. */
export function llmsTxt(): string {
  const cityLines = destinations.map((city) => {
    const path = destinationPath(city.countryCode, city.slug);
    return `- ${city.name.en}: ${SITE}/en${path} (${languageNote(city.slug)})`;
  });

  return [
    "# City Adventures",
    "",
    "> Self-guided printable city games from City Adventures (https://playcityadventures.com). Pick a city, download the files, and walk the route on paper or on your phone.",
    "",
    "City Adventures sells downloadable walking games. Kids games are for ages 6–12 with an adult. Adult games are for ages 16 and up. One purchase is for one group. Files are ready instantly after payment. Play on paper or on a phone.",
    "",
    "## Cities",
    "",
    ...cityLines,
    "",
    "Bruges, Amsterdam, Paris, New York, London and Rome game files are available in English, Dutch, French and German. Barcelona, Venice, Edinburgh and Prague game files are English-only.",
    "",
    "## Pricing",
    "",
    `- Kids games (ages 6–12 with an adult): ${euros(SHELF_CENTS.kids)}`,
    `- Adult games (ages 16+): ${euros(SHELF_CENTS.adult)}`,
    `- Family bundle (kids game + adult game): ${euros(SHELF_CENTS.bundle)}`,
    "",
    "Prices are the same in every city. Instant download. One purchase per group.",
    "",
    "## Key pages",
    "",
    `- Destinations: ${SITE}/en/destinations`,
    `- Adventures: ${SITE}/en/adventures`,
    `- How it works: ${SITE}/en/how-it-works`,
    `- FAQ: ${SITE}/en/faq`,
    `- Blog: ${SITE}/en/blog`,
    `- Partners (hotels and hosts): ${SITE}/en/partners`,
    `- About: ${SITE}/en/about`,
    "",
    "## Games",
    "",
    ...products
      .filter((item) => item.kind !== "bundle")
      .map((item) => `- ${item.name} (${item.destinationSlug}, ${item.kind}): ${SITE}/en/adventures/${item.slug}`),
    "",
  ].join("\n");
}
