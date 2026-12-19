import assert from "node:assert/strict";
import test from "node:test";
import { edgeCacheKey, isEdgeCacheable } from "./edge-cache";

const ok = (path: string, headers: Record<string, string> = {}, method = "GET") =>
  isEdgeCacheable(method, new URL(`https://playcityadventures.com${path}`), new Headers(headers));

test("public pages without a query are cached", () => {
  for (const path of ["/nl", "/en/destinations/italy/venice", "/fr/adventures/rome-kids", "/de/legal/terms", "/sitemap.xml", "/llms.txt", "/api/search-index/nl"]) {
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
