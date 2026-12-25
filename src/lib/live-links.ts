import { countryCodeFromSlug } from "./places";

export type LiveCatalog = { products: ReadonlySet<string>; cities: ReadonlySet<string>; countries: ReadonlySet<string> };

/**
 * Article text links to games and cities that can be offline for a while. Those links become plain
 * text until the game or city is published again; every other link stays as it is.
 */
export function unlinkOffline(html: string, live: LiveCatalog): string {
  return html.replace(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (link, href: string, text: string) => {
    const path = href.replace(/^https?:\/\/(?:www\.)?playcityadventures\.com/, "").replace(/[?#].*$/, "");
    const game = /^\/[a-z]{2}\/adventures\/([^/]+)\/?$/.exec(path);
    if (game) return live.products.has(game[1]) ? link : text;
    const place = /^\/[a-z]{2}\/destinations\/([^/]+)(?:\/([^/]+))?\/?$/.exec(path);
    if (!place) return link;
    if (place[2]) return live.cities.has(place[2]) ? link : text;
    const code = countryCodeFromSlug(place[1]);
    return (code ? live.countries.has(code) : live.cities.has(place[1])) ? link : text;
  });
}
