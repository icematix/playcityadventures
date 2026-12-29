import assert from "node:assert/strict";
import test from "node:test";
import { GET as getLlms } from "../app/llms.txt/route";
import { GET as getIndexNow } from "../app/8b389990a084c5699161513685f0126d.txt/route";
import { cityFaq } from "../content/city-faq";
import { catalogDestinationSummary } from "./destination-copy";
import { INDEXNOW_KEY } from "./indexnow";
import { llmsTxt } from "./llms-txt";
import { ASSET_VERSION, previewPages } from "../content/previews";
import { routing } from "../i18n/routing";
import {
  chooseSeoTitle,
  clipMetaDescription,
  DESCRIPTION_MAX_CHARS,
  languageAlternates,
  ogImage,
  organizationJsonLd,
  pageMetadata,
  productJsonLd,
  renderedSeoTitle,
  seoCharCount,
  SITEMAP_LAST_MODIFIED,
  sitemapLanguageAlternates,
  TITLE_MAX_CHARS,
  touristTripJsonLd,
} from "./seo";
import { destinations, products, SHELF_CENTS } from "../../prisma/games";
import { GAME_HIGHLIGHTS } from "../content/game-highlights";
import { legalDocument, legalSlugs } from "../content/legal";
import { listBlogPosts } from "./blog";
import { staticDestination, staticProduct } from "./catalog-static";
import { formatMoney, countryName } from "./money";
import { COUNTRY_SLUG } from "./places";
import { TEASER_LANDING, TEASER_LANGS } from "./teaser";
import nlMessages from "../../messages/nl.json";
import enMessages from "../../messages/en.json";
import frMessages from "../../messages/fr.json";
import deMessages from "../../messages/de.json";

test("llms.txt lists the catalog cities, prices and key pages", async () => {
  const response = await getLlms();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
  const body = await response.text();
  assert.equal(body, llmsTxt());
  for (const city of ["Bruges", "Amsterdam", "Paris", "New York", "London", "Rome", "Barcelona", "Venice"]) {
    assert.match(body, new RegExp(city));
  }
  assert.match(body, /€9\.95/);
  assert.match(body, /€14\.95/);
  assert.match(body, /€19\.95/);
  assert.match(body, /https:\/\/playcityadventures.com\/en\/how-it-works/);
  assert.match(body, /https:\/\/playcityadventures.com\/en\/faq/);
  assert.match(body, /https:\/\/playcityadventures.com\/en\/blog/);
  assert.match(body, /https:\/\/playcityadventures.com\/en\/partners/);
  assert.match(body, /Barcelona.*English-only/);
  assert.match(body, /Venice.*English-only/);
});

test("IndexNow key file returns the 32-character key", async () => {
  assert.match(INDEXNOW_KEY, /^[a-f0-9]{32}$/);
  const response = await getIndexNow();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(await response.text(), INDEXNOW_KEY);
});

test("sitemap language map includes x-default English URLs and a lastmod date", () => {
  const languages = sitemapLanguageAlternates("https://playcityadventures.com", "/destinations/belgium/bruges");
  assert.equal(languages["x-default"], "https://playcityadventures.com/en/destinations/belgium/bruges");
  assert.equal(languages.en, languages["x-default"]);
  assert.equal(Number.isNaN(SITEMAP_LAST_MODIFIED.getTime()), false);
  assert.match(SITEMAP_LAST_MODIFIED.toISOString(), /^\d{4}-\d{2}-\d{2}T/);
});

test("HTML and sitemap x-default both point at the English URL, and middleware Link headers stay off", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://playcityadventures.com";
  assert.equal(routing.alternateLinks, false);
  for (const path of ["", "/adventures/bruges-kids", "/adventures/prague-bundle", "/destinations/cz/prague", "/destinations/de"]) {
    const html = languageAlternates(path);
    const sitemap = sitemapLanguageAlternates("https://playcityadventures.com", path);
    assert.equal(html["x-default"], `https://playcityadventures.com/en${path}`);
    assert.equal(sitemap["x-default"], html["x-default"]);
    assert.equal(html.en, html["x-default"]);
    assert.equal(sitemap.en, sitemap["x-default"]);
  }
  const metadata = pageMetadata({
    locale: "nl",
    path: "/adventures/bruges-bundle",
    title: "Bundle",
    description: "Two games",
  });
  assert.equal(metadata.alternates?.languages?.["x-default"], "https://playcityadventures.com/en/adventures/bruges-bundle");
  assert.equal(metadata.alternates?.canonical, "https://playcityadventures.com/nl/adventures/bruges-bundle");
});

