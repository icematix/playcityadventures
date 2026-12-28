import assert from "node:assert/strict";
import test from "node:test";
import { commissionCentsForSale, commissionOnNet, tierBpsForSale } from "./finance";
import {
  attributedPartnerId,
  buildTrackingUrl,
  generateTrackingCode,
  partnerEarnsCommission,
  sanitizePartnerCode,
  sanitizeTrackingPath,
  shouldCreateCommission,
  trackingPlaceholderEmail,
} from "./tracking";

test("commissionBps 0 yields no commission and still attributes the order", () => {
  const tracking = { id: "p-track", status: "active", email: "tracking+trk-blog@playcityadventures.invalid", commissionBps: 0 };
  assert.equal(partnerEarnsCommission(tracking), false);
  assert.equal(attributedPartnerId(tracking), "p-track");
  assert.equal(shouldCreateCommission(tracking, "buyer@example.com"), false);
  assert.equal(commissionCentsForSale({ partnerCommissionBps: tracking.commissionBps, netCents: 1649, salesBefore: 0 }), 0);
});

test("commission partners still accrue at the monthly tier, and a partner buying with its own code earns nothing", () => {
  const hotel = { id: "p-hotel", status: "active", email: "hotel@example.com", commissionBps: 3000 };
  assert.equal(shouldCreateCommission(hotel, "guest@example.com"), true);
  assert.equal(shouldCreateCommission(hotel, "hotel@example.com"), false);
  assert.equal(commissionOnNet(1649, tierBpsForSale(1)), 330);
});

test("partner codes sanitize to uppercase alphanumeric plus hyphens", () => {
  assert.equal(sanitizePartnerCode(" fb-reizen "), "FB-REIZEN");
  assert.equal(sanitizePartnerCode("Blog Wegwijs!"), "BLOG-WEGWIJS");
  assert.equal(sanitizePartnerCode("TRK-AB12"), "TRK-AB12");
  assert.equal(sanitizePartnerCode("x"), null);
  assert.equal(sanitizePartnerCode("this-code-is-far-too-long-for-ref"), null);
  assert.equal(generateTrackingCode("ab12zz"), "TRK-AB12");
  assert.equal(trackingPlaceholderEmail("FB-REIZEN"), "tracking+fb-reizen@playcityadventures.invalid");
});

test("tracking link builder writes ref, utm_source and utm_medium", () => {
  const url = buildTrackingUrl({
    locale: "nl",
    path: "/",
    code: "fb-reizen",
    channel: "facebook",
  });
  assert.equal(
    url,
    "https://playcityadventures.com/nl?ref=FB-REIZEN&utm_source=fb-reizen&utm_medium=facebook",
  );
  const game = buildTrackingUrl({
    locale: "en",
    path: "/adventures/bruges-kids",
    code: "TRK-AB12",
    channel: "blog",
  });
  assert.equal(
    game,
    "https://playcityadventures.com/en/adventures/bruges-kids?ref=TRK-AB12&utm_source=trk-ab12&utm_medium=blog",
  );
  assert.equal(sanitizeTrackingPath("https://playcityadventures.com/fr/adventures/paris-kids"), "/adventures/paris-kids");
  assert.equal(sanitizeTrackingPath("/nl"), "/");
  assert.equal(sanitizeTrackingPath("javascript:alert(1)"), "/");
});
