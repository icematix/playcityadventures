import assert from "node:assert/strict";
import test from "node:test";
import { staticDestination, staticDestinations, staticProduct, staticProducts } from "./catalog-static";

test("static catalog fallback still lists the seeded cities when the database is unavailable", () => {
  const cities = staticDestinations("en");
  assert.equal(cities.length, 10);
  assert.equal(cities[0]?.slug, "bruges");
  assert.equal(cities.every((city) => city.status === "ready" && city.productCount > 0), true);
  assert.equal(staticDestination("bruges", "nl")?.name, "Brugge");
  assert.equal(staticDestination("lisbon", "nl")?.name, "Lissabon");
  assert.equal(staticDestination("prague", "en"), null);
});

test("static catalog fallback still lists published games", () => {
  const items = staticProducts("en");
  assert.equal(items.length, 30);
  assert.equal(staticProduct("bruges-kids", "en")?.destinationSlug, "bruges");
  assert.equal(staticProduct("lisbon-kids", "en")?.destinationSlug, "lisbon");
  assert.equal(staticProduct("lisbon-adult", "en")?.destinationSlug, "lisbon");
  assert.equal(staticProduct("lisbon-bundle", "en")?.destinationSlug, "lisbon");
  assert.equal(staticProduct("missing-game", "en"), null);
});
