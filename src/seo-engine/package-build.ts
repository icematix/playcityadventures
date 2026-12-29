/**
 * Turns an import package into guide documents, and guide documents back into a package.
 * Pure: the caller supplies the products and the images it knows.
 */
import { placesInText, usedImageIds } from "./document";
import { GUIDE_LOCALES, type GuideLocale } from "./locales";
import { pageKey, type PageType } from "./page-types";
import {
  guideDocumentSchema,
  packageSchema,
  SCHEMA_VERSION,
  zodProblems,
  type DocumentImage,
  type GuideDocument,
  type GuidePackage,
  type PackageTranslation,
  type Problem,
} from "./schema";

export type StoredImage = {
  ref: string;
  files: { w: number; file: string }[];
  width: number;
  height: number;
  credit: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type BuiltGuide = { key: string; type: PageType; topic: string; locale: GuideLocale; slug: string; document: GuideDocument };

export function parsePackage(input: unknown): { data: GuidePackage; problems: [] } | { data: null; problems: Problem[] } {
  const result = packageSchema.safeParse(input);
  return result.success ? { data: result.data, problems: [] } : { data: null, problems: zodProblems(result.error) };
}

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((value, i) => values.indexOf(value) !== i))];
}

/** References inside the package that point nowhere, and names used twice. */
export function packageProblems(pkg: GuidePackage, stored: ReadonlySet<string>, products: { slug: string; id: string; sku: string; citySlug: string }[]): Problem[] {
  const problems: Problem[] = [];
  const add = (path: string, message: string) => problems.push({ path, message });
  for (const list of ["sources", "images", "places"] as const) {
    for (const name of duplicates(pkg[list].map((row) => row.id))) add(list, `the id "${name}" is used more than once`);
  }
  const images = new Set(pkg.images.map((row) => row.id));
  const places = new Set(pkg.places.map((row) => row.id));
  const sources = new Set(pkg.sources.map((row) => row.id));
  const wantSources = (ids: string[] | undefined, path: string) => {
    for (const name of ids ?? []) if (!sources.has(name)) add(path, `source "${name}" is not in sources`);
  };
  for (const place of pkg.places) wantSources(place.sourceIds, `places.${place.id}`);
  for (const image of pkg.images) if (!image.file && !stored.has(image.id)) add(`images.${image.id}`, "has no file and is not in the image library of this city");
  for (const name of duplicates(pkg.pages.map((page) => pageKey(pkg.citySlug, page.type, page.topic)))) add("pages", `${name} is in the package twice`);

  for (const [i, page] of pkg.pages.entries()) {
    const at = `pages.${i}`;
    const wantImage = (name: string | undefined, path: string, locale?: string) => {
      if (!name) return;
      if (!images.has(name)) add(path, `image "${name}" is not in images`);
      else if (locale && !(pkg.images.find((row) => row.id === name)!.alt as Record<string, string>)[locale]) add(path, `image "${name}" has no alt text in ${locale}`);
    };
    const wantPlace = (name: string, path: string, locale?: string) => {
      if (!places.has(name)) add(path, `place "${name}" is not in places`);
      else if (locale && !(pkg.places.find((row) => row.id === name)!.name as Record<string, string>)[locale]) add(path, `place "${name}" has no name in ${locale}`);
    };
    for (const name of page.products) {
      const product = products.find((row) => row.slug === name || row.id === name || row.sku === name);
      if (!product) add(`${at}.products`, `product "${name}" does not exist in the shop`);
      else if (product.citySlug !== pkg.citySlug) add(`${at}.products`, `product "${name}" belongs to another city`);
    }
    for (const locale of GUIDE_LOCALES) {
      const translation = page.translations[locale] as PackageTranslation | undefined;
      if (!translation) continue;
      const here = `${at}.translations.${locale}`;
      wantImage(translation.heroImageId ?? page.heroImageId, `${here}.heroImageId`, locale);
      for (const name of [...(page.route?.placeIds ?? []), ...(page.placeIds ?? [])]) wantPlace(name, `${here} (route/placeIds)`, locale);
      for (const name of duplicates(translation.sections.map((section) => section.id))) add(`${here}.sections`, `section id "${name}" is used twice`);
      for (const section of translation.sections) {
        for (const [b, block] of section.blocks.entries()) {
          const path = `${here}.sections.${section.id}.blocks.${b}`;
          if (block.type === "image") wantImage(block.imageId, path, locale);
          if (block.type === "place") {
            wantPlace(block.placeId, path, locale);
            wantImage(block.imageId, path, locale);
            for (const fact of block.facts ?? []) wantSources(fact.sourceId ? [fact.sourceId] : [], path);
          }
          if (block.type === "route" && !page.route) add(path, "route block without a route on the page");
        }
      }
      for (const [p, row] of translation.practical.entries()) wantSources(row.sourceIds, `${here}.practical.${p}`);
    }
  }
  return problems;
}

