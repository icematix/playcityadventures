import assert from "node:assert/strict";
import test from "node:test";
import { acceptanceExample, partnerCommissionCents, reversalAmount, settlementAllowed } from "./finance";

test("a configured 30% rate on €19.95 is commission on the tax-exclusive amount", () => {
  const example = acceptanceExample(3000);
  assert.equal(example.grossCents, 1995);
  assert.equal(example.netCents + example.vatCents, 1995);
  assert.equal(example.vatCents, 346);
  assert.equal(example.netCents, 1649);
  assert.equal(example.commissionCents, 495);
  assert.equal(example.contributionCents, 1154);
});

test("a partner at 0% or with commission switched off accrues nothing", () => {
  assert.equal(partnerCommissionCents(1649, 0, true), 0);
  assert.equal(partnerCommissionCents(1649, 3000, false), 0);
  assert.equal(partnerCommissionCents(1402, 3000, true), 421);
  assert.equal(settlementAllowed(false, 0, 495), false);
  assert.equal(settlementAllowed(true, 0, 495), false);
  assert.equal(settlementAllowed(true, 3000, 0), false);
  assert.equal(settlementAllowed(true, 3000, 495), true);
});

test("a full refund reverses the whole accrual and a half refund reverses half", () => {
  assert.equal(reversalAmount(495, 1995, 1995), 495);
  assert.equal(reversalAmount(495, 998, 1995), 248);
  assert.equal(reversalAmount(495, 0, 1995), 0);
});
