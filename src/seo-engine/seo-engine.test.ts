import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { strToU8, zipSync } from "fflate";
import { staticProducts } from "@/lib/catalog-static";
import { strayFileRewrite } from "@/lib/stray-paths";
import { documentTexts, similarity, textSignature } from "./document";
import { credits, leadingTouch, readJourney, trafficChannel, withClick, withView, type Journey } from "./journey";
import { GUIDE_LABELS } from "./labels";
import { GUIDE_LOCALES, guidePath, isGuideOnlyPath } from "./locales";
import { buildGuides, exportPackage, packageProblems, parsePackage, splitPackage, type StoredImage } from "./package-build";
import { shownStatus } from "./page-types";
import { checkGuide, checkSimilar, typedPrices, type QualityContext } from "./quality";
import { schemaFile } from "./schema-file";
import type { GuideDocument, GuidePackage } from "./schema";
import { guideEntries } from "./sitemap";
import { linkAllowed, parseInline } from "./text";
import { imageKind, openZip, parseJsonFile } from "./zip";

const example = () => JSON.parse(readFileSync("docs/seo-engine/BRUGES_EXAMPLE_IMPORT.json", "utf8")) as GuidePackage;
const products = staticProducts("en").map((row) => ({ id: row.slug, slug: row.slug, sku: row.sku, citySlug: row.destinationSlug, kind: row.kind as string, priceCents: row.priceGrossBeCents, published: true }));
const stored = new Map<string, StoredImage>(
  example().images.map((row) => [row.id, { ref: row.id, files: [{ w: 1600, file: "0123456789abcdef-1600.webp" }], width: 1600, height: 1000, credit: row.credit, license: row.license, licenseUrl: "", sourceUrl: "" }]),
);
const built = () => buildGuides(parsePackage(example()).data!, stored, products);
const guide = (key = "bruges:one-day-itinerary", locale = "nl") => built().find((row) => row.key === key && row.locale === locale)!;

function context(over: Partial<QualityContext> = {}): QualityContext {
  return {
    today: "2026-12-29",
    pageKey: "bruges:one-day-itinerary",
    pageType: "one-day-itinerary",
    citySlug: "bruges",
    locale: "nl",
    translationId: "me",
    liveSlug: null,
    products,
    cities: [{ slug: "bruges", countrySlug: "belgium", available: true }],
    knownPaths: new Set(["/faq"]),
    blog: [{ path: "/blog/bruges-with-kids", citySlug: "bruges" }],
    teaser: true,
    guides: built().filter((row) => !(row.key === "bruges:one-day-itinerary" && row.locale === "nl")).map((row) => ({ id: `${row.key}/${row.locale}`, key: row.key, citySlug: "bruges", locale: row.locale, slug: row.slug, liveSlug: null, title: row.document.h1, metaTitle: row.document.metaTitle, metaDescription: row.document.metaDescription, signature: textSignature(row.document) })),
    ...over,
  };
}
const codes = (doc: GuideDocument, over?: Partial<QualityContext>) => checkGuide(doc, context(over)).filter((row) => row.level === "error").map((row) => row.code);

test("the committed schema file is the one the code generates", () => {
  assert.equal(readFileSync("docs/seo-engine/SEO_ENGINE_SCHEMA_V1.json", "utf8"), schemaFile());
});

test("the Bruges example is a valid package of six guides", () => {
  const { data, problems } = parsePackage(example());
  assert.deepEqual(problems, []);
  assert.deepEqual(packageProblems(data!, new Set(), products), []);
  assert.equal(built().length, 6);
  assert.equal(new Set(built().map((row) => row.document.metaTitle)).size, 6);
});

test("the Bruges guides pass every quality check, and a guide about an existing article waits for a decision", () => {
  for (const row of built()) {
    const where = { pageKey: row.key, pageType: row.type, locale: row.locale, translationId: `${row.key}/${row.locale}` };
    assert.deepEqual(codes(row.document, where), [], where.translationId);
    if (row.type === "family-guide") assert.deepEqual(codes({ ...row.document, overlap: undefined }, where), ["overlap"], where.translationId);
  }
});

