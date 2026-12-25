import assert from "node:assert/strict";
import test from "node:test";
import { afterRender, copyUse, edgeSeconds, isComplete, pageKey, sitemapPaths } from "./page-store";

const now = Date.UTC(2026, 11, 25);
const ago = (seconds: number, version = "v2") => ({ version, at: now - seconds * 1000 });

test("a copy is fresh for an hour, refreshed for a day, then only a fallback", () => {
  assert.equal(copyUse(ago(60), "v2", now), "fresh");
  assert.equal(copyUse(ago(7200), "v2", now), "refresh");
  assert.equal(copyUse(ago(90000), "v2", now), "fallback");
  assert.equal(copyUse(ago(60, "v1"), "v2", now), "fallback");
  assert.equal(edgeSeconds(ago(600), "fresh", now), 3000);
  assert.equal(edgeSeconds(ago(600, "v1"), "fallback", now), 60);
});

test("a page that was cut off is not complete", () => {
  assert.equal(isComplete("text/html; charset=utf-8", "<html><body>x</body></html>"), true);
  assert.equal(isComplete("text/html; charset=utf-8", "<html><body>x"), false);
  assert.equal(isComplete("application/xml", "<urlset><url>"), false);
  assert.equal(isComplete("application/json", ""), false);
  assert.equal(isComplete("application/json", "[]"), true);
});

test("keys and sitemap paths", () => {
  assert.equal(pageKey(new URL("https://playcityadventures.com/nl/adventures/rome-kids")), "page-html/nl/adventures/rome-kids");
  assert.deepEqual(sitemapPaths("<loc>https://x.test/nl</loc><loc>https://x.test/en/faq</loc><loc>https://x.test/nl</loc>"), ["/nl", "/en/faq"]);
});

test("failed pages go to the back of the queue, at most three times", () => {
  let state = { version: "v", queue: ["/a", "/b"], fails: {} };
  state = afterRender(state, "/a", false);
  assert.deepEqual(state.queue, ["/b", "/a"]);
  state = afterRender(state, "/b", true);
  state = afterRender(afterRender(state, "/a", false), "/a", false);
  assert.deepEqual(state.queue, []);
});
