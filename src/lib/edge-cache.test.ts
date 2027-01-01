import assert from "node:assert/strict";
import test from "node:test";
import { edgeCacheKey, isEdgeCacheable, withoutTracking } from "./edge-cache";

const ok = (path: string, headers: Record<string, string> = {}, method = "GET") =>
  isEdgeCacheable(method, new URL(`https://playcityadventures.com${path}`), new Headers(headers));

test("public pages without a query are cached", () => {
  for (const path of ["/nl", "/en/destinations/italy/venice", "/fr/adventures/rome-kids", "/de/legal/terms", "/en/blog", "/nl/blog/bruges-with-kids", "/nl/gratis-proefspel", "/en/free-teaser", "/de/kostenlose-vorschau", "/sitemap.xml", "/llms.txt", "/api/search-index/nl", "/es", "/it/adventures/rome-kids", "/es/guias/brujas-con-ninos", "/it/guide", "/api/search-index/it"]) {
    assert.equal(ok(path), true, path);
  }
  assert.equal(ok("/nl", {}, "HEAD"), true);
});

test("personal, partner and API paths are never cached", () => {
  for (const path of ["/", "/nl/cart", "/nl/checkout", "/nl/orders/CA-1", "/nl/partners", "/nl/admin", "/nl/p/hotel", "/nl/go/x", "/api/checkout/quote", "/xx/about"]) {
    assert.equal(ok(path), false, path);
  }
  assert.equal(ok("/nl?ref=HOTEL"), false);
  assert.equal(ok("/nl/adventures?kind=kids"), false);
  assert.equal(ok("/nl", { rsc: "1" }), false);
  assert.equal(ok("/nl", {}, "POST"), false);
});

test("the key changes with every deploy", () => {
  const url = new URL("https://playcityadventures.com/nl");
  assert.notEqual(edgeCacheKey(url, "a"), edgeCacheKey(url, "b"));
});

test("tracking parameters share the cached copy; partner codes and filters do not", () => {
  for (const path of ["/nl?utm_source=x&utm_medium=y", "/en/adventures?gclid=abc", "/fr?fbclid=1&UTM_Campaign=z"]) {
    assert.equal(ok(path), true, path);
  }
  for (const path of ["/nl?ref=HOTEL", "/nl?utm_source=x&ref=HOTEL", "/nl?sid=cabc12345", "/en/adventures?kind=kids&utm_source=x", "/nl?_rsc=1"]) {
    assert.equal(ok(path), false, path);
  }
  const url = new URL("https://playcityadventures.com/nl?utm_source=x&gclid=1");
  assert.equal(withoutTracking(url).toString(), "https://playcityadventures.com/nl");
  assert.equal(edgeCacheKey(url, "v1"), edgeCacheKey(new URL("https://playcityadventures.com/nl"), "v1"));
  assert.equal(withoutTracking(new URL("https://x.test/nl?kind=kids&utm_source=y")).toString(), "https://x.test/nl?kind=kids");
});
