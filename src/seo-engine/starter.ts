/** The skeleton of a guide made by hand in the admin. It has the shape of a guide, and the quality check says what is missing. */
import type { GuideLocale } from "./locales";
import { guideDocumentSchema, type GuideDocument } from "./schema";

export function starterDocument(input: { slug: string; h1: string; locale: GuideLocale }): GuideDocument {
  const row = { label: "…", value: "…" };
  return guideDocumentSchema.parse({
    slug: input.slug,
    metaTitle: input.h1.slice(0, 70),
    metaDescription: "…",
    h1: input.h1,
    intro: "…",
    summary: [row, row, row],
    sections: ["1", "2", "3"].map((id) => ({ id: `part-${id}`, heading: "…", blocks: [{ type: "text", text: "…" }] })),
  });
}
