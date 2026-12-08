/**
 * Load real PDFs into the shop.
 *
 * Folder plus manifest.json. Each row is one PDF. `file` is optional and
 * defaults to `<slug>/<locale>/<role>.pdf` inside the folder.
 *
 *   incoming/
 *     manifest.json
 *     bruges-kids/en/kids-a4.pdf
 *     bruges-kids/en/kids-letter.pdf
 *     bruges-kids/en/companions.pdf
 *
 *   {
 *     "files": [
 *       { "slug": "bruges-kids", "locale": "en", "role": "kids-a4" },
 *       { "slug": "bruges-kids", "locale": "en", "role": "kids-letter" },
 *       { "slug": "bruges-kids", "locale": "en", "role": "companions" }
 *     ]
 *   }
 *
 * Roles: kids-a4, kids-letter, adult-a4, adult-letter, companions.
 * A bundle needs all five. Kids and adult games need the three that match their kind.
 * Languages are only the ones that product sells (English only for Bruges, Amsterdam, Paris and New York).
 * Without manifest.json the same folder layout is read directly.
 *
 * The product stays a sample until every required file is listed and present.
 * Each file's SHA-256 is stored on ProductFile.
 *
 *   npx tsx scripts/ingest-pdfs.ts ./incoming
 *   npx tsx scripts/ingest-pdfs.ts ./incoming --target r2
 *
 * `--target r2` uploads to the city-adventures-files bucket and updates D1.
 * It does not create the bucket. It refuses to run unless CLOUDFLARE_ACCOUNT_ID,
 * CLOUDFLARE_DATABASE_ID and CLOUDFLARE_D1_TOKEN are set, and wrangler is logged in.
 */
import { execFile } from "node:child_process";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "@prisma/client";
import { contentTypeForExtension, extensionForBytes, planIngest, storageKey } from "../src/lib/ingest-pdfs";
import { resolveStoragePath } from "../src/lib/storage";

const exec = promisify(execFile);
const FILES_BUCKET = "city-adventures-files";

function client(): PrismaClient {
  const token = process.env.CLOUDFLARE_D1_TOKEN;
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  const database = process.env.CLOUDFLARE_DATABASE_ID;
  if (token && account && database) {
    return new PrismaClient({
      adapter: new PrismaD1({
        CLOUDFLARE_D1_TOKEN: token,
        CLOUDFLARE_ACCOUNT_ID: account,
        CLOUDFLARE_DATABASE_ID: database,
      }),
    });
  }
  return new PrismaClient();
}

async function putR2(key: string, file: string, contentType: string) {
  await exec(
    "npx",
    ["wrangler", "r2", "object", "put", `${FILES_BUCKET}/${key}`, "--file", file, "--remote", "--content-type", contentType, "-y"],
    { cwd: process.cwd() },
  );
}

async function main() {
  const folder = process.argv[2];
  const target = process.argv.includes("--target")
    ? process.argv[process.argv.indexOf("--target") + 1]
    : "local";
  if (!folder || (target !== "local" && target !== "r2")) {
    console.error("Usage: npx tsx scripts/ingest-pdfs.ts <folder> [--target local|r2]");
    process.exit(1);
  }
  if (target === "r2") {
    const missing = ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_DATABASE_ID", "CLOUDFLARE_D1_TOKEN"].filter(
      (name) => !process.env[name],
    );
    if (missing.length > 0) {
      console.error(`Refusing remote ingest. Set ${missing.join(", ")}. The bucket is not created by this script.`);
      process.exit(1);
    }
  }

  const plan = await planIngest(path.resolve(folder));
  if (plan.errors.length > 0) {
    for (const error of plan.errors) console.error(error);
    process.exit(1);
  }
  if (plan.files.length === 0) {
    console.error("No PDFs found.");
    process.exit(1);
  }

  const prisma = client();
  try {
    for (const file of plan.files) {
      const key = storageKey(file.slug, file.locale, file.role);
      if (target === "r2") {
        const ext = extensionForBytes(await readFile(file.sourcePath));
        await putR2(key, file.sourcePath, contentTypeForExtension(ext));
      } else {
        const full = resolveStoragePath(key);
        await mkdir(path.dirname(full), { recursive: true });
        await copyFile(file.sourcePath, full);
      }
      const product = await prisma.product.findUnique({ where: { slug: file.slug } });
      if (!product) {
        console.error(`Product ${file.slug} is not in the database. Seed first.`);
        process.exit(1);
      }
      await prisma.productFile.upsert({
        where: { productId_locale_role: { productId: product.id, locale: file.locale, role: file.role } },
        create: {
          productId: product.id,
          locale: file.locale,
          role: file.role,
          filename: file.downloadName,
          storagePath: key,
          bytes: file.bytes,
          sha256: file.sha256,
        },
        update: {
          filename: file.downloadName,
          storagePath: key,
          bytes: file.bytes,
          sha256: file.sha256,
        },
      });
      console.log(`${target === "r2" ? "r2" : "local"} ${key} ${file.sha256}`);
    }

    if (plan.complete.length > 0) {
      await prisma.product.updateMany({
        where: { slug: { in: plan.complete } },
        data: { filesAreSample: false },
      });
    }
    console.log(
      plan.complete.length
        ? `Real files recorded for: ${plan.complete.join(", ")}`
        : "Files stored. products stay samples until every required PDF for that product is in the folder.",
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
