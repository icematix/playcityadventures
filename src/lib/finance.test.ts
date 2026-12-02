import assert from "node:assert/strict";
import test from "node:test";
import { acceptanceExample, reversalAmount } from "./finance";

test("€19.95 at 21% VAT yields a 30% commission on the tax-exclusive amount", () => {
  const example = acceptanceExample();
  assert.equal(example.grossCents, 1995);
  assert.equal(example.netCents + example.vatCents, 1995);
  assert.equal(example.vatCents, 346);
  assert.equal(example.netCents, 1649);
  assert.equal(example.commissionCents, 495);
  assert.equal(example.contributionCents, 1154);
});

test("a full refund reverses the whole accrual and a half refund reverses half", () => {
  assert.equal(reversalAmount(495, 1995, 1995), 495);
  assert.equal(reversalAmount(495, 998, 1995), 248);
  assert.equal(reversalAmount(495, 0, 1995), 0);
});