test("unknown fields, HTML, scripts and http links are refused", () => {
  const change = (edit: (pkg: ReturnType<typeof example>) => void) => {
    const pkg = example();
    edit(pkg);
    return parsePackage(pkg).problems.length;
  };
  const nl = (pkg: GuidePackage) => pkg.pages[0].translations.nl!;
  assert.ok(change((pkg) => Object.assign(pkg, { extra: 1 })) > 0);
  assert.ok(change((pkg) => void (nl(pkg).intro = "Hallo <img src=x onerror=alert(1)>")) > 0);
  assert.ok(change((pkg) => void (nl(pkg).intro = "Hallo &lt;script&gt;")) > 0);
  assert.ok(change((pkg) => void (pkg.sources[0].url = "http://example.com")) > 0);
  assert.ok(change((pkg) => void (pkg.images[0].file = "images/../../etc/passwd.jpg")) > 0);
  assert.ok(change((pkg) => void (nl(pkg).slug = "Brugge Met Kinderen")) > 0);
  assert.ok(change((pkg) => void (pkg.pages[0].type = "seasonal-guide")) > 0, "needs a topic");
});

test("references that point nowhere are reported", () => {
  const pkg = example();
  pkg.pages[0].products = ["bruges-kids", "nope", "paris-kids"];
  pkg.pages[0].heroImageId = "missing";
  const text = packageProblems(pkg, new Set(), products).map((row) => row.message).join("\n");
  assert.match(text, /"nope" does not exist/);
  assert.match(text, /"paris-kids" belongs to another city/);
  assert.match(text, /image "missing" is not in images/);
});

test("products may be named by slug, id or sku", () => {
  const pkg = example();
  pkg.pages[0].products = ["CA-BRU-KID"];
  assert.deepEqual(packageProblems(pkg, new Set(), products), []);
  assert.deepEqual(buildGuides(pkg, stored, products)[0].document.products, ["bruges-kids"]);
});

test("export and import give the same guides", () => {
  const before = built();
  const { pkg } = exportPackage({ packageId: "x", citySlug: "bruges", guides: before });
  const again = parsePackage(JSON.parse(JSON.stringify(pkg)));
  assert.deepEqual(again.problems, []);
  const after = buildGuides(again.data!, stored, products);
  for (const row of before) {
    const twin = after.find((item) => item.key === row.key && item.locale === row.locale)!;
    assert.equal(twin.document.h1, row.document.h1);
    assert.deepEqual(twin.document.sections, row.document.sections);
    assert.deepEqual(twin.document.route, row.document.route);
    assert.deepEqual(twin.document.sources.map((item) => item.id).sort(), row.document.sources.map((item) => item.id).sort());
  }
});

test("a split package still builds the same documents", () => {
  const parts = splitPackage(parsePackage(example()).data!);
  assert.equal(parts.length, 6);
  for (const part of parts) {
    const { data, problems } = parsePackage(JSON.parse(JSON.stringify(part.pkg)));
    assert.deepEqual(problems, []);
    assert.deepEqual(packageProblems(data!, new Set(), products), []);
    assert.deepEqual(buildGuides(data!, stored, products)[0].document, guide(part.key, part.locale).document);
  }
});

