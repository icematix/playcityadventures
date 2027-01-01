/**
 * Runs the whole life of a guide against a throw-away copy of the local database: tables on,
 * import, edit, publish, new address, sale, import undone, tables off again. The database that
 * DATABASE_URL names is only read. Use: npm run test:seo-db (after npm run db:setup).
 */
import assert from "node:assert/strict";
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const url = process.env.DATABASE_URL ?? "file:./dev.db";
assert.ok(url.startsWith("file:"), "only a local SQLite file");
const dir = mkdtempSync(path.join(tmpdir(), "seo-engine-"));
copyFileSync(path.resolve("prisma", url.slice(5)), path.join(dir, "check.db"));
process.env.DATABASE_URL = `file:${path.join(dir, "check.db")}`;
process.env.SEO_ENGINE_ENABLED = "true";

const statements = (file: string) =>
  readFileSync(file, "utf8")
    .replace(/^\s*--.*$/gm, "")
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean);

async function main() {
  const { prisma } = await import("../src/lib/db");
  const store = await import("../src/seo-engine/store");
  const imports = await import("../src/seo-engine/import-store");
  const metrics = await import("../src/seo-engine/metrics-store");
  const { sha256 } = await import("../src/lib/secrets");
  const run = async (file: string) => {
    for (const sql of statements(file)) await prisma.$executeRawUnsafe(sql);
  };
  const tables = async () => (await prisma.$queryRawUnsafe<{ name: string }[]>("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")).map((row) => row.name);
  const contents = async () => {
    const out: Record<string, string> = {};
    for (const name of (await tables()).filter((table) => !table.startsWith("Seo"))) {
      const rows = await prisma.$queryRawUnsafe<unknown[]>(`SELECT * FROM "${name}"`);
      out[name] = sha256(JSON.stringify(rows, (_key, value) => (typeof value === "bigint" ? String(value) : value)));
    }
    return out;
  };
  const step = (text: string) => console.log(`ok  ${text}`);
  const fails = async (code: string, promise: Promise<unknown>) => {
    await assert.rejects(promise, (error: unknown) => error instanceof store.GuideError && error.code === code);
  };

  await run("prisma/seo-engine-rollback.sql");
  const before = await contents();
  await run("prisma/seo-engine.sql");
  await run("prisma/seo-engine.sql");
  assert.equal((await tables()).filter((name) => name.startsWith("Seo")).length, 8);
  step("the tables can be added, also twice");

  const pkg = JSON.parse(readFileSync("docs/seo-engine/BRUGES_EXAMPLE_IMPORT.json", "utf8"));
  // Without the decision about the blog article, so the check also sees that publishing waits for it.
  for (const page of pkg.pages) delete page.overlap;
  assert.ok((await imports.planImport(pkg)).problems.some((row) => /image library/.test(row.message)) || pkg.images[0].file);
  for (const image of pkg.images) {
    await prisma.seoImage.create({ data: { citySlug: "bruges", ref: image.id, files: [{ w: 1600, file: "0123456789abcdef-1600.webp" }], width: 1600, height: 1000, bytes: 1, credit: image.credit, license: image.license, licenseUrl: "", sourceUrl: "" } });
  }
  const plan = await imports.planImport(pkg);
  assert.deepEqual(plan.problems, []);
  assert.deepEqual(plan.changes.map((row) => row.action), Array(6).fill("create"));
  assert.equal(await prisma.seoTranslation.count(), 0);
  step("the preview of an import writes nothing");

  const first = await imports.applyImport(pkg, { overwrite: [], filename: "check.json" });
  assert.equal(first.done.length, 6);
  const rows = await prisma.seoTranslation.findMany({ include: { page: true } });
  assert.ok(rows.every((row) => row.status === "draft" && !row.liveSlug));
  assert.equal((await store.sitemapGuides()).length, 0);
  step("an import makes concepts only");
  const row = (type: string, locale: string) => rows.find((item) => item.page.type === type && item.locale === locale)!;
  const day = row("one-day-itinerary", "nl");
  const family = row("family-guide", "nl");

  await fails("blocked", store.publish(day.id));
  await store.setStatus(family.id, "approved");
  await fails("blocked", store.publish(family.id));
  await fails("invalid", store.setStatus(day.id, "published"));
  step("publishing needs approval and a clean quality check");

  await store.setStatus(day.id, "approved");
  await store.publish(day.id);
  assert.deepEqual((await store.sitemapGuides()).map((item) => item.slug), [day.slug]);
  const document = store.readDocument((await store.getTranslation(day.id))!.draft)!;
  await store.saveDraft(day.id, { ...document, h1: "Nieuwe titel in bewerking" });
  assert.equal(((await store.getTranslation(day.id))!.live as { h1: string }).h1, document.h1);
  step("editing a published guide does not change what visitors see");

  await fails("conflict", store.saveDraft(day.id, document, { expected: "2020-01-01T00:00:00.000Z" }));
  await fails("slug_taken", store.saveDraft(day.id, { ...document, slug: family.slug }));
  await store.saveDraft(day.id, { ...document, slug: "brugge-in-1-dag" });
  await store.publish(day.id);
  assert.deepEqual(await store.guideRedirect("nl", day.slug), { guide: { locale: "nl", slug: "brugge-in-1-dag" } });
  assert.deepEqual(await store.guideRedirect("fr", "brugge-in-1-dag"), { citySlug: "bruges" });
  step("a new address keeps the old one working");

  const revisions = await prisma.seoRevision.findMany({ where: { translationId: day.id }, orderBy: { createdAt: "asc" } });
  await store.restoreRevision(day.id, revisions[0].id);
  assert.equal((await store.getTranslation(day.id))!.slug, day.slug);
  await fails("published", store.deleteTranslation(day.id));
  step("an earlier version can be restored; a published guide cannot be deleted");

  await store.saveDraft(family.id, { ...store.readDocument(family.draft)!, overlap: { path: "/blog/bruges-with-kids", decision: "redirect-existing", note: "" } });
  await store.setStatus(family.id, "approved");
  await store.publish(family.id);
  assert.deepEqual(await store.guideReplacing("nl", "/blog/bruges-with-kids"), { locale: "nl", slug: family.slug });
  assert.equal(await store.guideReplacing("en", "/blog/bruges-with-kids"), null);
  await store.unpublish(family.id);
  assert.equal(await store.guideReplacing("nl", "/blog/bruges-with-kids"), null);
  step("a guide takes over an article only while it is online and only in its own language");

  const again = await imports.planImport(pkg);
  const changed = again.changes.find((item) => item.key === family.page.key && item.locale === "nl")!;
  assert.equal(changed.action, "update");
  const skipped = await imports.applyImport(pkg, { overwrite: [], filename: "again.json" });
  assert.equal(skipped.done.find((item) => item.id === family.id)!.action, "skipped");
  const forced = await imports.applyImport(pkg, { overwrite: [`${family.page.key}/nl`], filename: "again.json" });
  assert.equal(forced.done.find((item) => item.id === family.id)!.action, "updated");
  const undone = await imports.rollbackImport(forced.importId);
  assert.equal(undone.restored, 1);
  assert.ok(store.readDocument((await store.getTranslation(family.id))!.draft)!.overlap);
  step("an import never overwrites without permission, and can be undone");

  const order = await prisma.order.findFirst({ where: { status: "paid" } });
  if (order) {
    await prisma.order.update({ where: { id: order.id }, data: { paidAt: new Date(), isTest: false, refundedCents: 0 } });
    const token = "check-token-0123456789abcdef";
    await prisma.downloadGrant.create({ data: { orderId: order.id, tokenHash: sha256(token), sealedToken: "", expiresAt: new Date(Date.now() + 86_400_000) } });
    const credit = { guide: day.page.key, locale: "nl", role: "direct" as const, channel: "organic" as const };
    assert.equal(await metrics.recordPurchase(order.number, "wrong-token-000000000000", [credit]), "refused");
    assert.equal(await metrics.recordPurchase(order.number, token, [credit]), "stored");
    assert.equal(await metrics.recordPurchase(order.number, token, [credit]), "known");
    const numbers = await metrics.guideNumbers(30);
    assert.equal(numbers.orders, 1);
    assert.equal(numbers.revenueCents, order.grossCents);
    step("a sale is linked once, with the amount of the order itself");
  } else console.log("--  no paid order in this database: the sale step is skipped");

  const last = await imports.rollbackImport(first.importId);
  assert.equal(last.removed, 4);
  assert.equal(last.kept.length, 2);
  step("undoing the first import removes untouched concepts and leaves edited guides alone");

  if (order) {
    await prisma.downloadGrant.deleteMany({ where: { tokenHash: sha256("check-token-0123456789abcdef") } });
    await prisma.order.update({ where: { id: order.id }, data: { paidAt: order.paidAt, isTest: order.isTest, refundedCents: order.refundedCents } });
  }
  await run("prisma/seo-engine-rollback.sql");
  assert.equal((await tables()).filter((name) => name.startsWith("Seo")).length, 0);
  assert.deepEqual(await contents(), before);
  step("after the rollback every other table is exactly as it was");
  await prisma.$disconnect();
}

main()
  .then(() => rmSync(dir, { recursive: true, force: true }))
  .catch((error) => {
    console.error(error);
    rmSync(dir, { recursive: true, force: true });
    process.exit(1);
  });
