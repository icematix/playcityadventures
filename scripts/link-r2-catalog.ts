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
 * Run it again after a fresh seed: the seed itself only writes sample files.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { products } from "../prisma/games";
import { storageKey } from "../src/lib/ingest-pdfs";
import { rolesForKind } from "../src/lib/locales";

type CatalogFile = { key: string; bytes: number; sha256: string; type: "zip" | "pdf" };

function sql(value: string | number): string {
  return typeof value === "number" ? String(value) : `'${value.replaceAll("'", "''")}'`;
}

export function customerFilename(slug: string, locale: string, role: string, type: "zip" | "pdf"): string {
  return `City-Adventures_${slug}_${locale}_${role}.${type}`;
}

function main() {
  const manifest = JSON.parse(
    readFileSync(path.resolve(__dirname, "../prisma/catalog-files.json"), "utf8"),
  ) as { files: CatalogFile[] };
  const byKey = new Map(manifest.files.map((file) => [file.key, file]));
  const used = new Set<string>();
  const lines: string[] = [];
  const complete: string[] = [];

  for (const product of products) {
    let whole = true;
    for (const locale of product.fileLocales) {
      for (const role of rolesForKind(product.kind)) {
        const key = storageKey(product.slug, locale, role);
        const file = byKey.get(key);
        if (!file) {
          whole = false;
          console.error(`missing ${key}`);
          continue;
        }
        used.add(key);
        lines.push(
          `UPDATE "ProductFile" SET "storagePath" = ${sql(key)}, "filename" = ${sql(customerFilename(product.slug, locale, role, file.type))}, "bytes" = ${sql(file.bytes)}, "sha256" = ${sql(file.sha256)} WHERE "productId" = (SELECT "id" FROM "Product" WHERE "slug" = ${sql(product.slug)}) AND "locale" = ${sql(locale)} AND "role" = ${sql(role)};`,
        );
      }
    }
    if (whole) complete.push(product.slug);
  }
  if (complete.length > 0) {
    lines.push(
      `UPDATE "Product" SET "filesAreSample" = 0 WHERE "slug" IN (${complete.map(sql).join(", ")});`,
    );
  }
  for (const file of manifest.files) {
    if (!used.has(file.key)) console.error(`not sold, skipped ${file.key}`);
  }
  console.error(`${complete.length} of ${products.length} products linked to real files.`);
  console.log(lines.join("\n"));
}

main();
