/**
 * The one switch of the SEO Engine. Off (the default) means: no guide pages, no admin section,
 * no sitemap entries, no tracking and not a single query on the Seo* tables.
 * Set SEO_ENGINE_ENABLED=true on the Worker (or in .env) to switch the module on.
 */
export function seoEngineEnabled(): boolean {
  return process.env.SEO_ENGINE_ENABLED === "true";
}
