import assert from "node:assert/strict";
import test from "node:test";
import { destinations, eurCentsFromUsdCents, products } from "../../prisma/games";

test("six cities, Bruges first", () => {
  assert.deepEqual(
    destinations.map((city) => city.slug),
    ["bruges", "amsterdam", "paris", "new-york", "london", "rome"],
  );
  assert.deepEqual(
    destinations.map((city) => city.countryCode),
    ["BE", "NL", "FR", "US", "GB", "IT"],
  );
});

test("euro shelf price is the assumed USD conversion", () => {
  assert.equal(eurCentsFromUsdCents(995), 915);
  assert.equal(eurCentsFromUsdCents(1495), 1375);
  assert.equal(eurCentsFromUsdCents(1995), 1835);
  for (const product of products) {
    assert.ok([995, 1495, 1995].includes(product.priceUsdCents));
    assert.equal(product.facts.toLowerCase().includes("walked"), false);
    assert.equal(product.summary.en.toLowerCase().includes("walked"), false);
  }
});

test("Bruges has two reported listings and no bundle", () => {
  const bruges = products.filter((product) => product.destinationSlug === "bruges");
  assert.deepEqual(
    bruges.map((product) => product.kind),
    ["kids", "adult"],
  );
  assert.equal(bruges[0]?.listings[0]?.etsyListingId, "4626791603");
  assert.equal(bruges[0]?.listings[0]?.idStatus, "reported");
  assert.equal(bruges[1]?.listings[0]?.etsyListingId, "4626801882");
  assert.equal(bruges[1]?.listings[0]?.idStatus, "reported");
  assert.deepEqual(bruges[0]?.fileLocales, ["en"]);
});

test("bundles do not invent a combined distance", () => {
  for (const product of products.filter((item) => item.kind === "bundle")) {
    assert.equal(product.distanceKm, 0);
    assert.equal(product.routeFrom, "not stated");
  }
});
