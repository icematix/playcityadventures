import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";
import middleware from "../middleware";
import { routing } from "../i18n/routing";
import { legacyCountryRedirectPath } from "./legacy-country-redirect";

const run = (path: string) => middleware(new NextRequest(`https://playcityadventures.com${path}`));

test("legacy country slugs map onto the live ISO destination paths", () => {
  assert.equal(legacyCountryRedirectPath("/en/destinations/czechia/prague"), "/en/destinations/cz/prague");
  assert.equal(legacyCountryRedirectPath("/en/destinations/germany/berlin"), "/en/destinations/de/berlin");
  assert.equal(legacyCountryRedirectPath("/nl/destinations/czechia"), "/nl/destinations/cz");
  assert.equal(legacyCountryRedirectPath("/de/destinations/germany"), "/de/destinations/de");
  assert.equal(legacyCountryRedirectPath("/fr/destinations/portugal/porto"), "/fr/destinations/pt/porto");
  assert.equal(legacyCountryRedirectPath("/destinations/czech-republic/prague"), "/destinations/cz/prague");
  assert.equal(legacyCountryRedirectPath("/en/destinations/cz/prague"), null);
  assert.equal(legacyCountryRedirectPath("/en/destinations/belgium/bruges"), null);
});

test("legacy country redirects are permanent HTTP 301 in every shop language", () => {
  const cases = [
    ["/en/destinations/czechia/prague", "/en/destinations/cz/prague"],
    ["/en/destinations/germany/berlin", "/en/destinations/de/berlin"],
    ["/nl/destinations/czechia/prague", "/nl/destinations/cz/prague"],
    ["/fr/destinations/germany/berlin", "/fr/destinations/de/berlin"],
    ["/de/destinations/czechia", "/de/destinations/cz"],
    ["/nl/destinations/germany", "/nl/destinations/de"],
    ["/fr/destinations/czechia", "/fr/destinations/cz"],
    ["/de/destinations/germany/berlin", "/de/destinations/de/berlin"],
  ] as const;
  for (const [from, to] of cases) {
    const response = run(from);
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get("location"), `https://playcityadventures.com${to}`, from);
  }
});

test("canonical pages do not emit a conflicting hreflang Link header", () => {
  assert.equal(routing.alternateLinks, false);
  for (const path of ["/en", "/nl/adventures/bruges-kids", "/en/destinations/cz/prague", "/de/adventures/berlin-bundle"]) {
    const response = run(path);
    const link = response.headers.get("link") ?? "";
    assert.equal(link.includes("hreflang"), false, path);
    assert.equal(link.includes('rel="alternate"'), false, path);
  }
});
