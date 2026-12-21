import assert from "node:assert/strict";
import test from "node:test";
import { LOCALES } from "../lib/locales";
import { SAMPLE_CLUES, sampleClueAnswer } from "./sample-clue";

test("sample clue is the Bruges kids pump riddle in every shop language", () => {
  for (const locale of LOCALES) {
    const clue = SAMPLE_CLUES[locale];
    assert.equal(clue.citySlug, "bruges");
    assert.equal(clue.kind, "kids");
    assert.equal(clue.options.length, 4);
    assert.equal(clue.answerId, "C");
    const answer = sampleClueAnswer(clue);
    assert.equal(answer.id, "C");
    assert.ok(clue.hint.length > 8);
    assert.ok(clue.question.length > 8);
    const blob = `${clue.story} ${clue.question} ${clue.hint} ${clue.instruction}`.toLowerCase();
    assert.equal(blob.includes("walked"), false);
    assert.equal(blob.includes("hand-drawn"), false);
    assert.equal(blob.includes("ai-made"), false);
  }
  assert.equal(sampleClueAnswer(SAMPLE_CLUES.en).letter, "T");
  assert.equal(sampleClueAnswer(SAMPLE_CLUES.nl).letter, "N");
  assert.equal(sampleClueAnswer(SAMPLE_CLUES.fr).letter, "S");
  assert.equal(sampleClueAnswer(SAMPLE_CLUES.de).letter, "W");
});