test("quality: prices, claims, links, images and metadata", () => {
  const doc = () => guide().document;
  const edit = (change: (d: GuideDocument) => void, over?: Partial<QualityContext>) => {
    const d = structuredClone(doc());
    change(d);
    return codes(d, over);
  };
  assert.deepEqual(codes(doc()), []);
  assert.ok(edit((d) => void (d.intro = "Het spel kost €9,95.")).includes("price-typed"));
  assert.ok(edit((d) => void (d.intro = "Het spel kost {{price:paris-kids}}.")).includes("price-unknown-product"));
  assert.ok(edit((d) => void (d.intro = "Al 500 tevreden gezinnen.")).includes("claim"));
  assert.ok(edit((d) => void (d.intro = "Zie [de Engelse pagina](/en/faq).")).includes("language-link"));
  assert.ok(edit((d) => void (d.intro = "Zie [niets](/bestaat-niet).")).includes("link-broken"));
  assert.ok(edit((d) => void (d.related[0].to = "guide:bruges:nothing")).includes("link-broken"));
  assert.ok(edit((d) => void (d.images[d.heroImageId!].credit = "")).includes("image-credit-missing"));
  assert.ok(edit((d) => void (d.images[d.heroImageId!].files = [])).includes("image-file-missing"));
  assert.ok(edit((d) => void (d.places[0].lat = 48.85)).includes("place-far"));
  assert.ok(edit((d) => void (d.metaTitle = guide("bruges:family-guide").document.metaTitle)).includes("meta-title-duplicate"));
  assert.ok(edit((d) => void (d.products = [])).includes("product-missing"));
  assert.ok(edit(() => undefined, { products: products.map((row) => ({ ...row, published: false })) }).includes("product-offline"));
  assert.ok(edit(() => undefined, { cities: [] }).includes("city-unavailable"));
  assert.ok(checkGuide(doc(), context({ today: "2027-12-29" })).some((row) => row.code === "source-old"));
});

test("a copied guide is recognised, two different guides are not", () => {
  const a = textSignature(guide().document);
  const copy = structuredClone(guide().document);
  copy.h1 = "Een andere titel";
  assert.ok(similarity(a, textSignature(copy)) > 0.9);
  assert.ok(similarity(a, textSignature(guide("bruges:family-guide").document)) < 0.2);
  assert.equal(checkSimilar(textSignature(copy), context({ guides: [{ ...context().guides[0], locale: "nl", signature: a }] })).length, 1);
});

test("museum prices are fine, game prices are recognised", () => {
  assert.deepEqual(typedPrices("€ 15 of 9,95 €, €14.95"), [1500, 995, 1495]);
});

test("the text format never yields a dangerous link", () => {
  for (const bad of ["javascript:alert(1)", "//evil.example", "http://a.be", "data:text/html,x", "/a\"b"]) assert.equal(linkAllowed(bad), false, bad);
  assert.deepEqual(parseInline("[klik](javascript:x)"), [{ kind: "text", text: "klik" }]);
  assert.deepEqual(parseInline("a **b** {{price:bruges-kids}}").map((row) => row.kind), ["text", "bold", "text", "price"]);
});

test("ZIP: one JSON at the top, only real images, no paths", async () => {
  const jpg = new Uint8Array(64);
  jpg.set([0xff, 0xd8, 0xff, 0xe0]);
  const ok = await openZip(zipSync({ "package.json": strToU8("{}"), "images/a.jpg": jpg, "../evil.sh": strToU8("x") }));
  assert.deepEqual([...ok.images.keys()], ["images/a.jpg"]);
  assert.deepEqual(ok.ignored, ["../evil.sh"]);
  await assert.rejects(openZip(zipSync({ "a.json": strToU8("{}"), "b.json": strToU8("{}") })));
  await assert.rejects(openZip(zipSync({ "a.json": strToU8("{}"), "images/a.jpg": strToU8("<svg onload=alert(1)>".padEnd(64)) })));
  await assert.rejects(openZip(zipSync(Object.fromEntries(Array.from({ length: 90 }, (_, i) => [`f${i}.txt`, strToU8("x")])))));
  await assert.rejects(openZip(strToU8("no zip")));
  assert.throws(() => parseJsonFile("{oops"));
  assert.equal(imageKind(strToU8("<html>".padEnd(64))), null);
});

