import assert from "node:assert/strict";
import { test } from "node:test";
import { productName } from "./product-names";

test("games carry the title printed on the files of that language", () => {
  assert.equal(productName("bruges-kids", "kids", "nl", "The Secret of the Golden Dragon", "Brugge"), "Het geheim van de Gouden Draak");
  assert.equal(productName("rome-adult", "adult", "de", "The Broken Medallion", "Rom"), "Das zerbrochene Medaillon");
  assert.equal(productName("bruges-kids", "kids", "en", "The Secret of the Golden Dragon", "Bruges"), "The Secret of the Golden Dragon");
});

test("games with English files only keep the English title", () => {
  assert.equal(productName("paris-kids", "kids", "nl", "The Gargoyle and the Golden Star", "Parijs"), "The Gargoyle and the Golden Star");
});

test("bundles are named in the shop language", () => {
  assert.equal(productName("london-bundle", "bundle", "nl", "London bundle", "Londen"), "Bundel Londen");
  assert.equal(productName("london-bundle", "bundle", "fr", "London bundle", "Londres"), "Pack Londres");
  assert.equal(productName("london-bundle", "bundle", "de", "London bundle", "London"), "London-Paket");
});
