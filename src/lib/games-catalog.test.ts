import assert from "node:assert/strict";
import test from "node:test";
import { destinations, products, SHELF_CENTS } from "../../prisma/games";

test("static seed catalog lists the original nine cities, Bruges first", () => {
  assert.deepEqual(
    destinations.map((city) => city.slug),
    ["bruges", "amsterdam", "paris", "new-york", "london", "rome", "barcelona", "venice", "edinburgh"],
  );
  assert.deepEqual(
    destinations.map((city) => city.countryCode),
    ["BE", "NL", "FR", "US", "GB", "IT", "ES", "IT", "GB"],
  );
});

test("shelf prices are the round Belgian amounts", () => {
  assert.deepEqual(SHELF_CENTS, { kids: 995, adult: 1495, bundle: 1995 });
  for (const product of products) {
    assert.equal(SHELF_CENTS[product.kind] > 0, true);
    assert.equal(product.facts.toLowerCase().includes("walked"), false);
    assert.equal(product.summary.en.toLowerCase().includes("walked"), false);
  }
});

test("Bruges listings are confirmed across all 6 languages (kids, adult, bundle)", () => {
  const bruges = products.filter((product) => product.destinationSlug === "bruges");
  assert.deepEqual(
    bruges.map((product) => product.kind),
    ["kids", "adult", "bundle"],
  );
  assert.equal(bruges[0]?.listings[0]?.etsyListingId, "4626791603");
  assert.equal(bruges[0]?.listings[0]?.idStatus, "verified");
  assert.equal(bruges[1]?.listings[0]?.etsyListingId, "4626801882");
  assert.equal(bruges[1]?.listings[0]?.idStatus, "verified");
  assert.deepEqual(bruges[0]?.fileLocales, ["nl", "en", "fr", "de", "es", "it"]);
  assert.deepEqual(bruges[1]?.fileLocales, ["nl", "en", "fr", "de", "es", "it"]);
  assert.deepEqual(bruges[2]?.fileLocales, ["nl", "en", "fr", "de", "es", "it"]);
});

test("bundles do not invent a combined distance", () => {
  for (const product of products.filter((item) => item.kind === "bundle")) {
    assert.equal(product.distanceKm, 0);
    assert.equal(product.routeFrom, "not stated");
  }
});
