import assert from "node:assert/strict";
import test from "node:test";
import { KIT_PIECES, PIECE_PLACEMENT } from "../content/kit";
import { PLACEMENTS } from "./places";

const printWords = ["a6", "a5", "a4", "poster", "sticker", "table", "booklet", "reception", "room", "lobby", "breakfast", "television"];

test("the partner kit is digital only", () => {
  assert.deepEqual(KIT_PIECES, ["welcome-banner", "email-banner", "guest-text", "widget"]);
  for (const piece of KIT_PIECES) {
    const place = PIECE_PLACEMENT[piece];
    assert.ok(PLACEMENTS.includes(place), place);
  }
  const joined = [...KIT_PIECES, ...PLACEMENTS].join(" ");
  for (const word of printWords) {
    assert.equal(joined.includes(word), false, word);
  }
});
