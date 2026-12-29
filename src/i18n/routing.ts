import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nl", "en", "fr", "de", "es", "it"],
  defaultLocale: "nl",
  localePrefix: "always",
  // HTML metadata and the sitemap already emit hreflang. The middleware Link
  // header pointed x-default at unprefixed URLs that redirect.
  alternateLinks: false,
});
