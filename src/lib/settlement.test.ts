import assert from "node:assert/strict";
import test from "node:test";
import { draftStatement, type StatementOrder } from "./settlement";
import { toCsv } from "./csv";

function order(partial: Partial<StatementOrder> & Pick<StatementOrder, "orderId" | "paidAt">): StatementOrder {
  return {
    isTest: false,
    accrualId: "acc",
    accrualCents: 495,
    accrualSettled: false,
    reversalCents: 0,
    reversalIds: [],
    reversalsSettled: false,
    ...partial,
  };
}

const march = new Date("2026-03-10T12:00:00.000Z");
const afterHold = new Date("2026-04-01T00:00:00.000Z");

test("a live accrual is payable after the holding period and a test order is not", () => {
  const draft = draftStatement(
    [
      order({ orderId: "live", paidAt: march, accrualId: "a1", accrualCents: 495 }),
      order({ orderId: "test", paidAt: march, accrualId: "a2", accrualCents: 900, isTest: true }),
    ],
    2026,
    3,
    afterHold,
    14,
    2500,
  );
  assert.equal(draft.amountCents, 495);
  assert.deepEqual(draft.commissionIds, ["a1"]);
  assert.equal(draft.meetsMinimum, false);
});

test("a reversal reduces the month and a held accrual stays out, reversal included", () => {
  const held = draftStatement(
    [order({ orderId: "soon", paidAt: new Date("2026-03-25T00:00:00.000Z"), accrualId: "a3", reversalCents: 100, reversalIds: ["r3"] })],
    2026,
    3,
    new Date("2026-03-30T00:00:00.000Z"),
    14,
    2500,
  );
  assert.equal(held.amountCents, 0);
  assert.equal(held.heldCount, 1);
  assert.deepEqual(held.commissionIds, []);

  const ready = draftStatement(
    [order({ orderId: "cut", paidAt: march, accrualId: "a4", accrualCents: 495, reversalCents: 100, reversalIds: ["r4"] })],
    2026,
    3,
    afterHold,
    14,
    100,
  );
  assert.equal(ready.amountCents, 395);
  assert.deepEqual(ready.commissionIds, ["a4", "r4"]);
  assert.equal(ready.meetsMinimum, true);
});

test("settled rows are not offered again", () => {
  const draft = draftStatement(
    [order({ orderId: "done", paidAt: march, accrualSettled: true, accrualCents: 495, reversalCents: 50, reversalIds: ["r5"], reversalsSettled: true })],
    2026,
    3,
    afterHold,
  );
  assert.equal(draft.amountCents, 0);
  assert.deepEqual(draft.commissionIds, []);
});

test("csv escapes commas and quotes and neutralizes formulas", () => {
  const csv = toCsv(["name", "note", "cents"], [["Maison, Démo", 'He said "hi"', 495], ["=cmd", "ok", -10]]);
  assert.equal(csv, 'name,note,cents\r\n"Maison, Démo","He said ""hi""",495\r\n\'=cmd,ok,\'-10\r\n');
});
