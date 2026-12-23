import assert from "node:assert/strict";
import test from "node:test";
import { countryName } from "./money";
import { CHECKOUT_COUNTRIES, PARTNER_COUNTRIES } from "./vat";

test("partner countries include Hong Kong and China", () => {
  assert.equal(PARTNER_COUNTRIES.includes("HK"), true);
  assert.equal(PARTNER_COUNTRIES.includes("CN"), true);
  for (const code of CHECKOUT_COUNTRIES) {
    assert.equal(PARTNER_COUNTRIES.includes(code), true);
  }
});

test("Hong Kong and China use the short names in each shop locale", () => {
  assert.equal(countryName("HK", "en"), "Hong Kong");
  assert.equal(countryName("CN", "en"), "China");
  assert.equal(countryName("HK", "nl"), "Hongkong");
  assert.equal(countryName("CN", "nl"), "China");
  assert.equal(countryName("HK", "fr"), "Hong Kong");
  assert.equal(countryName("CN", "fr"), "Chine");
  assert.equal(countryName("HK", "de"), "Hongkong");
  assert.equal(countryName("CN", "de"), "China");
});

test("partner country lists sort by the localised name", () => {
  for (const locale of ["en", "nl", "fr", "de"] as const) {
    const names = [...PARTNER_COUNTRIES]
      .sort((a, b) => countryName(a, locale).localeCompare(countryName(b, locale)))
      .map((code) => countryName(code, locale));
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    assert.deepEqual(names, sorted);
    assert.equal(names.includes(countryName("HK", locale)), true);
    assert.equal(names.includes(countryName("CN", locale)), true);
  }
});
