import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { ASSET_VERSION, GAME_ROLES, PREVIEW_SETS, pageRole, previewPages, previewSrcSet, smallSrc, withAssetVersion } from "./previews";

test("every preview page and its small version exists", () => {
  for (const [game, langs] of Object.entries(PREVIEW_SETS)) {
    for (const [lang, count] of Object.entries(langs)) {
      for (let n = 1; n <= count; n += 1) {
        const src = `/previews/${game}/${lang}/${n}.webp`;
        assert.ok(existsSync(`public${src}`), src);
        assert.ok(existsSync(`public${smallSrc(src)}`), smallSrc(src));
      }
    }
  }
});

test("games with their own page order name every page they show", () => {
  for (const [game, roles] of Object.entries(GAME_ROLES)) {
    const most = Math.max(...Object.values(PREVIEW_SETS[game] ?? { en: 0 }));
    assert.ok(roles.length >= most, game);
    assert.equal(roles[0], "cover", game);
  }
});

test("captions follow the pages, not a fixed order", () => {
  assert.equal(pageRole("venice", "kids", 4), "stop");
  assert.equal(pageRole("bruges", "kids", 4), "stop912");
  assert.equal(pageRole("berlin", "adult", 2), "suspects");
  assert.deepEqual(previewPages("prague", "kids", "nl").map((page) => page.role), ["cover", "story", "stop"]);
  assert.deepEqual(previewPages("prague", "adult", "en").map((page) => page.role), ["cover", "brief", "stop"]);
});

test("preview and small-copy URLs carry the shared asset version", () => {
  const page = previewPages("prague", "kids", "en")[0];
  assert.equal(page.src, `/previews/prague-kids/en/1.webp?v=${ASSET_VERSION}`);
  assert.equal(smallSrc(page.src), `/previews/prague-kids/en/1-360.webp?v=${ASSET_VERSION}`);
  assert.equal(previewSrcSet(page.src), `/previews/prague-kids/en/1-360.webp?v=${ASSET_VERSION} 360w, /previews/prague-kids/en/1.webp?v=${ASSET_VERSION} 720w`);
  assert.equal(withAssetVersion("/og/prague-en.jpg"), `/og/prague-en.jpg?v=${ASSET_VERSION}`);
  assert.equal(withAssetVersion("/samples/x.pdf"), "/samples/x.pdf");
});

test("every city and the site itself have a share image in every shop language", () => {
  const cities = [...new Set(Object.keys(PREVIEW_SETS).map((game) => game.replace(/-(kids|adult)$/, "")))];
  // Paris in Spanish and Italian arrives with the new Paris covers.
  const pending = new Set(["paris-es", "paris-it"]);
  const missing = ["site", ...cities]
    .flatMap((name) => ["nl", "en", "fr", "de", "es", "it"].map((locale) => `${name}-${locale}`))
    .filter((name) => !pending.has(name) && !existsSync(`public/og/${name}.jpg`));
  assert.deepEqual(missing, []);
});
