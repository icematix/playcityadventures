import assert from "node:assert/strict";
import test from "node:test";
import {
  checkoutAttributionMetadata,
  deserializeUtm,
  mergeUtm,
  parseUtmFromSearch,
  parseUtmRecord,
  sanitizeUtmValue,
  serializeUtm,
  utmFromCookieHeader,
  utmStripeMetadata,
} from "./utm";

test("UTM sanitizer trims, bounds length and drops invalid values", () => {
  assert.equal(sanitizeUtmValue("  Meta Ads  "), "Meta Ads");
  assert.equal(sanitizeUtmValue(""), null);
  assert.equal(sanitizeUtmValue("   "), null);
  assert.equal(sanitizeUtmValue("ok_campaign-1"), "ok_campaign-1");
  assert.equal(sanitizeUtmValue("<script>"), null);
  assert.equal(sanitizeUtmValue("a".repeat(140))?.length, 100);
  assert.equal(sanitizeUtmValue(12), null);
});

test("UTM parser reads query strings and ignores empty keys", () => {
  const parsed = parseUtmFromSearch("?utm_source=facebook&utm_medium=paid&utm_campaign=bruges&utm_content=hero&utm_term=");
  assert.deepEqual(parsed, {
    utm_source: "facebook",
    utm_medium: "paid",
    utm_campaign: "bruges",
    utm_content: "hero",
  });
  assert.deepEqual(parseUtmFromSearch("city=bruges"), {});
});

test("UTM serialization round-trips a compact object", () => {
  const raw = serializeUtm({ utm_source: "facebook", utm_campaign: "spring", utm_medium: "" });
  assert.equal(raw, JSON.stringify({ utm_source: "facebook", utm_campaign: "spring" }));
  assert.deepEqual(deserializeUtm(raw), { utm_source: "facebook", utm_campaign: "spring" });
  assert.deepEqual(deserializeUtm("not-json"), {});
  assert.deepEqual(parseUtmRecord({ utm_source: "x", extra: "nope" }), { utm_source: "x" });
});

test("new landing UTMs replace the stored set and empty landings keep it", () => {
  const stored = { utm_source: "newsletter", utm_medium: "email" };
  assert.deepEqual(mergeUtm(stored, {}), stored);
  assert.deepEqual(mergeUtm(stored, { utm_source: "facebook", utm_campaign: "eu" }), {
    utm_source: "facebook",
    utm_medium: "email",
    utm_campaign: "eu",
  });
});

test("Stripe metadata keeps order number, consent flag and present UTMs", () => {
  const metadata = checkoutAttributionMetadata({
    orderNumber: "CA-1001",
    marketingConsent: false,
    utm: { utm_source: "facebook", utm_medium: "cpc", utm_campaign: "brugge", utm_content: "video", utm_term: "ignored-for-stripe" },
  });
  assert.deepEqual(metadata, {
    orderNumber: "CA-1001",
    marketing_consent: "false",
    utm_source: "facebook",
    utm_medium: "cpc",
    utm_campaign: "brugge",
    utm_content: "video",
  });
  assert.equal(Object.keys(metadata).length <= 50, true);
  assert.deepEqual(utmStripeMetadata({}), {});
});

test("UTM cookie header parser reads the compact first-party cookie", () => {
  const header = `pca_cookie_consent=all; pca_utm=${encodeURIComponent(serializeUtm({ utm_source: "meta" }))}`;
  assert.deepEqual(utmFromCookieHeader(header), { utm_source: "meta" });
});
