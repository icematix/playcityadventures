import assert from "node:assert/strict";
import test from "node:test";
import { GET, HEAD } from "../app/robots.txt/route";
import { ROBOTS_CACHE_CONTROL, robotsTxt, robotsTxtResponse, siteIsIndexable } from "./robots-txt";

test("indexable robots.txt allows the shop and points at the sitemap", () => {
  const body = robotsTxt(true, "https://playcityadventures.com/sitemap.xml");
  assert.match(body, /Allow: \//);
  assert.match(body, /Disallow: \/api\//);
  assert.match(body, /Sitemap: https:\/\/playcityadventures.com\/sitemap.xml/);
  assert.equal(body.includes("Disallow: /\n") && !body.includes("Allow:"), false);
});

test("a shop that is not indexable blocks every crawler", () => {
  assert.equal(robotsTxt(false, "https://playcityadventures.com/sitemap.xml"), "User-Agent: *\nDisallow: /\n");
  assert.equal(siteIsIndexable("true"), true);
  assert.equal(siteIsIndexable("false"), false);
  assert.equal(siteIsIndexable(undefined), false);
});

test("robots.txt responses are plain text with cache headers Googlebot can reuse", async () => {
  const response = robotsTxtResponse(true, "https://playcityadventures.com/sitemap.xml");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(response.headers.get("cache-control"), ROBOTS_CACHE_CONTROL);
  const head = robotsTxtResponse(true, "https://playcityadventures.com/sitemap.xml", "HEAD");
  assert.equal(await head.text(), "");
});

test("the Next.js robots.txt route answers GET and HEAD", async () => {
  const previous = process.env.SITE_INDEXABLE;
  process.env.SITE_INDEXABLE = "true";
  process.env.NEXT_PUBLIC_SITE_URL = "https://playcityadventures.com";
  try {
    const get = GET();
    assert.equal(get.status, 200);
    assert.match(get.headers.get("content-type") ?? "", /text\/plain/);
    assert.match(await get.text(), /Sitemap: https:\/\/playcityadventures.com\/sitemap.xml/);
    const head = HEAD();
    assert.equal(head.status, 200);
    assert.equal(await head.text(), "");
  } finally {
    if (previous === undefined) delete process.env.SITE_INDEXABLE;
    else process.env.SITE_INDEXABLE = previous;
  }
});
