import assert from "node:assert/strict";
import test from "node:test";
import { channelCounts, dailySeries, daysOf, rangeOf, weeklySeries } from "./visitor-stats";

test("range falls back to 30 days", () => {
  assert.equal(rangeOf("7"), 7);
  assert.equal(rangeOf("365"), 365);
  assert.equal(rangeOf("12"), 30);
  assert.equal(rangeOf(undefined), 30);
});

test("days are Belgian calendar days ending today", () => {
  const days = daysOf(7, new Date("2026-12-21T23:30:00Z"));
  assert.equal(days.length, 7);
  assert.equal(days[6], "2026-12-22");
  assert.equal(days[0], "2026-12-16");
});

test("daily series fills empty days and counts entries as visits", () => {
  const rows = dailySeries(["2026-12-20", "2026-12-21"], [
    { day: "2026-12-21", isEntry: true, count: 3 },
    { day: "2026-12-21", isEntry: false, count: 5 },
    { day: "2026-11-01", isEntry: true, count: 9 },
  ]);
  assert.deepEqual(rows, [
    { day: "2026-12-20", visits: 0, views: 0 },
    { day: "2026-12-21", visits: 3, views: 8 },
  ]);
});

test("weeks start on Monday", () => {
  const weeks = weeklySeries([
    { day: "2026-12-20", visits: 1, views: 2 },
    { day: "2026-12-21", visits: 2, views: 3 },
    { day: "2026-12-27", visits: 4, views: 4 },
  ]);
  assert.deepEqual(weeks.map((w) => [w.day, w.visits]), [["2026-12-14", 1], ["2026-12-21", 6]]);
});

test("channels add up per source", () => {
  const counts = channelCounts([
    { referrerHost: "google.com", source: "", medium: "", count: 4 },
    { referrerHost: "google.be", source: "", medium: "", count: 2 },
    { referrerHost: "", source: "", medium: "", count: 3 },
    { referrerHost: "", source: "partner:HOTEL-X", medium: "", count: 1 },
  ]);
  assert.deepEqual(counts, [
    { key: "search", count: 6 },
    { key: "direct", count: 3 },
    { key: "partner", count: 1 },
  ]);
});
