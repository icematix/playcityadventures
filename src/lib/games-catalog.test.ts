import assert from "node:assert/strict";
import test from "node:test";
import { destinations, products, SHELF_CENTS } from "../../prisma/games";
import {
  fileMatchesAgeGroup,
  GAME_LOCALES,
  isGameLocale,
  LOCALES,
  productRequiresAgeGroup,
} from "./locales";

test("static seed catalog lists all cities including Lisbon, Bruges first", () => {
  assert.deepEqual(
    destinations.map((city) => city.slug),
    ["bruges", "amsterdam", "paris", "new-york", "london", "rome", "barcelona", "venice", "edinburgh", "lisbon"],
  );
  assert.deepEqual(
    destinations.map((city) => city.countryCode),
    ["BE", "NL", "FR", "US", "GB", "IT", "ES", "IT", "GB", "PT"],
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

test("Lisbon Kids supports 7 independent game languages without adding PT as a website UI locale", () => {
  assert.deepEqual(LOCALES, ["nl", "en", "fr", "de", "es", "it"]);
  assert.deepEqual(GAME_LOCALES, ["nl", "en", "fr", "de", "es", "it", "pt"]);
  assert.equal(isGameLocale("pt"), true);

  const lisbonKids = products.find((product) => product.slug === "lisbon-kids");
  assert.ok(lisbonKids);
  assert.equal(lisbonKids.destinationSlug, "lisbon");
  assert.deepEqual(lisbonKids.fileLocales, ["nl", "en", "fr", "de", "es", "it", "pt"]);
  assert.equal(productRequiresAgeGroup("lisbon-kids"), true);
  assert.equal(productRequiresAgeGroup("bruges-kids"), false);

  const romeKids = products.find((product) => product.slug === "rome-kids");
  assert.ok(romeKids, "rome-kids should exist in products");
  assert.equal(romeKids.stops, 12);
  assert.equal(romeKids.distanceKm, 2.8);
  assert.deepEqual(romeKids.fileLocales, ["nl", "en", "fr", "de", "es", "it"]);
  assert.equal(productRequiresAgeGroup("rome-kids"), true);
});

test("ageGroup file entitlement delivers only the 3 matching PDFs when selected and keeps legacy orders untouched", () => {
  const allRoles = [
    "kids-6-8-mobile",
    "kids-6-8-a4-colour",
    "kids-6-8-a4-inksaver",
    "kids-9-12-mobile",
    "kids-9-12-a4-colour",
    "kids-9-12-a4-inksaver",
  ];
  assert.deepEqual(
    allRoles.filter((r) => fileMatchesAgeGroup(r, "6-8")),
    ["kids-6-8-mobile", "kids-6-8-a4-colour", "kids-6-8-a4-inksaver"],
  );
  assert.deepEqual(
    allRoles.filter((r) => fileMatchesAgeGroup(r, "9-12")),
    ["kids-9-12-mobile", "kids-9-12-a4-colour", "kids-9-12-a4-inksaver"],
  );
  assert.equal(allRoles.filter((r) => fileMatchesAgeGroup(r, null)).length, 6);
  assert.equal(allRoles.filter((r) => fileMatchesAgeGroup(r, undefined)).length, 6);

  const lisbonAdult = products.find((product) => product.slug === "lisbon-adult");
  assert.ok(lisbonAdult, "lisbon-adult should exist in products");
  assert.deepEqual(lisbonAdult.fileLocales, ["nl", "en", "fr", "de", "es", "it", "pt"]);
  assert.equal(productRequiresAgeGroup("lisbon-adult"), false);

  const lisbonBundle = products.find((product) => product.slug === "lisbon-bundle");
  assert.ok(lisbonBundle, "lisbon-bundle should exist in products");
  assert.deepEqual(lisbonBundle.fileLocales, ["nl", "en", "fr", "de", "es", "it", "pt"]);
  assert.equal(productRequiresAgeGroup("lisbon-bundle"), true);

  const romeAdult = products.find((product) => product.slug === "rome-adult");
  assert.ok(romeAdult, "rome-adult should exist in products");
  assert.equal(romeAdult.stops, 12);
  assert.equal(romeAdult.distanceKm, 3.4);
  assert.deepEqual(romeAdult.fileLocales, ["nl", "en", "fr", "de", "es", "it"]);
  assert.equal(productRequiresAgeGroup("rome-adult"), false);

  const romeBundle = products.find((product) => product.slug === "rome-bundle");
  assert.ok(romeBundle, "rome-bundle should exist in products");
  assert.equal(romeBundle.stops, 24);
  assert.deepEqual(romeBundle.fileLocales, ["nl", "en", "fr", "de", "es", "it"]);
  assert.equal(productRequiresAgeGroup("rome-bundle"), true);

  const bundleRoles = [...allRoles, "adult-mobile", "adult-a4-colour", "adult-a4-inksaver"];
  assert.equal(bundleRoles.filter((r) => fileMatchesAgeGroup(r, "6-8")).length, 6);
  assert.equal(bundleRoles.filter((r) => fileMatchesAgeGroup(r, "9-12")).length, 6);
});

test("bundles do not invent a combined distance", () => {
  for (const product of products.filter((item) => item.kind === "bundle")) {
    assert.equal(product.distanceKm, 0);
    assert.equal(product.routeFrom, "not stated");
  }
});