test("Product JSON-LD is complete for single games and bundles in every shop language", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://playcityadventures.com";
  const cases = [
    { slug: "bruges-kids", city: "bruges", kind: "kids" as const, price: 995 },
    { slug: "bruges-bundle", city: "bruges", kind: "bundle" as const, price: 1995 },
    { slug: "prague-kids", city: "prague", kind: "kids" as const, price: 995 },
    { slug: "prague-bundle", city: "prague", kind: "bundle" as const, price: 1995 },
  ];
  for (const locale of ["nl", "en", "fr", "de"] as const) {
    for (const item of cases) {
      const product = staticProduct(item.slug, locale);
      const name = product?.name ?? `${item.city} ${item.kind}`;
      const description = product?.summary ?? `${name} in ${item.city}`;
      const preview = previewPages(item.city, item.kind === "bundle" ? "kids" : item.kind, locale)[0];
      const url = `https://playcityadventures.com/${locale}/adventures/${item.slug}`;
      const data = productJsonLd({
        name,
        description,
        image: preview ? preview.src : ogImage(locale, item.city),
        url,
        priceCents: product?.priceGrossBeCents ?? item.price,
        sku: product?.sku,
      });
      assert.equal(data["@context"], "https://schema.org");
      assert.equal(data["@type"], "Product");
      assert.equal(data.name, name);
      assert.equal(data.description, description);
      assert.equal(typeof data.image, "string");
      assert.match(String(data.image), /^https:\/\/playcityadventures\.com\//);
      assert.equal(data.url, url);
      assert.deepEqual(data.brand, { "@type": "Brand", name: "City Adventures" });
      assert.equal(data.offers["@type"], "Offer");
      assert.equal(data.offers.price, ((product?.priceGrossBeCents ?? item.price) / 100).toFixed(2));
      assert.equal(data.offers.priceCurrency, "EUR");
      assert.equal(data.offers.availability, "https://schema.org/InStock");
      assert.equal(data.offers.url, url);
      assert.equal("aggregateRating" in data, false);
      assert.equal("review" in data, false);
    }
  }
});

test("share images carry the shared asset version", () => {
  assert.match(ogImage("en"), new RegExp(`/og/site-en\\.jpg\\?v=${ASSET_VERSION}$`));
  assert.match(ogImage("nl", "prague"), new RegExp(`/og/prague-nl\\.jpg\\?v=${ASSET_VERSION}$`));
});

test("Organization JSON-LD lists the exact sameAs profiles", () => {
  const data = organizationJsonLd();
  assert.deepEqual(data.sameAs, [
    "https://www.pinterest.com/smartformkit/",
    "https://www.etsy.com/shop/SmartFormKit",
    "https://smartformkit.wordpress.com",
    "https://www.quora.com/profile/SmartFormKit",
    "https://www.instagram.com/playcityadventures.eu/",
    "https://playcityadventures.substack.com",
  ]);
});

test("TouristTrip JSON-LD uses only stated start and finish", () => {
  const trip = touristTripJsonLd({
    name: "The Secret of the Golden Dragon",
    description: "Kids game",
    url: "https://playcityadventures.com/en/adventures/bruges-kids",
    city: "Bruges",
    stops: 12,
    routeFrom: "Markt",
    routeTo: "Minnewater",
  });
  assert.equal(trip?.["@type"], "TouristTrip");
  assert.equal(trip?.itinerary.numberOfItems, 12);
  assert.equal(trip?.itinerary.itemListElement[0]?.item.name, "Markt");
  assert.equal(trip?.itinerary.itemListElement[1]?.item.name, "Minnewater");
  assert.equal(
    touristTripJsonLd({
      name: "Adult",
      description: "Adult game",
      url: "https://playcityadventures.com/en/adventures/bruges-adult",
      city: "Bruges",
      stops: 12,
      routeFrom: "not stated",
      routeTo: "not stated",
    }),
    null,
  );
});

test("city FAQs are city-specific in every shop language", () => {
  const bruges = cityFaq("bruges", "en");
  const barcelona = cityFaq("barcelona", "en");
  assert.equal(bruges.length, 4);
  assert.notEqual(bruges[0]?.q, barcelona[0]?.q);
  assert.match(bruges[0]?.a ?? "", /12 checkpoints/);
  assert.match(bruges[0]?.a ?? "", /2\.5 km/);
  assert.match(bruges[1]?.a ?? "", /Markt/);
  assert.match(bruges[1]?.a ?? "", /Minnewater/);
  assert.match(barcelona[1]?.a ?? "", /Palau de la Música Catalana/);
  assert.match(barcelona[1]?.a ?? "", /Plaça Reial/);
  assert.match(barcelona[3]?.a ?? "", /English/);
  assert.doesNotMatch(barcelona[3]?.a ?? "", /Dutch, English, French and German/);

  for (const locale of ["nl", "en", "fr", "de"] as const) {
    for (const city of destinations) {
      const items = cityFaq(city.slug, locale);
      assert.equal(items.length, 4, `${city.slug} ${locale}`);
      assert.ok(items.every((item) => item.q && item.a));
      const blob = items.map((item) => `${item.q} ${item.a}`).join(" ").toLowerCase();
      assert.equal(blob.includes("walked"), false);
      assert.equal(blob.includes("hand-drawn"), false);
    }
  }
});

