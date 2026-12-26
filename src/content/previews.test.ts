import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { GAME_ROLES, PREVIEW_SETS, pageRole, previewPages, smallSrc } from "./previews";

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
  assert.equal(pageRole("bruges", "kids", 4), "tools");
  assert.equal(pageRole("berlin", "adult", 2), "suspects");
  assert.deepEqual(previewPages("prague", "kids", "nl").map((page) => page.role), ["cover", "story", "stop"]);
  assert.deepEqual(previewPages("prague", "adult", "en").map((page) => page.role), ["cover", "brief", "stop"]);
});
