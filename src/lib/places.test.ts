import assert from "node:assert/strict";
import test from "node:test";
import { countryName } from "./money";
import { countryCodeFromSlug, countrySlug, destinationPath } from "./places";

test("live D1 country codes keep the published destination slugs", () => {
  assert.equal(countrySlug("IT"), "italy");
  assert.equal(countrySlug("CZ"), "cz");
  assert.equal(countrySlug("DE"), "de");
  assert.equal(countrySlug("PT"), "pt");
  assert.equal(destinationPath("CZ", "prague"), "/destinations/cz/prague");
  assert.equal(destinationPath("DE", "berlin"), "/destinations/de/berlin");
  assert.equal(destinationPath("PT", "porto"), "/destinations/pt/porto");
  assert.equal(destinationPath("IT", "florence"), "/destinations/italy/florence");
});

test("country pages resolve D1 slugs and readable aliases", () => {
  assert.equal(countryCodeFromSlug("italy"), "IT");
  assert.equal(countryCodeFromSlug("cz"), "CZ");
  assert.equal(countryCodeFromSlug("de"), "DE");
  assert.equal(countryCodeFromSlug("pt"), "PT");
  assert.equal(countryCodeFromSlug("czechia"), "CZ");
  assert.equal(countryCodeFromSlug("germany"), "DE");
  assert.equal(countryCodeFromSlug("portugal"), "PT");
  assert.equal(countryCodeFromSlug("at"), "AT");
  assert.equal(countryCodeFromSlug("not-a-country"), null);
});

test("country names are localised for the newer D1 countries", () => {
  assert.equal(countryName("CZ", "en"), "Czechia");
  assert.equal(countryName("CZ", "nl"), "Tsjechië");
  assert.equal(countryName("CZ", "fr"), "Tchéquie");
  assert.equal(countryName("CZ", "de"), "Tschechien");
  assert.equal(countryName("DE", "en"), "Germany");
  assert.equal(countryName("DE", "nl"), "Duitsland");
  assert.equal(countryName("DE", "fr"), "Allemagne");
  assert.equal(countryName("DE", "de"), "Deutschland");
  assert.equal(countryName("PT", "en"), "Portugal");
  assert.equal(countryName("PT", "nl"), "Portugal");
  assert.equal(countryName("PT", "fr"), "Portugal");
  assert.equal(countryName("PT", "de"), "Portugal");
  assert.equal(countryName("IT", "en"), "Italy");
  assert.equal(countryName("IT", "nl"), "Italië");
  assert.equal(countryName("IT", "fr"), "Italie");
  assert.equal(countryName("IT", "de"), "Italien");
  assert.equal(countryName("cz", "en"), "Czechia");
});
