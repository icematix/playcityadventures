/** Gift orders: input shape and the send-day rules, without database access. */

export type GiftInput = {
  recipientName: string;
  recipientEmail: string;
  message: string;
  /** UTC midnight of the send day; null sends right after payment. */
  sendOn: Date | null;
};

export const DAY_MS = 24 * 60 * 60 * 1000;

/** Parses a YYYY-MM-DD send day. Today or empty means "right away"; up to a year ahead. */
export function parseGiftSendOn(value: string | undefined, now = new Date()): Date | null | "invalid" {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "invalid";
  const day = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== value) return "invalid";
  // A day of slack for buyers west or east of UTC.
  if (day.getTime() < now.getTime() - 2 * DAY_MS) return "invalid";
  if (day.getTime() > now.getTime() + 366 * DAY_MS) return "invalid";
  return day.getTime() <= now.getTime() ? null : day;
}

export function giftIsDue(sendOn: Date | null, now = new Date()): boolean {
  return !sendOn || sendOn.getTime() <= now.getTime();
}
