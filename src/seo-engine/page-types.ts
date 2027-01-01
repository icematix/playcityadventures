/** The seven kinds of landing page. The key ends up in SeoPage.type and in import files. */

export const PAGE_TYPES = [
  "city-guide",
  "family-guide",
  "treasure-hunt",
  "adult-experiences",
  "one-day-itinerary",
  "seasonal-guide",
  "special-interest",
] as const;
export type PageType = (typeof PAGE_TYPES)[number];

/** These types can exist more than once per city, so they need a topic such as "christmas" or "rainy-day". */
export const TYPES_WITH_TOPIC: readonly PageType[] = ["seasonal-guide", "special-interest"];

export function isPageType(value: string): value is PageType {
  return (PAGE_TYPES as readonly string[]).includes(value);
}

export function pageKey(citySlug: string, type: PageType, topic = ""): string {
  return topic ? `${citySlug}:${type}:${topic}` : `${citySlug}:${type}`;
}

/** Statuses kept in the database. "todo" (nothing there yet) and "update" can also follow from the data. */
export const STATUSES = ["draft", "review", "approved", "published", "update"] as const;
export type Status = (typeof STATUSES)[number];
export type MatrixStatus = Status | "todo";

export function shownStatus(row: { status: string; liveSlug: string | null; reviewBy: string } | null | undefined, today: string): MatrixStatus {
  if (!row) return "todo";
  if (row.liveSlug && (row.status === "update" || (row.reviewBy && row.reviewBy < today))) return "update";
  return row.status as Status;
}
