/**
 * Checks a guide package before it goes to the admin: npm run seo:validate -- package.json|package.zip
 * Needs no database. Products and cities come from the catalogue files in this repository.
 */
import { readFileSync } from "node:fs";
import { staticProducts } from "../src/lib/catalog-static";
import { documentTexts, wordCount } from "../src/seo-engine/document";
import { buildGuides, packageProblems, parsePackage } from "../src/seo-engine/package-build";
import { typedPrices } from "../src/seo-engine/quality";
import { openZip, PackageFileError, parseJsonFile } from "../src/seo-engine/zip";

async function main(file: string): Promise<number> {
  const bytes = new Uint8Array(readFileSync(file));
  const zip = file.toLowerCase().endsWith(".zip") ? await openZip(bytes) : { json: parseJsonFile(new TextDecoder().decode(bytes)), images: null, ignored: [] as string[] };
  const { data: pkg, problems } = parsePackage(zip.json);
  const say = (list: { path: string; message: string }[]) => list.forEach((row) => console.log(`ERROR  ${row.path}: ${row.message}`));
  if (!pkg) {
    say(problems);
    return 1;
  }
  const products = staticProducts("en").map((row) => ({ id: row.slug, slug: row.slug, sku: row.sku, citySlug: row.destinationSlug }));
  const found = packageProblems(pkg, new Set(pkg.images.map((row) => row.id)), products);
  if (!products.some((row) => row.citySlug === pkg.citySlug)) found.push({ path: "citySlug", message: `the city "${pkg.citySlug}" does not exist in the shop` });
  if (zip.images) for (const image of pkg.images) if (image.file && !zip.images.has(image.file)) found.push({ path: `images.${image.id}`, message: `${image.file} is not in the ZIP` });
  say(found);
  for (const name of zip.ignored) console.log(`NOTE   ${name} is not used`);
  if (found.length > 0) return 1;
  for (const guide of buildGuides(pkg, new Map(), products)) {
    console.log(`OK     ${guide.key}/${guide.locale}  ${guide.slug}  ${wordCount(guide.document)} words`);
    if (guide.document.metaTitle.length > 60) console.log(`NOTE   ${guide.slug}: metaTitle has ${guide.document.metaTitle.length} characters, 60 is the limit in Google`);
    if (guide.document.metaDescription.length > 155) console.log(`NOTE   ${guide.slug}: metaDescription has ${guide.document.metaDescription.length} characters, 155 is the limit`);
    for (const { where, text } of documentTexts(guide.document)) if (typedPrices(text).some((cents) => cents % 100 === 95)) console.log(`NOTE   ${guide.slug} ${where}: write game prices as {{price:product-slug}}`);
  }
  return 0;
}

const file = process.argv[2];
if (!file) {
  console.error("Use: npm run seo:validate -- path/to/package.json (or .zip)");
  process.exit(2);
}
main(file).then(
  (code) => process.exit(code),
  (error) => {
    console.error(error instanceof PackageFileError ? `ERROR  ${error.message}` : error);
    process.exit(1);
  },
);
