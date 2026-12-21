import assert from "node:assert/strict";
import test from "node:test";
import { formatIban, isValidBic, isValidIban, normalizeIban } from "./iban";

test("valid IBANs pass, typing errors fail", () => {
  assert.equal(isValidIban("BE71 0961 2345 6769"), true);
  assert.equal(isValidIban("nl91abna0417164300"), true);
  assert.equal(isValidIban("DE89 3704 0044 0532 0130 00"), true);
  assert.equal(isValidIban("BE71 0961 2345 6768"), false);
  assert.equal(isValidIban("BE71"), false);
  assert.equal(isValidIban(""), false);
});

test("IBANs are stored compact and shown in groups of four", () => {
  assert.equal(normalizeIban(" be71 0961.2345-6769 "), "BE71096123456769");
  assert.equal(formatIban("BE71096123456769"), "BE71 0961 2345 6769");
});

test("BIC has 8 or 11 characters", () => {
  assert.equal(isValidBic("GEBABEBB"), true);
  assert.equal(isValidBic("gkcc be bb"), true);
  assert.equal(isValidBic("DEUTDEFF500"), true);
  assert.equal(isValidBic("GEBA"), false);
});
