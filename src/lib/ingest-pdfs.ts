import { createHash } from "node:crypto";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { products } from "../../prisma/games";
import { FILE_ROLES, rolesForKind, type FileRole } from "./locales";

export type PlannedPdf = {
  slug: string;
  sku: string;
  locale: string;
  role: FileRole;
  sourcePath: string;
  bytes: number;
  sha256: string;
  /** Customer-facing download name (original Etsy file name when given in the manifest). */
  downloadName: string;
};

/** ".zip" when the bytes are a ZIP archive, otherwise ".pdf". */
export function extensionForBytes(bytes: Buffer): ".zip" | ".pdf" {
  const zip = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  return zip ? ".zip" : ".pdf";
}

export function contentTypeForExtension(ext: string): string {
  return ext === ".zip" ? "application/zip" : "application/pdf";
}

export function storageKey(slug: string, locale: string, role: string): string {
  return path.posix.join("catalog", slug, locale, `${role}.pdf`);
}

function isFileRole(value: string): value is FileRole {
  return (FILE_ROLES as readonly string[]).includes(value);
}

function inside(root: string, target: string): boolean {
  const base = path.resolve(root);
  const full = path.resolve(target);
  return full === base || full.startsWith(base + path.sep);
}

type ManifestFile = { slug?: string; locale?: string; role?: string; file?: string; download_name?: string };

/**
 * Prefer `manifest.json` when it is present. Otherwise read
 * `<root>/<product-slug>/<locale>/<role>.pdf`.
 * A product is complete when every language it sells and every role for its kind is present.
 */
export async function planIngest(root: string): Promise<{ files: PlannedPdf[]; errors: string[]; complete: string[] }> {
  try {
    await access(path.join(root, "manifest.json"));
    return planFromManifest(root);
  } catch {
    return planFromTree(root);
  }
}

async function planFromManifest(root: string): Promise<{ files: PlannedPdf[]; errors: string[]; complete: string[] }> {
  const errors: string[] = [];
  const files: PlannedPdf[] = [];
  const known = new Map(products.map((product) => [product.slug, product]));
  let parsed: { files?: ManifestFile[] };
  try {
    parsed = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8")) as { files?: ManifestFile[] };
  } catch {
    return { files, errors: ["manifest.json is not valid JSON."], complete: [] };
  }
  if (!Array.isArray(parsed.files)) {
    return { files, errors: ["manifest.json needs a files array."], complete: [] };
  }
  const seen = new Set<string>();
  for (const entry of parsed.files) {
    const slug = entry.slug ?? "";
    const locale = entry.locale ?? "";
    const role = entry.role ?? "";
    const relative = entry.file ?? path.posix.join(slug, locale, `${role}.pdf`);
    const product = known.get(slug);
    if (!product) {
      errors.push(`Unknown product in manifest: ${slug || "(missing slug)"}`);
      continue;
    }
    if (!product.fileLocales.includes(locale as (typeof product.fileLocales)[number])) {
      errors.push(`${slug} has no ${locale || "(missing)"} edition in the catalog`);
      continue;
    }
    if (!isFileRole(role) || !rolesForKind(product.kind).includes(role)) {
      errors.push(`${slug} (${product.kind}) does not use role ${role || "(missing)"}`);
      continue;
    }
    const key = `${slug}/${locale}/${role}`;
    if (seen.has(key)) {
      errors.push(`Duplicate manifest row: ${key}`);
      continue;
    }
    seen.add(key);
    const sourcePath = path.resolve(root, relative);
    if (!inside(root, sourcePath)) {
      errors.push(`Refusing a path that leaves the folder: ${relative}`);
      continue;
    }
    let bytes: Buffer;
    try {
      bytes = await readFile(sourcePath);
    } catch {
      errors.push(`Missing file for ${key}: ${relative}`);
      continue;
    }
    files.push({
      slug,
      sku: product.sku,
      locale,
      role,
      sourcePath,
      bytes: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
      downloadName: (entry.download_name ?? `${product.sku}_${locale}_${role}${extensionForBytes(bytes)}`).replace(
        /[^A-Za-z0-9._+-]/g,
        "_",
      ),
    });
  }
  return { files, errors, complete: completeSlugs(files) };
}

async function planFromTree(root: string): Promise<{ files: PlannedPdf[]; errors: string[]; complete: string[] }> {
  const errors: string[] = [];
  const files: PlannedPdf[] = [];
  const known = new Map(products.map((product) => [product.slug, product]));
  let entries;
  try {
    entries = await readdir(root, { withFileTypes: true });
  } catch {
    return { files, errors: [`Folder not found: ${root}`], complete: [] };
  }

  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "manifest.json") continue;
    if (!entry.isDirectory()) {
      errors.push(`Expected a product folder, found a file: ${entry.name}`);
      continue;
    }
    const product = known.get(entry.name);
    if (!product) {
      errors.push(`Unknown product folder: ${entry.name}`);
      continue;
    }
    const productDir = path.join(root, entry.name);
    if (!inside(root, productDir)) {
      errors.push(`Refusing a path that leaves the folder: ${entry.name}`);
      continue;
    }
    const locales = await readdir(productDir, { withFileTypes: true });
    for (const localeEntry of locales) {
      if (localeEntry.name.startsWith(".")) continue;
      if (!localeEntry.isDirectory()) {
        errors.push(`Expected a language folder in ${product.slug}, found ${localeEntry.name}`);
        continue;
      }
      if (!product.fileLocales.includes(localeEntry.name as (typeof product.fileLocales)[number])) {
        errors.push(`${product.slug} has no ${localeEntry.name} edition in the catalog`);
        continue;
      }
      const localeDir = path.join(productDir, localeEntry.name);
      const pdfs = await readdir(localeDir, { withFileTypes: true });
      for (const pdf of pdfs) {
        if (pdf.name.startsWith(".")) continue;
        if (!pdf.isFile() || !pdf.name.endsWith(".pdf")) {
          errors.push(`Expected a PDF named <role>.pdf in ${product.slug}/${localeEntry.name}, found ${pdf.name}`);
          continue;
        }
        const role = pdf.name.slice(0, -4);
        if (!isFileRole(role) || !rolesForKind(product.kind).includes(role)) {
          errors.push(`${product.slug} (${product.kind}) does not use ${pdf.name}`);
          continue;
        }
        const sourcePath = path.join(localeDir, pdf.name);
        const bytes = await readFile(sourcePath);
        files.push({
          slug: product.slug,
          sku: product.sku,
          locale: localeEntry.name,
          role,
          sourcePath,
          bytes: bytes.length,
          sha256: createHash("sha256").update(bytes).digest("hex"),
          downloadName: `${product.sku}_${localeEntry.name}_${role}${extensionForBytes(bytes)}`,
        });
      }
    }
  }

  return { files, errors, complete: completeSlugs(files) };
}

function completeSlugs(files: PlannedPdf[]): string[] {
  return products
    .filter((product) => {
      const required = product.fileLocales.flatMap((locale) =>
        rolesForKind(product.kind).map((role) => `${product.slug}/${locale}/${role}`),
      );
      if (required.length === 0) return false;
      const have = new Set(files.filter((file) => file.slug === product.slug).map((file) => `${file.slug}/${file.locale}/${file.role}`));
      return required.every((key) => have.has(key));
    })
    .map((product) => product.slug);
}