test("Barcelona and Venice destination intros follow the family-guide style", () => {
  for (const locale of ["nl", "en", "fr", "de"] as const) {
    const barcelona = catalogDestinationSummary("barcelona", locale)?.text ?? "";
    const venice = catalogDestinationSummary("venice", locale)?.text ?? "";
    const bruges = catalogDestinationSummary("bruges", locale)?.text ?? "";
    assert.ok(barcelona.length > 40);
    assert.ok(venice.length > 40);
    assert.match(bruges.toLowerCase(), /guide|gids|guide|führer/);
    if (locale === "en") {
      assert.match(barcelona, /family guide/);
      assert.match(barcelona, /Palau de la Música Catalana/);
      assert.match(barcelona, /Plaça Reial/);
      assert.match(venice, /family guide/);
      assert.match(venice, /Campo della Madonna dell’Orto/);
      assert.match(venice, /Campo Santa Maria Formosa/);
    }
    assert.equal(barcelona.toLowerCase().includes("walked"), false);
    assert.equal(venice.toLowerCase().includes("walked"), false);
  }
});

const META = {
  nl: nlMessages.meta,
  en: enMessages.meta,
  fr: frMessages.meta,
  de: deMessages.meta,
} as const;

const EXTRA_CITIES = [
  { slug: "prague", countryCode: "CZ", name: { nl: "Praag", en: "Prague", fr: "Prague", de: "Prag" } },
  { slug: "florence", countryCode: "IT", name: { nl: "Firenze", en: "Florence", fr: "Florence", de: "Florenz" } },
  { slug: "berlin", countryCode: "DE", name: { nl: "Berlijn", en: "Berlin", fr: "Berlin", de: "Berlin" } },
  { slug: "porto", countryCode: "PT", name: { nl: "Porto", en: "Porto", fr: "Porto", de: "Porto" } },
] as const;

function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? `{${key}}`));
}

function assertTitle(label: string, title: string, absoluteTitle = false) {
  const rendered = renderedSeoTitle(title, absoluteTitle);
  assert.ok(
    seoCharCount(rendered) <= TITLE_MAX_CHARS,
    `${label} title is ${seoCharCount(rendered)} chars: ${rendered}`,
  );
}

function assertDescription(label: string, description: string) {
  assert.ok(
    seoCharCount(description) <= DESCRIPTION_MAX_CHARS,
    `${label} description is ${seoCharCount(description)} chars: ${description}`,
  );
}

test("chooseSeoTitle keeps the brand suffix when the rendered title still fits", () => {
  assert.deepEqual(chooseSeoTitle(["Bruges: treasure hunt for kids"]), {
    title: "Bruges: treasure hunt for kids",
    absoluteTitle: false,
  });
  const picked = chooseSeoTitle([
    "Edinburgh: treasure hunt for kids – The Secret Guardians of Edinburgh",
    "Edinburgh: treasure hunt for kids",
  ]);
  assert.equal(picked.title, "Edinburgh: treasure hunt for kids");
  assert.equal(picked.absoluteTitle, false);
  assert.equal(seoCharCount(clipMetaDescription("a".repeat(180))), DESCRIPTION_MAX_CHARS);
});

