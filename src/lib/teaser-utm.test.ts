import assert from "node:assert/strict";
import test from "node:test";
import { prisma } from "./db";
import { TEASER_CITY } from "./teaser";
import { ensureTeaserTable, ensureTeaserUtmColumns, upsertTeaserSignup } from "./teaser-store";

test("teaser_signups stores sanitized UTM columns and upgrades a table that lacks them", async () => {
  if (!process.env.DATABASE_URL) process.env.DATABASE_URL = "file:./dev.db";

  await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "teaser_signups"`);
  await prisma.$executeRawUnsafe(`
    CREATE TABLE "teaser_signups" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "email" TEXT NOT NULL,
      "lang" TEXT NOT NULL,
      "city" TEXT NOT NULL DEFAULT 'bruges',
      "unsubscribe_token" TEXT NOT NULL,
      "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "mail1_sent_at" DATETIME,
      "followup_sent_at" DATETIME,
      "unsubscribed_at" DATETIME
    )
  `);

  await ensureTeaserUtmColumns();
  const columns = (await prisma.$queryRawUnsafe(`PRAGMA table_info("teaser_signups")`)) as { name: string }[];
  const names = new Set(columns.map((column) => column.name));
  for (const column of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    assert.equal(names.has(column), true, column);
  }

  await ensureTeaserTable();
  const email = `utm-test-${Date.now()}@example.com`;
  const created = await upsertTeaserSignup({
    email,
    lang: "en",
    utm: {
      utm_source: " facebook ",
      utm_medium: "paid",
      utm_campaign: "bruges-eu",
      utm_content: "carousel",
    },
  });
  const row = await prisma.teaserSignup.findUnique({ where: { id: created.id } });
  assert.ok(row);
  assert.equal(row.email, email);
  assert.equal(row.city, TEASER_CITY);
  assert.equal(row.utmSource, "facebook");
  assert.equal(row.utmMedium, "paid");
  assert.equal(row.utmCampaign, "bruges-eu");
  assert.equal(row.utmContent, "carousel");

  await upsertTeaserSignup({
    email,
    lang: "nl",
    utm: { utm_source: "<bad>", utm_campaign: "retarget" },
  });
  const updated = await prisma.teaserSignup.findUnique({ where: { id: created.id } });
  assert.equal(updated?.lang, "nl");
  assert.equal(updated?.utmSource, "facebook");
  assert.equal(updated?.utmCampaign, "retarget");

  await prisma.teaserSignup.delete({ where: { id: created.id } });
  await ensureTeaserTable();
});