test("addresses per language; Spanish and Italian paths stay out of the shop's language handling", () => {
  assert.deepEqual(GUIDE_LOCALES.map((locale) => guidePath(locale, "x")), ["/nl/gidsen/x", "/en/guides/x", "/fr/guides/x", "/de/reisefuehrer/x", "/es/guias/x", "/it/guide/x"]);
  assert.equal(isGuideOnlyPath("/es/guias/x"), true);
  assert.equal(isGuideOnlyPath("/es/adventures"), false);
  assert.equal(isGuideOnlyPath("/nl/gidsen/x"), false);
  assert.equal(strayFileRewrite("/guide-images/0123456789abcdef-1600.webp", null), null);
});

test("every label exists in all six languages, with the same blanks", () => {
  const blanks = (value: unknown) => (String(value).match(/\{\w+\}/g) ?? []).sort().join();
  for (const locale of GUIDE_LOCALES) {
    assert.deepEqual(Object.keys(GUIDE_LABELS[locale]).sort(), Object.keys(GUIDE_LABELS.nl).sort(), locale);
    for (const [key, value] of Object.entries(GUIDE_LABELS[locale])) assert.equal(blanks(value), blanks(GUIDE_LABELS.nl[key as keyof typeof GUIDE_LABELS.nl]), `${locale}.${key}`);
  }
});

test("the sitemap links only published siblings, both ways, with English as default", () => {
  const at = new Date("2026-12-29");
  const [nl, en] = guideEntries("https://x.be", [
    { pageId: "p", locale: "nl", slug: "a", updatedAt: at },
    { pageId: "p", locale: "en", slug: "b", updatedAt: at },
  ] as Parameters<typeof guideEntries>[1]);
  assert.deepEqual(nl.alternates, en.alternates);
  assert.deepEqual(nl.alternates!.languages, { nl: "https://x.be/nl/gidsen/a", en: "https://x.be/en/guides/b", "x-default": "https://x.be/en/guides/b" });
});

test("traffic channels", () => {
  const of = (host: string, rest = {}) => trafficChannel({ referrerHost: host, ...rest });
  assert.equal(of("www.google.be"), "organic");
  assert.equal(of("www.google.be", { clickId: true }), "paid");
  assert.equal(of("www.google.be", { medium: "cpc" }), "paid");
  assert.equal(of("l.instagram.com"), "social");
  assert.equal(of(""), "direct");
  assert.equal(of("www.google.be", { partner: true }), "partner");
  assert.equal(of("blog.example"), "other");
});

test("one order has at most one direct guide", () => {
  let journey: Journey = readJourney(null, 0);
  const day = 86_400_000;
  journey = withView(journey, { guide: "bruges:family-guide", locale: "nl", channel: "organic" }, day);
  journey = withClick(journey, "bruges:family-guide", "nl", day + 1);
  journey = withView(journey, { guide: "bruges:one-day-itinerary", locale: "nl", channel: "direct" }, day + 2);
  assert.equal(leadingTouch(journey)?.guide, "bruges:family-guide");
  assert.deepEqual(credits(journey).map((row) => row.role), ["direct", "assisted"]);
  assert.equal(readJourney(JSON.stringify(journey), day * 40).touches.length, 0, "forgotten after 30 days");
  assert.deepEqual(readJourney("{bad", 0), { touches: [], sent: [] });
});

test("a published guide past its review date needs an update", () => {
  assert.equal(shownStatus({ status: "published", liveSlug: "a", reviewBy: "2026-01-01" }, "2026-12-29"), "update");
  assert.equal(shownStatus({ status: "draft", liveSlug: null, reviewBy: "2026-01-01" }, "2026-12-29"), "draft");
  assert.equal(shownStatus(null, "2026-12-29"), "todo");
});

test("the guides never claim a tested route, a review or a visitor number", () => {
  for (const row of built()) for (const { text } of documentTexts(row.document)) assert.doesNotMatch(text, /getest|tested|hebben (?:wij|we) gewandeld|\breviews?\b|★/i);
});
