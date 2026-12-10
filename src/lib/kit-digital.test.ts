import assert from "node:assert/strict";
import test from "node:test";
import { ASSET_PLACEMENT, KIT, KIT_ASSETS, KIT_TEXTS, TEXT_PLACEMENT, fillKit } from "../content/kit";
import { LOCALES } from "./locales";
import { PLACEMENTS } from "./places";
import { isBot } from "./bots";

test("every kit image and text points at a known channel", () => {
  for (const asset of KIT_ASSETS) assert.ok(PLACEMENTS.includes(ASSET_PLACEMENT[asset]), asset);
  for (const text of KIT_TEXTS) assert.ok(PLACEMENTS.includes(TEXT_PLACEMENT[text]), text);
});

test("kit copy exists in every language and every text carries the link", () => {
  for (const locale of LOCALES) {
    for (const asset of KIT_ASSETS) assert.ok(KIT[locale].asset[asset].name, `${locale} ${asset}`);
    for (const text of KIT_TEXTS) {
      const body = fillKit(KIT[locale].text[text].body, { link: "https://x.test/go" });
      assert.match(body, /https:\/\/x\.test\/go/, `${locale} ${text}`);
    }
  }
});

test("link previews and crawlers do not count as guest visits", () => {
  assert.equal(isBot("WhatsApp/2.23.20.0"), true);
  assert.equal(isBot("facebookexternalhit/1.1"), true);
  assert.equal(isBot("Mozilla/5.0 (compatible; Googlebot/2.1)"), true);
  assert.equal(isBot(""), true);
  assert.equal(
    isBot("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"),
    false,
  );
});
