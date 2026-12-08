import assert from "node:assert/strict";
import test from "node:test";
import { commissionOnNet, DEFAULT_COMMISSION_BPS } from "./finance";
import {
  discountGross,
  interpretGuestCode,
  normaliseGuestCode,
  suggestGuestCode,
  summariseGuestCode,
} from "./guest-code";
import { splitBelgianGross } from "./vat";

test("€19.95 with a 15% guest code is €16.96, then VAT, net, and 30% commission", () => {
  const shelf = 1995;
  const grossCents = discountGross(shelf, 1500);
  const { netCents, vatCents } = splitBelgianGross(grossCents);
  const commissionCents = commissionOnNet(netCents, DEFAULT_COMMISSION_BPS);
  assert.equal(grossCents, 1696);
  assert.equal(vatCents, 294);
  assert.equal(netCents, 1402);
  assert.equal(netCents + vatCents, grossCents);
  assert.equal(commissionCents, 421);
  assert.equal(discountGross(discountGross(shelf, 1500), 1500) < grossCents, true);
});

test("a guest code is uppercase and built from the city and the property name", () => {
  assert.equal(normaliseGuestCode(" brugge-blackswan15 "), "BRUGGE-BLACKSWAN15");
  assert.equal(suggestGuestCode("Brugge", "Black Swan", 15), "BRUGGE-BLACKSWAN15");
  assert.equal(suggestGuestCode("Brugge", "Black Swan", 15), normaliseGuestCode("brugge-blackswan15"));
});

test("an unknown code is invalid, an inactive code is inactive, and a live code wins once", () => {
  const partner = {
    id: "p1",
    status: "active",
    guestCode: "BRUGGE-BLACKSWAN15",
    guestCodeActive: true,
    guestDiscountBps: 1500,
  };
  assert.deepEqual(interpretGuestCode("  ", partner), { ok: true, empty: true });
  assert.deepEqual(interpretGuestCode("nope", null), { ok: false, error: "invalid_code" });
  assert.deepEqual(interpretGuestCode("brugge-blackswan15", partner).ok, true);
  const live = interpretGuestCode("BRUGGE-BLACKSWAN15", partner);
  assert.equal(live.ok && !live.empty && live.discountBps, 1500);
  assert.deepEqual(interpretGuestCode("BRUGGE-BLACKSWAN15", { ...partner, guestCodeActive: false }), {
    ok: false,
    error: "inactive_code",
  });
  assert.deepEqual(interpretGuestCode("BRUGGE-BLACKSWAN15", { ...partner, status: "suspended" }), {
    ok: false,
    error: "inactive_code",
  });
});

test("code stats count uses, paid orders, and money after the discount", () => {
  const summary = summariseGuestCode(
    [
      {
        status: "paid",
        isTest: false,
        grossCents: 1696,
        netCents: 1402,
        discountCode: "BRUGGE-BLACKSWAN15",
        commissionCents: 421,
      },
      {
        status: "pending",
        isTest: false,
        grossCents: 1696,
        netCents: 1402,
        discountCode: "BRUGGE-BLACKSWAN15",
        commissionCents: 0,
      },
      {
        status: "paid",
        isTest: true,
        grossCents: 1696,
        netCents: 1402,
        discountCode: "BRUGGE-BLACKSWAN15",
        commissionCents: 421,
      },
      {
        status: "paid",
        isTest: false,
        grossCents: 1995,
        netCents: 1649,
        discountCode: "",
        commissionCents: 495,
      },
    ],
    "BRUGGE-BLACKSWAN15",
  );
  assert.equal(summary.uses, 3);
  assert.equal(summary.orders, 1);
  assert.equal(summary.grossCents, 1696);
  assert.equal(summary.netCents, 1402);
  assert.equal(summary.commissionCents, 421);
});
