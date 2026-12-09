import { readFileSync } from "node:fs";
import path from "node:path";
import { products } from "../../prisma/games";
import { storageKey } from "./ingest-pdfs";
import { rolesForKind } from "./locales";

export type CatalogFile = { key: string; bytes: number; sha256: string; type: "zip" | "pdf" };

export type LinkedFile = {
  slug: string;
  locale: string;
  role: string;
  storagePath: string;
  filename: string;
  bytes: number;
  sha256: string;
};

export function customerFilename(slug: string, locale: string, role: string, type: "zip" | "pdf"): string {
  return `City-Adventures_${slug}_${locale}_${role}.${type}`;
}

/**
 * Match the R2 objects recorded in prisma/catalog-files.json to the products
 * the shop sells. A product is complete when every role for its kind exists
 * in every language it sells.
 */
export function planCatalogLink(files: CatalogFile[]) {
  const byKey = new Map(files.map((file) => [file.key, file]));
  const used = new Set<string>();
  const linked: LinkedFile[] = [];
  const complete: string[] = [];
  const missing: string[] = [];
  for (const product of products) {
    let whole = true;
    for (const locale of product.fileLocales) {
      for (const role of rolesForKind(product.kind)) {
        const key = storageKey(product.slug, locale, role);
        const file = byKey.get(key);
        if (!file) {
          whole = false;
          missing.push(key);
          continue;
        }
        used.add(key);
        linked.push({
          slug: product.slug,
          locale,
          role,
          storagePath: key,
          filename: customerFilename(product.slug, locale, role, file.type),
          bytes: file.bytes,
          sha256: file.sha256,
        });
      }
    }
    if (whole) complete.push(product.slug);
  }
  const unsold = files.map((file) => file.key).filter((key) => !used.has(key));
  return { linked, complete, missing, unsold };
}

export function readCatalogFiles(root = process.cwd()): CatalogFile[] {
  const raw = JSON.parse(readFileSync(path.join(root, "prisma", "catalog-files.json"), "utf8")) as {
    files: CatalogFile[];
  };
  return raw.files;
}
