import assert from "node:assert/strict";
import test from "node:test";
import { belgianDay, channelOf, deviceOf, pageViewFor } from "./pageview";

const CHROME = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1";
const NOW = new Date("2026-12-21T23:30:00Z");

function view(path: string, headers: Record<string, string> = {}, status = 200, method = "GET") {
  const request = new Request(`https://playcityadventures.com${path}`, {
    method,
    headers: { "user-agent": CHROME, "sec-fetch-dest": "document", ...headers },
  });
  return pageViewFor(request, status, "BE", NOW, "id-1");
}

test("a page opened from Google is an entry with its source", () => {
  const row = view("/nl/destinations/italy/venice?utm_source=Newsletter&utm_medium=email", { referer: "https://www.google.com/" });
  assert.ok(row);
  assert.equal(row.day, "2026-12-22"); // 00:30 in Brussels
  assert.equal(row.path, "/destinations/italy/venice");
  assert.equal(row.locale, "nl");
  assert.equal(row.country, "BE");
  assert.equal(row.referrerHost, "google.com");
  assert.equal(row.source, "newsletter");
  assert.equal(row.medium, "email");
  assert.equal(row.isEntry, true);
  assert.equal(row.createdAt, "2026-12-21T23:30:00.000+00:00");
});

test("clicks inside the shop count as page views, not as new visits", () => {
  const doc = view("/en/adventures", { referer: "https://playcityadventures.com/en" });
  assert.equal(doc?.isEntry, false);
  assert.equal(doc?.referrerHost, "");
  const rsc = view("/en/adventures/rome-kids?_rsc=abc", { rsc: "1", "sec-fetch-dest": "empty" });
  assert.equal(rsc?.isEntry, false);
  assert.equal(rsc?.path, "/adventures/rome-kids");
});

test("partner links are tagged with the partner code", () => {
  const visit = view("/nl?ref=hotel-x");
  assert.equal(visit?.source, "partner:HOTEL-X");
  assert.equal(visit?.isEntry, true);
  assert.equal(view("/nl?ref=x")?.source, "");
  assert.equal(view("/nl/faq?ref=hotel-x", {}, 307), null);
});

test("a tracking link keeps the partner code when GA4 UTM parameters are present", () => {
  const visit = view("/nl?ref=FB-REIZEN&utm_source=fb-reizen&utm_medium=facebook");
  assert.equal(visit?.source, "partner:FB-REIZEN");
  assert.equal(visit?.medium, "facebook");
  assert.equal(visit?.isEntry, true);
});

test("not counted: prefetches, bots, assets, API, admin, partner portal, errors and HEAD", () => {
  assert.equal(view("/nl/adventures", { rsc: "1", "next-router-prefetch": "1" }), null);
  assert.equal(view("/nl", { "sec-purpose": "prefetch;prerender" }), null);
  assert.equal(view("/nl", { "user-agent": "Googlebot/2.1" }), null);
  assert.equal(view("/nl", { "sec-fetch-dest": "image" }), null);
  assert.equal(view("/api/search-index/nl"), null);
  assert.equal(view("/previews/x/en/1.webp"), null);
  assert.equal(view("/nl/admin/orders"), null);
  assert.equal(view("/nl/partners/dashboard"), null);
  assert.equal(view("/nl/foo", {}, 404), null);
  assert.equal(view("/nl", {}, 200, "HEAD"), null);
});

test("order numbers are not stored", () => {
  assert.equal(view("/nl/orders/CA-2026-0012")?.path, "/orders/…");
  assert.equal(view("/nl/orders/lookup")?.path, "/orders/lookup");
});

test("device, day and channel", () => {
  assert.equal(deviceOf(IPHONE), "mobile");
  assert.equal(deviceOf("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)"), "tablet");
  assert.equal(deviceOf(CHROME), "desktop");
  assert.equal(belgianDay(new Date("2026-06-30T22:30:00Z")), "2026-07-01");
  assert.equal(channelOf({ referrerHost: "", source: "", medium: "" }), "direct");
  assert.equal(channelOf({ referrerHost: "google.be", source: "", medium: "" }), "search");
  assert.equal(channelOf({ referrerHost: "l.instagram.com", source: "", medium: "" }), "social");
  assert.equal(channelOf({ referrerHost: "chatgpt.com", source: "", medium: "" }), "ai");
  assert.equal(channelOf({ referrerHost: "", source: "partner:HOTEL", medium: "" }), "partner");
  assert.equal(channelOf({ referrerHost: "", source: "spring", medium: "email" }), "mail");
  assert.equal(channelOf({ referrerHost: "", source: "pinterest-ads", medium: "cpc" }), "campaign");
  assert.equal(channelOf({ referrerHost: "tripadvisor.com", source: "", medium: "" }), "referral");
});
