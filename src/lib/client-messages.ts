import type { AbstractIntlMessages } from "next-intl";

/** Namespaces that client components read on every public page. */
const SHARED = ["common", "nav", "product", "cart", "checkout", "simulate", "order"] as const;

/**
 * The part of the messages that goes to the browser. Server components read the
 * full set themselves, so admin, partner, mail and SEO texts stay on the server
 * unless a page asks for them with `extra`.
 */
export function clientMessages(messages: AbstractIntlMessages, extra: string[] = []): AbstractIntlMessages {
  const picked: AbstractIntlMessages = {};
  for (const key of [...SHARED, ...extra]) {
    if (messages[key] !== undefined) picked[key] = messages[key];
  }
  const home = messages.home as Record<string, unknown> | undefined;
  if (home) picked.home = { searchLabel: home.searchLabel, searchPlaceholder: home.searchPlaceholder } as AbstractIntlMessages;
  return picked;
}
