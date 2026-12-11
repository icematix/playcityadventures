import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { planIngest, storageKey } from "./ingest-pdfs";

test("a complete kids folder is planned and checksummed", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "ca-pdfs-"));
  try {
    const body = Buffer.from("%PDF-1.4 amsterdam kids sample bytes");
    for (const locale of ["en", "nl", "fr", "de"]) {
      const dir = path.join(root, "amsterdam-kids", locale);
      await mkdir(dir, { recursive: true });
      for (const name of ["kids-a4.pdf", "kids-letter.pdf", "companions.pdf"]) {
        await writeFile(path.join(dir, name), body);
      }
    }
    await mkdir(path.join(root, "not-a-city", "en"), { recursive: true });
    await writeFile(path.join(root, "not-a-city", "en", "kids-a4.pdf"), body);
    const plan = await planIngest(root);
    assert.equal(plan.files.length, 12);
    assert.equal(plan.complete.includes("amsterdam-kids"), true);
    assert.equal(plan.complete.includes("amsterdam-adult"), false);
    assert.equal(plan.files[0]?.sha256.length, 64);
    assert.equal(storageKey("amsterdam-kids", "en", "kids-a4"), "catalog/amsterdam-kids/en/kids-a4.pdf");
    assert.equal(plan.errors.some((error) => error.includes("Unknown product")), true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("manifest.json lists the files and ignores a path outside the folder", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "ca-pdfs-"));
  try {
    const dir = path.join(root, "amsterdam-kids", "en");
    await mkdir(dir, { recursive: true });
    const body = Buffer.from("%PDF-1.4 manifest bytes");
    for (const name of ["kids-a4.pdf", "kids-letter.pdf", "companions.pdf"]) {
      await writeFile(path.join(dir, name), body);
    }
    await writeFile(
      path.join(root, "manifest.json"),
      JSON.stringify({
        files: [
          { slug: "amsterdam-kids", locale: "en", role: "kids-letter" },
          { slug: "amsterdam-kids", locale: "en", role: "companions" },
          { slug: "amsterdam-kids", locale: "en", role: "kids-a4", file: "../outside.pdf" },
        ],
      }),
    );
    const plan = await planIngest(root);
    assert.equal(plan.files.length, 2);
    assert.deepEqual(plan.complete, []);
    assert.equal(plan.errors.some((error) => error.includes("leaves the folder")), true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("a partial folder does not mark the product complete", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "ca-pdfs-"));
  try {
    const dir = path.join(root, "amsterdam-kids", "en");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "kids-a4.pdf"), Buffer.from("%PDF-1.4 only one"));
    const plan = await planIngest(root);
    assert.equal(plan.files.length, 1);
    assert.deepEqual(plan.complete, []);
    assert.deepEqual(plan.errors, []);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
