import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";
import middleware from "../middleware";
import { preferredLocale, strayFileRewrite } from "./stray-paths";

const run = (path: string, acceptLanguage = "") =>
  middleware(new NextRequest(`https://playcityadventures.com${path}`, { headers: { "accept-language": acceptLanguage } }));

test("stray file paths go to the localized 404 instead of crashing a page", () => {
  for (const path of ["/apple-touch-icon.png", "/wp-login.php", "/foo.php", "/FOO.PHP", "/.env", "/xmlrpc.php", "/foo/bar.php", "/x.php/adventures"]) {
    const response = run(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("x-middleware-rewrite"), `https://playcityadventures.com/nl${path}`, path);
  }
  assert.equal(run("/wp-login.php", "fr-BE,fr;q=0.9,en;q=0.8").headers.get("x-middleware-rewrite"), "https://playcityadventures.com/fr/wp-login.php");
});

test("app files, static folders and paths in a language are left alone", () => {
  for (const path of ["/favicon.ico", "/apple-icon.png", "/robots.txt", "/sitemap.xml", "/logo.png", "/llms.txt", "/8b389990a084c5699161513685f0126d.txt", "/previews/venice-kids/en/1.webp", "/samples/x.pdf", "/teasers/City-Adventures-Bruges-3-Stop-Teaser-EN.pdf", "/og/site-en.jpg", "/fonts/inter-latin-v1.woff2", "/nl/foo.php", "/es/foo.php", "/en/foo.png"]) {
    assert.equal(strayFileRewrite(path, null), null, path);
    const response = run(path);
    assert.equal(response.headers.get("x-middleware-rewrite"), null, path);
    assert.equal(response.headers.get("location"), null, path);
  }
});

test("paths without an extension keep the language redirect", () => {
  const response = run("/foo");
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), "https://playcityadventures.com/nl/foo");
});

test("language choice for the 404", () => {
  assert.equal(preferredLocale(null), "nl");
  assert.equal(preferredLocale("de-DE,de;q=0.9"), "de");
  assert.equal(preferredLocale("es-ES,es;q=0.9,en;q=0.5"), "es");
  assert.equal(preferredLocale("en;q=0.2,fr;q=0.8"), "fr");
  assert.equal(preferredLocale("ja"), "nl");
});