test("rendered titles stay within 60 characters and descriptions within 155 across every shop language", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://playcityadventures.com";

  for (const locale of ["nl", "en", "fr", "de"] as const) {
    const meta = META[locale];
    assertTitle(`${locale} default`, meta.defaultTitle, true);
    assertDescription(`${locale} default`, meta.defaultDescription);
    assertTitle(`${locale} home`, `${meta.homeTitle} · City Adventures`, true);
    assertDescription(`${locale} home`, meta.homeDescription);

    const staticPages = [
      ["adventures", meta.adventuresTitle, meta.adventuresDescription],
      ["destinations", meta.destinationsTitle, meta.destinationsDescription],
      ["how", meta.howTitle, meta.howDescription],
      ["about", meta.aboutTitle, meta.aboutDescription],
      ["partners", meta.partnersTitle, meta.partnersDescription],
      ["collections", meta.collectionsTitle, meta.collectionsDescription],
      ["faq", meta.faqTitle, meta.faqDescription],
      ["blog", meta.blogTitle, meta.blogDescription],
      ["cart", meta.cartTitle, meta.cartDescription],
      ["checkout", meta.checkoutTitle, meta.checkoutDescription],
      ["lookup", meta.lookupTitle, meta.lookupDescription],
      ["dashboard", meta.dashboardTitle, meta.dashboardDescription],
      ["reset", meta.partnerResetTitle, meta.partnerResetDescription],
    ] as const;
    for (const [page, title, description] of staticPages) {
      assertTitle(`${locale} ${page}`, title);
      assertDescription(`${locale} ${page}`, description);
    }

    for (const code of Object.keys(COUNTRY_SLUG)) {
      const country = countryName(code, locale);
      assertTitle(`${locale} country ${code}`, fill(meta.countryTitle, { country }));
      assertDescription(`${locale} country ${code}`, fill(meta.countryDescription, { country }));
    }

    const cities = [
      ...destinations.map((city) => ({
        slug: city.slug,
        name: staticDestination(city.slug, locale)?.name ?? city.name.en,
      })),
      ...EXTRA_CITIES.map((city) => ({ slug: city.slug, name: city.name[locale] })),
    ];
    for (const city of cities) {
      const stops = products.find((product) => product.destinationSlug === city.slug && product.kind === "kids")?.stops ?? 12;
      assertTitle(`${locale} city ${city.slug}`, fill(meta.cityTitle, { city: city.name }));
      assertDescription(
        `${locale} city ${city.slug}`,
        fill(meta.cityDescription, { city: city.name, stops, price: formatMoney(SHELF_CENTS.kids, locale) }),
      );
    }

    for (const product of products) {
      const presented = staticProduct(product.slug, locale);
      assert.ok(presented, product.slug);
      const kind = product.kind === "bundle" ? "Bundle" : product.kind === "adult" ? "Adult" : "Kids";
      const kindLabel = meta[`kind${kind}`];
      const picked = chooseSeoTitle([
        fill(meta.productTitleNamed, { city: presented.destinationName, kind: kindLabel, name: presented.name }),
        fill(meta.productTitle, { city: presented.destinationName, kind: kindLabel }),
      ]);
      assertTitle(`${locale} product ${product.slug}`, picked.title, picked.absoluteTitle);
      const highlight = GAME_HIGHLIGHTS[product.slug]?.[locale]?.metaDescriptionSuggestion;
      const fallback = fill(meta[`productDescription${kind}`], {
        city: presented.destinationName,
        min: presented.ageMin,
        max: presented.ageMax ?? 12,
        stops: presented.stops,
        price: formatMoney(presented.priceGrossBeCents, locale),
      });
      assertDescription(`${locale} product ${product.slug}`, highlight ?? fallback);
      assertDescription(`${locale} product fallback ${product.slug}`, fallback);
    }

    for (const city of EXTRA_CITIES) {
      for (const kind of ["Kids", "Adult", "Bundle"] as const) {
        const title = fill(meta.productTitle, { city: city.name[locale], kind: meta[`kind${kind}`] });
        assertTitle(`${locale} live product ${city.slug}-${kind}`, title);
      }
    }

    for (const slug of legalSlugs) {
      const doc = legalDocument(slug, locale);
      assert.ok(doc, `${locale} ${slug}`);
      assertTitle(`${locale} legal ${slug}`, doc.title);
      assertDescription(`${locale} legal ${slug}`, fill(meta.legalDescription, { title: doc.title }));
    }

    for (const post of listBlogPosts(locale)) {
      assertTitle(`${locale} blog ${post.slug}`, post.metaTitle, true);
      assertDescription(`${locale} blog ${post.slug}`, post.metaDescription);
    }
  }

  for (const [slug, byLocale] of Object.entries(GAME_HIGHLIGHTS)) {
    for (const locale of ["nl", "en", "fr", "de"] as const) {
      assertDescription(`${slug}/${locale} highlight`, byLocale[locale].metaDescriptionSuggestion);
    }
  }

  for (const lang of TEASER_LANGS) {
    assertTitle(`${lang} teaser`, TEASER_LANDING[lang].title);
    assertDescription(`${lang} teaser`, TEASER_LANDING[lang].description);
  }

  const home = pageMetadata({
    locale: "en",
    path: "",
    title: `${META.en.homeTitle} · City Adventures`,
    absoluteTitle: true,
    description: META.en.homeDescription,
  });
  assert.deepEqual(home.title, { absolute: `${META.en.homeTitle} · City Adventures` });
});