/** The package cut into one small package per guide and language, each with only what that guide uses. */
export function splitPackage(pkg: GuidePackage): { key: string; locale: GuideLocale; slug: string; title: string; pkg: GuidePackage }[] {
  return pkg.pages.flatMap((page) =>
    GUIDE_LOCALES.flatMap((locale) => {
      const translation = page.translations[locale] as PackageTranslation | undefined;
      if (!translation) return [];
      const images = new Set(usedImageIds({ ...translation, heroImageId: translation.heroImageId ?? page.heroImageId } as GuideDocument));
      const places = new Set([...(page.route?.placeIds ?? []), ...(page.placeIds ?? []), ...placesInText(translation)]);
      const part = { ...pkg, images: pkg.images.filter((row) => images.has(row.id)), places: pkg.places.filter((row) => places.has(row.id)), pages: [{ ...page, translations: { [locale]: translation } }] };
      return [{ key: pageKey(pkg.citySlug, page.type, page.topic), locale, slug: translation.slug, title: translation.h1, pkg: part as GuidePackage }];
    }),
  );
}

/** Sources that are cited, plus all sources when nothing is cited by id. */
function citedSources(doc: Pick<GuideDocument, "sections" | "practical" | "places">, all: GuidePackage["sources"]): GuidePackage["sources"] {
  const ids = new Set<string>();
  for (const place of doc.places) for (const name of place.sourceIds ?? []) ids.add(name);
  for (const row of doc.practical) for (const name of row.sourceIds ?? []) ids.add(name);
  for (const section of doc.sections) for (const block of section.blocks) if (block.type === "place") for (const fact of block.facts ?? []) if (fact.sourceId) ids.add(fact.sourceId);
  return ids.size > 0 ? all.filter((source) => ids.has(source.id)) : all;
}

export function buildGuides(pkg: GuidePackage, stored: ReadonlyMap<string, StoredImage>, products: { slug: string; id: string; sku: string }[]): BuiltGuide[] {
  const built: BuiltGuide[] = [];
  for (const page of pkg.pages) {
    for (const locale of GUIDE_LOCALES) {
      const translation = page.translations[locale] as PackageTranslation | undefined;
      if (!translation) continue;
      const heroImageId = translation.heroImageId ?? page.heroImageId;
      const base = { ...translation, heroImageId };
      const images: Record<string, DocumentImage> = {};
      for (const name of usedImageIds(base as GuideDocument)) {
        const row = pkg.images.find((image) => image.id === name)!;
        const file = stored.get(name);
        images[name] = {
          alt: (row.alt as Record<string, string>)[locale],
          files: file?.files ?? [],
          width: file?.width ?? 0,
          height: file?.height ?? 0,
          credit: row.credit,
          license: row.license,
          licenseUrl: row.licenseUrl ?? "",
          sourceUrl: row.sourceUrl ?? "",
        };
      }
      const placeIds = [...new Set([...(page.route?.placeIds ?? []), ...placesInText(translation), ...(page.placeIds ?? [])])];
      const places = placeIds.map((name) => {
        const row = pkg.places.find((place) => place.id === name)!;
        const note = (row.note as Record<string, string> | undefined)?.[locale];
        return { id: row.id, name: (row.name as Record<string, string>)[locale], lat: row.lat, lng: row.lng, ...(note ? { note } : {}), ...(row.sourceIds ? { sourceIds: row.sourceIds } : {}) };
      });
      const routeText = (page.route?.text as Record<string, string> | undefined)?.[locale];
      built.push({
        key: pageKey(pkg.citySlug, page.type, page.topic),
        type: page.type,
        topic: page.topic ?? "",
        locale,
        slug: translation.slug,
        document: guideDocumentSchema.parse({
          ...base,
          images,
          places,
          ...(page.route ? { route: { placeIds: page.route.placeIds, ...(routeText ? { text: routeText } : {}) } } : {}),
          products: page.products.map((name) => products.find((row) => row.slug === name || row.id === name || row.sku === name)?.slug ?? name),
          sources: citedSources({ ...base, places } as GuideDocument, pkg.sources),
          ...(page.overlap ? { overlap: page.overlap } : {}),
          reviewBy: page.reviewBy ?? "",
        }),
      });
    }
  }
  return built;
}

