import assert from "node:assert/strict";
import test from "node:test";
import { acceptanceExample, commissionCentsForSale, commissionOnNet, nextTier, reversalAmount, tierBpsForSale } from "./finance";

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

test("commission steps per month: 20% to sale 9, 25% from sale 10, 30% from sale 25", () => {
  assert.equal(tierBpsForSale(1), 2000);
  assert.equal(tierBpsForSale(9), 2000);
  assert.equal(tierBpsForSale(10), 2500);
  assert.equal(tierBpsForSale(24), 2500);
  assert.equal(tierBpsForSale(25), 3000);
  assert.equal(tierBpsForSale(200), 3000);
  assert.deepEqual(nextTier(0), { bps: 2500, salesLeft: 9 });
  assert.deepEqual(nextTier(9), { bps: 3000, salesLeft: 15 });
  assert.equal(nextTier(24), null);
});

test("a 0% tracking partner earns no commission on a sale", () => {
  assert.equal(commissionOnNet(1649, 0), 0);
  assert.equal(commissionCentsForSale({ partnerCommissionBps: 0, netCents: 1649, salesBefore: 0 }), 0);
  assert.equal(commissionCentsForSale({ partnerCommissionBps: 3000, netCents: 1649, salesBefore: 0 }), 330);
});
