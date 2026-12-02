import assert from "node:assert/strict";
import test from "node:test";
import { resolveStoragePath } from "./storage";

test("storage paths stay inside the storage directory", () => {
  const ok = resolveStoragePath("samples/new-york/file.pdf");
  assert.match(ok, /storage[/\\]samples[/\\]new-york[/\\]file\.pdf$/);
  assert.throws(() => resolveStoragePath("../prisma/dev.db"));
  assert.throws(() => resolveStoragePath("/etc/passwd"));
});
