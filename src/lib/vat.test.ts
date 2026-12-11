import assert from "node:assert/strict";
import test from "node:test";
import {
  priceFromBelgianGross,
  splitBelgianGross,
  vatFormatRecognised,
} from "./vat";

test("Belgian shelf prices stay exact after the VAT split", () => {
  for (const gross of [1895, 1495, 1295, 1250, 995, 895, 1000]) {
    const split = splitBelgianGross(gross);
    assert.equal(split.netCents + split.vatCents, gross);
    const priced = priceFromBelgianGross(gross, "BE");
    assert.equal(priced.grossCents, gross);
    assert.equal(priced.treatment, "standard");
    assert.equal(priced.rateBps, 2100);
  }
});

test("German consumer price uses 19 percent on the Belgian net", () => {
  const priced = priceFromBelgianGross(1895, "DE");
  assert.equal(priced.treatment, "standard");
  assert.equal(priced.rateBps, 1900);
  assert.equal(priced.vatCents, Math.round((priced.netCents * 1900) / 10000));
  assert.equal(priced.grossCents, priced.netCents + priced.vatCents);
});

test("without a VIES check, a VAT number does not remove VAT", () => {
  const priced = priceFromBelgianGross(1895, "DE", "DE123456789");
  assert.equal(priced.treatment, "standard");
  assert.equal(priced.rateBps, 1900);
  assert.equal(priced.vatCents > 0, true);
  assert.equal(priced.vatNumber, "DE123456789");
});

test("a Belgian VAT number does not remove Belgian VAT", () => {
  const priced = priceFromBelgianGross(1895, "BE", "BE0123456789");
  assert.equal(priced.treatment, "standard");
  assert.equal(priced.grossCents, 1895);
});

test("an unrecognised VAT number stays a consumer sale", () => {
  const priced = priceFromBelgianGross(1895, "NL", "not-a-number");
  assert.equal(priced.treatment, "standard");
  assert.equal(priced.vatFormatRecognised, false);
  assert.equal(priced.rateBps, 2100);
});

test("non-EU buyers are not charged EU VAT in this scaffold", () => {
  const priced = priceFromBelgianGross(1895, "US");
  assert.equal(priced.treatment, "non_eu");
  assert.equal(priced.vatCents, 0);
  assert.equal(priced.grossCents, priced.netCents);
});

test("VAT format check requires a country prefix and a plausible length", () => {
  assert.equal(vatFormatRecognised("DE", "DE123456789"), true);
  assert.equal(vatFormatRecognised("DE", "123"), false);
});
