import assert from "node:assert/strict";
import test from "node:test";
import { INDEXNOW_KEY } from "./indexnow";

const base = process.env.SEO_TEST_BASE?.replace(/\/$/, "");

test("unknown root files return 404, not 500", { skip: !base }, async () => {
  for (const path of ["/llms-full.txt", "/ai.txt", "/indexnow.txt", "/no-such-file.txt"]) {
    const response = await fetch(`${base}${path}`, { redirect: "manual" });
    assert.equal(response.status, 404, `${path} -> ${response.status}`);
  }
});

test("/llms.txt returns 200 plain text with catalog facts", { skip: !base }, async () => {
  const response = await fetch(`${base}/llms.txt`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /text\/plain/);
  const body = await response.text();
  assert.match(body, /City Adventures/);
  assert.match(body, /Bruges/);
  assert.match(body, /€9\.95/);
});

test("IndexNow key file returns 200 and the key", { skip: !base }, async () => {
  const response = await fetch(`${base}/${INDEXNOW_KEY}.txt`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /text\/plain/);
  assert.equal((await response.text()).trim(), INDEXNOW_KEY);
});

test("sitemap.xml includes x-default and lastmod", { skip: !base }, async () => {
  const response = await fetch(`${base}/sitemap.xml`);
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.match(xml, /hreflang="x-default"/);
  assert.match(xml, /<lastmod>/);
  assert.match(xml, /https:\/\/playcityadventures.com\/en"/);
});
