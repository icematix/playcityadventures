import assert from "node:assert/strict";
import { test } from "node:test";
import { routeExtras } from "./route-facts";

test("duration and remarks come from text that matches the record", () => {
  assert.deepEqual(routeExtras("12 haltes · 3,37 km · ongeveer 95 minuten met opdrachten en pauzes. €0 toegangstickets.", { stops: 12, distanceKm: 3.37 }), {
    duration: "ongeveer 95 minuten met opdrachten en pauzes",
    notes: ["€0 toegangstickets."],
  });
  assert.deepEqual(routeExtras("9 haltes · ongeveer 3,4 km · 2–3 uur met pauzes. Voor 1 tot 5 spelers.", { stops: 9, distanceKm: 3.4 }), {
    duration: "2–3 uur met pauzes",
    notes: [],
  });
  assert.equal(routeExtras("12 checkpoints · about 1.8 km (1.1 miles) · 60–90 minutes. For 2–6 players.", { stops: 12, distanceKm: 1.8 }).duration, "60–90 minutes");
  assert.equal(routeExtras("9 étapes · environ 2,7 km · 2 h 30 à 3 h 30 avec les pauses.", { stops: 9, distanceKm: 2.7 }).duration, "2 h 30 à 3 h 30 avec les pauses");
});

test("text about another route is dropped, duration included", () => {
  const none = { duration: null, notes: [] };
  assert.deepEqual(routeExtras("8 haltes · ongeveer 3,0 km · 2½–3½ uur met pauzes.", { stops: 13, distanceKm: 4 }), none);
  assert.deepEqual(routeExtras("7 stops · about 2.2 km (1.4 miles) · 2–3 hours with breaks. Two age tracks on the same page.", { stops: 12, distanceKm: 2.7 }), none);
  assert.deepEqual(routeExtras("Two walks, 15 stops in total: 2.2 km for the kids’ game and 3.0 km for the adult game.", { stops: 25, distanceKm: 0 }), none);
});
