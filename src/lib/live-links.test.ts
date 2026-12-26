import assert from "node:assert/strict";
import { test } from "node:test";
import { unlinkOffline } from "./live-links";

const live = { products: new Set(["bruges-kids"]), cities: new Set(["bruges"]), countries: new Set(["BE"]) };

test("links to offline games, cities and countries become plain text", () => {
  assert.equal(unlinkOffline('<p><a href="/nl/adventures/prague-kids">Creature</a> en <strong>x</strong></p>', live), "<p>Creature en <strong>x</strong></p>");
  assert.equal(unlinkOffline('<a href="/nl/destinations/czechia/prague">Praag</a>', live), "Praag");
  assert.equal(unlinkOffline('<a href="https://playcityadventures.com/en/adventures/prague-adult?x=1" rel="x">A</a>', live), "A");
});

test("live and other links stay", () => {
  for (const html of [
    '<a href="/nl/adventures/bruges-kids">Draak</a>',
    '<a href="/nl/destinations/belgium/bruges">Brugge</a>',
    '<a href="/nl/adventures">Alle</a>',
    '<a href="/nl/blog/prague-with-kids">Blog</a>',
    '<a href="https://example.com/nl/destinations-x">Extern</a>',
  ])
    assert.equal(unlinkOffline(html, live), html);
});
