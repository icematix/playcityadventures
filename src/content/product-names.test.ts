import assert from "node:assert/strict";
import { test } from "node:test";
import { localizeBundleCopy, productName } from "./product-names";

test("games carry the title printed on the files of that language", () => {
  assert.equal(productName("bruges-kids", "kids", "nl", "The Secret of the Golden Dragon", "Brugge"), "Het geheim van de Gouden Draak");
  assert.equal(productName("rome-adult", "adult", "de", "The Broken Medallion", "Rom"), "Das zerbrochene Medaillon");
  assert.equal(productName("bruges-kids", "kids", "en", "The Secret of the Golden Dragon", "Bruges"), "The Secret of the Golden Dragon");
});

test("Amsterdam, Paris and New York carry their localized titles", () => {
  assert.equal(productName("paris-kids", "kids", "nl", "The Gargoyle and the Golden Star", "Parijs"), "De waterspuwer en de gouden ster");
  assert.equal(productName("amsterdam-adult", "adult", "fr", "The Pen-Name Society", "Amsterdam"), "La Société des Noms de Plume");
  assert.equal(productName("new-york-kids", "kids", "en", "The Squirrel and the Golden Apple", "New York"), "The Squirrel and the Golden Apple");
});

test("bundles are named in the shop language", () => {
  assert.equal(productName("london-bundle", "bundle", "nl", "London bundle", "Londen"), "Bundel Londen");
  assert.equal(productName("london-bundle", "bundle", "fr", "London bundle", "Londres"), "Pack Londres");
  assert.equal(productName("london-bundle", "bundle", "de", "London bundle", "London"), "London-Paket");
});

test("bundle copy names both games by the titles of that language", () => {
  assert.equal(
    localizeBundleCopy("bruges-bundle", "fr", "The Secret of the Golden Dragon et The Mystery of the Missing Merchant ensemble."),
    "Le secret du dragon d’or et Le mystère du marchand disparu ensemble.",
  );
  assert.equal(localizeBundleCopy("london-bundle", "en", "The Broken Time Machine and The Canary Trap."), "The Broken Time Machine and The Canary Trap.");
  assert.equal(localizeBundleCopy("berlin-bundle", "nl", "The Secret of the Berlin Bears en The Last Transmission."), "The Secret of the Berlin Bears en The Last Transmission.");
});

test("bundle copy drops the internal engine label", () => {
  assert.equal(localizeBundleCopy("amsterdam-bundle", "en", "Both complete Amsterdam Engine 6.0 walking games"), "Both complete Amsterdam walking games");
  assert.equal(localizeBundleCopy("amsterdam-bundle", "nl", "Beide volledige Amsterdam Engine 6.0-wandelspellen"), "Beide volledige Amsterdam-wandelspellen");
  assert.equal(localizeBundleCopy("amsterdam-bundle", "de", "Beide vollständigen Amsterdam-Spiele (Engine 6.0) im Paket"), "Beide vollständigen Amsterdam-Spiele im Paket");
});
