import assert from "node:assert/strict";
import test from "node:test";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  consentFromCookieHeader,
  hasMarketingConsent,
  parseCookieConsent,
  serializeConsentCookie,
} from "./cookie-consent";
import { COOKIE_BANNER_COPY } from "./cookie-banner-copy";
import { GA4_DEFAULT_MEASUREMENT_ID, shouldLoadGa4 } from "./ga4";
import { shouldLoadMetaPixel } from "./meta-pixel";

test("consent parser accepts only all or necessary", () => {
  assert.equal(parseCookieConsent("all"), "all");
  assert.equal(parseCookieConsent("necessary"), "necessary");
  assert.equal(parseCookieConsent("ALL"), "all");
  assert.equal(parseCookieConsent("yes"), null);
  assert.equal(parseCookieConsent(""), null);
  assert.equal(parseCookieConsent(undefined), null);
});

test("consent is read from a Cookie header among other cookies", () => {
  assert.equal(consentFromCookieHeader("NEXT_LOCALE=nl; pca_cookie_consent=all; ca_cur=EUR"), "all");
  assert.equal(consentFromCookieHeader("pca_cookie_consent=necessary"), "necessary");
  assert.equal(consentFromCookieHeader("pca_cookie_consent=maybe"), null);
  assert.equal(consentFromCookieHeader(""), null);
});

test("marketing is allowed only after an explicit all choice", () => {
  assert.equal(hasMarketingConsent("all"), true);
  assert.equal(hasMarketingConsent("necessary"), false);
  assert.equal(hasMarketingConsent(null), false);
});

test("serialized consent cookie is first-party, Lax, 6 months", () => {
  const cookie = serializeConsentCookie("all");
  assert.match(cookie, new RegExp(`^${CONSENT_COOKIE}=all;`));
  assert.match(cookie, /Path=\//);
  assert.match(cookie, new RegExp(`Max-Age=${CONSENT_MAX_AGE}`));
  assert.match(cookie, /SameSite=Lax/);
  assert.doesNotMatch(serializeConsentCookie("necessary"), /Secure/);
  assert.match(serializeConsentCookie("necessary", true), /Secure/);
});

test("Meta Pixel loads only with a pixel ID and marketing consent", () => {
  assert.equal(shouldLoadMetaPixel("1234567890", "all"), true);
  assert.equal(shouldLoadMetaPixel("1234567890", "necessary"), false);
  assert.equal(shouldLoadMetaPixel("1234567890", null), false);
  assert.equal(shouldLoadMetaPixel("", "all"), false);
  assert.equal(shouldLoadMetaPixel(undefined, "all"), false);
  assert.equal(shouldLoadMetaPixel("not-a-pixel", "all"), false);
});

test("GA4 loads only with a measurement ID and optional-cookie consent", () => {
  assert.equal(shouldLoadGa4(GA4_DEFAULT_MEASUREMENT_ID, "all"), true);
  assert.equal(shouldLoadGa4(GA4_DEFAULT_MEASUREMENT_ID, "necessary"), false);
  assert.equal(shouldLoadGa4(GA4_DEFAULT_MEASUREMENT_ID, null), false);
});

test("cookie banner copy exists in all four site languages with equal actions", () => {
  for (const locale of ["nl", "en", "fr", "de"] as const) {
    const copy = COOKIE_BANNER_COPY[locale];
    assert.ok(copy.title);
    assert.ok(copy.body.length > 40);
    assert.ok(copy.accept);
    assert.ok(copy.necessary);
    assert.ok(copy.settings);
    assert.match(copy.body, /Google Analytics 4/);
    assert.match(copy.body, /Meta/);
  }
  assert.equal(COOKIE_BANNER_COPY.nl.accept, "Aanvaarden");
  assert.equal(COOKIE_BANNER_COPY.nl.necessary, "Enkel noodzakelijke");
  assert.equal(COOKIE_BANNER_COPY.nl.settings, "Cookie-instellingen");
  assert.equal(COOKIE_BANNER_COPY.en.necessary, "Necessary only");
});
