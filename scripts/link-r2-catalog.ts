/**
 * Point the shop at the real game packs that are already in R2.
 *
 * Reads prisma/catalog-files.json (one entry per R2 object under catalog/,
 * with its size, SHA-256 and real format) and prints SQL that updates the
 * ProductFile rows the seed created. A product stops being a sample only
 * when every role for its kind is present in every language it sells.
 * Files for languages a product does not sell are listed and skipped.
 * Nothing is uploaded and nothing in R2 is changed.
 *
 *   npx tsx scripts/link-r2-catalog.ts > prisma/d1/link-catalog.sql
 *   npx wrangler d1 execute city-adventures --remote --file=prisma/d1/link-catalog.sql
 *
 * A seed run with SEED_CATALOG_FILES=r2 writes the same rows directly.
 */
import { planCatalogLink, readCatalogFiles } from "../src/lib/catalog-files";

function sql(value: string | number): string {
  return typeof value === "number" ? String(value) : `'${value.replaceAll("'", "''")}'`;
}

const plan = planCatalogLink(readCatalogFiles());
const lines = plan.linked.map(
  (file) =>
    `UPDATE "ProductFile" SET "storagePath" = ${sql(file.storagePath)}, "filename" = ${sql(file.filename)}, "bytes" = ${sql(file.bytes)}, "sha256" = ${sql(file.sha256)} WHERE "productId" = (SELECT "id" FROM "Product" WHERE "slug" = ${sql(file.slug)}) AND "locale" = ${sql(file.locale)} AND "role" = ${sql(file.role)};`,
);
if (plan.complete.length > 0) {
  lines.push(`UPDATE "Product" SET "filesAreSample" = 0 WHERE "slug" IN (${plan.complete.map(sql).join(", ")});`);
}
for (const key of plan.missing) console.error(`missing ${key}`);
for (const key of plan.unsold) console.error(`not sold, skipped ${key}`);
console.error(`${plan.complete.length} products linked to real files.`);
console.log(lines.join("\n"));