/** Writes stored guides as one import package: the way back out, for Grok or as a back-up. */
export function exportPackage(input: {
  packageId: string;
  citySlug: string;
  guides: { type: PageType; topic: string; locale: GuideLocale; document: GuideDocument }[];
}): { pkg: GuidePackage; files: { path: string; file: string }[] } {
  type Row = Record<string, unknown>;
  const sources = new Map<string, Row>();
  const images = new Map<string, Row & { alt: Record<string, string> }>();
  const places = new Map<string, Row & { name: Record<string, string>; note?: Record<string, string> }>();
  const pages = new Map<string, Row & { translations: Record<string, unknown> }>();
  const files = new Map<string, string>();
  for (const { type, topic, locale, document: doc } of input.guides) {
    for (const source of doc.sources) sources.set(source.id, source);
    for (const [name, image] of Object.entries(doc.images)) {
      const largest = image.files.at(-1)?.file;
      const path = largest ? `images/${name}.${largest.split(".").pop()}` : undefined;
      if (largest && path) files.set(path, largest);
      const row = images.get(name) ?? { id: name, ...(path ? { file: path } : {}), alt: {}, credit: image.credit, license: image.license };
      row.alt[locale] = image.alt;
      if (image.licenseUrl) row.licenseUrl = image.licenseUrl;
      if (image.sourceUrl) row.sourceUrl = image.sourceUrl;
      images.set(name, row);
    }
    for (const place of doc.places) {
      const row = places.get(place.id) ?? { id: place.id, name: {}, lat: place.lat, lng: place.lng };
      row.name[locale] = place.name;
      if (place.note) row.note = { ...row.note, [locale]: place.note };
      if (place.sourceIds) row.sourceIds = place.sourceIds;
      places.set(place.id, row);
    }
    const key = pageKey(input.citySlug, type, topic);
    const page = pages.get(key) ?? {
      type,
      ...(topic ? { topic } : {}),
      heroImageId: doc.heroImageId,
      products: doc.products,
      ...(doc.route ? { route: { placeIds: doc.route.placeIds, text: {} as Record<string, string> } } : {}),
      placeIds: doc.places.map((place) => place.id),
      ...(doc.overlap ? { overlap: doc.overlap } : {}),
      ...(doc.reviewBy ? { reviewBy: doc.reviewBy } : {}),
      translations: {},
    };
    if (doc.route?.text) (page.route as { text: Record<string, string> }).text[locale] = doc.route.text;
    const { images: _i, places: _p, route: _r, products: _pr, sources: _s, overlap: _o, reviewBy: _rb, ...translation } = doc;
    void [_i, _p, _r, _pr, _s, _o, _rb];
    page.translations[locale] = translation;
    pages.set(key, page);
  }
  const pkg = {
    schemaVersion: SCHEMA_VERSION,
    packageId: input.packageId,
    citySlug: input.citySlug,
    sources: [...sources.values()],
    images: [...images.values()],
    places: [...places.values()],
    pages: [...pages.values()],
  } as unknown as GuidePackage;
  return { pkg, files: [...files].map(([path, file]) => ({ path, file })) };
}
