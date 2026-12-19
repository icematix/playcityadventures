import { destinations } from "../../prisma/games";
import { destinationSummaries } from "../../prisma/translations";

const SOURCE_NOTE: Record<string, string> = {
  nl: "Brontekst Engels.",
  fr: "Texte source en anglais.",
  de: "Quelltext auf Englisch.",
};

/** Destination intro from the catalog sources, in the same way the seed writes D1. */
export function catalogDestinationSummary(slug: string, locale: string): { text: string; english: boolean } | null {
  const destination = destinations.find((city) => city.slug === slug);
  if (!destination) return null;
  const texts = { ...destinationSummaries[slug], ...destination.summary };
  const direct = texts[locale as "en" | "nl" | "fr" | "de"];
  if (direct) return { text: direct, english: false };
  const note = SOURCE_NOTE[locale];
  return { text: note ? `${destination.summary.en} (${note})` : destination.summary.en, english: Boolean(note) };
}
