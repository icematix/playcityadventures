import assert from "node:assert/strict";
import test from "node:test";
import { contentTypeFor, resolveStoragePath } from "./storage";

test("storage paths stay inside the storage directory", () => {
  const ok = resolveStoragePath("samples/new-york/file.pdf");
  assert.match(ok, /storage[/\\]samples[/\\]new-york[/\\]file\.pdf$/);
  assert.throws(() => resolveStoragePath("../prisma/dev.db"));
  assert.throws(() => resolveStoragePath("/etc/passwd"));
});

test("download content type follows the file extension", () => {
  assert.equal(contentTypeFor("City-Adventures_rome-kids_nl_kids-a4.zip"), "application/zip");
  assert.equal(contentTypeFor("guide.PDF"), "application/pdf");
  assert.equal(contentTypeFor("notes"), "application/octet-stream");
});
