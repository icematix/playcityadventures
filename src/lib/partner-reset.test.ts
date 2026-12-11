import assert from "node:assert/strict";
import test from "node:test";
import { resetToken, resetTokenMatches, resetTokenPartner } from "./partner-reset";
import { signPayload } from "./secrets";

test("a reset token works for the current password only", () => {
  const token = resetToken({ id: "p1", passwordHash: "old" });
  const read = resetTokenPartner(token);
  assert.equal(read?.id, "p1");
  assert.equal(resetTokenMatches(read!, "old"), true);
  assert.equal(resetTokenMatches(read!, "new"), false);
});

test("a session cookie or a tampered token is not a reset token", () => {
  assert.equal(resetTokenPartner(signPayload({ role: "partner", partnerId: "p1" }, 60_000)), null);
  const token = resetToken({ id: "p1", passwordHash: "old" });
  assert.equal(resetTokenPartner(token.slice(0, -2) + "xx"), null);
  assert.equal(resetTokenPartner(""), null);
});
