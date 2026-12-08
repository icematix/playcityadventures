/**
 * Print INSERT statements for the catalog, the example partner, and collections.
 * Pipe this into a file and apply it with wrangler. Does not contact Cloudflare.
 *
 *   npx tsx scripts/export-d1-seed.ts > prisma/d1/seed.sql
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function sql(value: unknown): string {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "boolean") return value ? "1" : "0";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "NULL";
  if (value instanceof Date) return `'${value.toISOString()}'`;
  if (typeof value === "object") return `'${JSON.stringify(value).replaceAll("'", "''")}'`;
  return `'${String(value).replaceAll("'", "''")}'`;
}

function insert(table: string, row: Record<string, unknown>): string {
  const keys = Object.keys(row);
  const values = keys.map((key) => sql(row[key]));
  return `INSERT INTO "${table}" (${keys.map((key) => `"${key}"`).join(", ")}) VALUES (${values.join(", ")});`;
}

async function main() {
  const lines: string[] = ["PRAGMA foreign_keys = OFF;"];
  const destinations = await prisma.destination.findMany();
  const destinationTranslations = await prisma.destinationTranslation.findMany();
  const products = await prisma.product.findMany();
  const productTranslations = await prisma.productTranslation.findMany();
  const listings = await prisma.etsyListing.findMany();
  const files = await prisma.productFile.findMany();
  const partners = await prisma.partner.findMany();
  const properties = await prisma.property.findMany();
  const collections = await prisma.collection.findMany();
  const collectionTranslations = await prisma.collectionTranslation.findMany();
  const collectionItems = await prisma.collectionItem.findMany();
  const sequences = await prisma.sequence.findMany();

  for (const row of destinations) lines.push(insert("Destination", row));
  for (const row of destinationTranslations) lines.push(insert("DestinationTranslation", row));
  for (const row of products) lines.push(insert("Product", row));
  for (const row of productTranslations) lines.push(insert("ProductTranslation", row));
  for (const row of listings) lines.push(insert("EtsyListing", row));
  for (const row of files) lines.push(insert("ProductFile", row));
  for (const row of partners) lines.push(insert("Partner", row));
  for (const row of properties) lines.push(insert("Property", row));
  for (const row of collections) lines.push(insert("Collection", row));
  for (const row of collectionTranslations) lines.push(insert("CollectionTranslation", row));
  for (const row of collectionItems) lines.push(insert("CollectionItem", row));
  for (const row of sequences) lines.push(insert("Sequence", row));
  lines.push("PRAGMA foreign_keys = ON;");
  process.stdout.write(`${lines.join("\n")}\n`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
