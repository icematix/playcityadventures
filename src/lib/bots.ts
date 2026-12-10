/**
 * Link previews and crawlers open partner links too (WhatsApp, Outlook, Facebook, search engines).
 * They must not count as guest visits.
 */
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|skype|slack|linkedin|embedly|outlook|microsoft office|google-?(?:read|safety)|bingpreview|headlesschrome|lighthouse|curl|wget|python|node-fetch|axios|go-http|java\//i;

export function isBot(userAgent: string | null | undefined): boolean {
  if (!userAgent) return true;
  return BOT.test(userAgent);
}
