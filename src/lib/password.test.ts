import assert from "node:assert/strict";
import test from "node:test";
import { hashPassword, verifyPassword } from "./secrets";

test("passwords use PBKDF2 and reject a wrong password", async () => {
  const stored = await hashPassword("example-partner");
  assert.match(stored, /^pbkdf2:100000:/);
  assert.equal(await verifyPassword("example-partner", stored), true);
  assert.equal(await verifyPassword("wrong-password", stored), false);
});
