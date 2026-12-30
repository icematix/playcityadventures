import type { AbstractIntlMessages } from "next-intl";

/**
 * Keys that client components read on every page: the header, the error page, the city
 * search and the add-to-cart button. Everything else stays on the server, or goes to the
 * browser only on the page that needs it (see ScopedMessages: cart, checkout, orders,
 * admin, partners). Check this list when a client component starts using a new key.
 */
const SHARED_KEYS: Record<string, readonly string[]> = {
  common: ["errorTitle", "errorLead", "retry"],
  nav: ["adults", "blog", "cart", "close", "currency", "destinations", "families", "hosts", "how", "kids", "language", "menu", "myAdventures", "settings"],
  product: ["add", "age68", "age68Hint", "age912", "age912Hint", "ageFormatNote", "chooseAge", "chooseGameLanguage", "fileLanguage", "fileNote", "inCart", "viewCart"],
  home: ["searchLabel", "searchPlaceholder", "searchType"],
};

function pick(source: unknown, keys: readonly string[]): AbstractIntlMessages | undefined {
  if (!source || typeof source !== "object") return undefined;
  const from = source as Record<string, AbstractIntlMessages[string]>;
  const out: AbstractIntlMessages = {};
  for (const key of keys) if (from[key] !== undefined) out[key] = from[key];
  return out;
}

/**
 * The part of the messages that goes to the browser: the shared keys plus whole
 * namespaces a section asks for with `extra`.
 */
export function clientMessages(messages: AbstractIntlMessages, extra: string[] = []): AbstractIntlMessages {
  const picked: AbstractIntlMessages = {};
  for (const [namespace, keys] of Object.entries(SHARED_KEYS)) {
    const part = pick(messages[namespace], keys);
    if (part) picked[namespace] = part;
  }
  for (const key of extra) {
    if (messages[key] !== undefined) picked[key] = messages[key];
  }
  return picked;
}
