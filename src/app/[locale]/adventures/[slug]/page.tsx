import { ArrowRight, BookOpen, Check, ChevronRight, Clock, Download, FileText, Flag, Footprints, Gift, Images, Info, Languages, Lock, MapPin, Printer, Smartphone, Sparkles, Users } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AddToCart } from "@/components/add-to-cart";
import { productRequiresAgeGroup } from "@/lib/locales";
import { MobileBuyAction } from "@/components/mobile-buy-action";
import { ageLabel, ProductCard } from "@/components/product-card";
import { CoverStack } from "@/components/cover-stack";
import { OpenGalleryLink, ProductGallery } from "@/components/product-gallery";
import { RouteArt } from "@/components/route-art";
import { SampleDownload } from "@/components/sample-download";
import { kindsOf, previewPages, productCovers, smallSrc } from "@/content/previews";
import { sampleFor } from "@/content/samples";
import { getGameHighlights } from "@/lib/game-highlights";
import { getBlogIndexEntry } from "@/lib/blog";
import { Link } from "@/i18n/navigation";
import { distanceLabel, formatHours, getProduct, listProducts } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { CityGuides } from "@/seo-engine/pages";
import { LOCALES, localeTag } from "@/lib/locales";
import { routeExtras } from "@/lib/route-facts";
import { formatMoney } from "@/lib/money";
import { countrySlug, destinationPath } from "@/lib/places";
import { GaViewItem } from "@/components/ga-view-item";
import { JsonLd } from "@/components/json-ld";
import { MetaViewContent } from "@/components/meta-view-content";
import { absoluteUrl, breadcrumbJsonLd, chooseSeoTitle, faqJsonLd, ogImage, pageMetadata, productJsonLd, touristTripJsonLd } from "@/lib/seo";
import { countryName } from "@/lib/money";

export const revalidate = 3600;

export async function generateStaticParams() {
  const rows = await prisma.product.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return LOCALES.flatMap((locale) => rows.map((row) => ({ locale, slug: row.slug })));
}

function metaKind(kind: string): "Kids" | "Adult" | "Bundle" {
  return kind === "bundle" ? "Bundle" : kind === "adult" ? "Adult" : "Kids";
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const product = await getProduct(slug, locale);
  if (!product) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const kind = metaKind(product.kind);
  const price = formatMoney(product.priceGrossBeCents, locale);
  const kindLabel = t(`kind${kind}`);
  const picked = chooseSeoTitle([
    t("productTitleNamed", { city: product.destinationName, kind: kindLabel, name: product.name }),
    t("productTitle", { city: product.destinationName, kind: kindLabel }),
  ]);
  return pageMetadata({
    locale,
    path: `/adventures/${slug}`,
    title: picked.title,
    absoluteTitle: picked.absoluteTitle,
    description:
      (await getGameHighlights(slug, locale))?.metaDescriptionSuggestion ??
      t(`productDescription${kind}`, {
        city: product.destinationName,
        min: product.ageMin,
        max: product.ageMax ?? 12,
        stops: product.stops,
        price,
      }),
    image: ogImage(locale, product.destinationSlug),
  });
}

export default async function AdventurePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = await getProduct(slug, locale);
  if (!product) notFound();
  const t = await getTranslations("product");
  const catalog = await getTranslations("catalog");
  const home = await getTranslations("home");
  const city = await getTranslations("city");
  const siblings = (await listProducts(locale)).filter((item) => item.destinationSlug === product.destinationSlug);
  const related = siblings.filter((item) => item.slug !== product.slug);
  const kind = product.kind as "kids" | "adult" | "bundle";
  const age = await ageLabel(product);
  const hasRoute = Boolean(product.routeFrom && product.routeFrom !== "not stated" && product.routeTo && product.routeTo !== "not stated");
  const fileLocales = [...new Set(product.files.map((file) => file.locale))];
  const roles = new Set(product.files.map((file) => file.role));
  const hasDualAgeKids = roles.has("kids-6-8-mobile") && roles.has("kids-9-12-mobile");
  const hasA4 = [...roles].some((role) => role.endsWith("-a4"));
  const hasA4Colour = [...roles].some((role) => role.endsWith("-a4-colour"));
  const hasA4InkSaver = [...roles].some((role) => role.endsWith("-a4-inksaver"));
  const hasLetter = [...roles].some((role) => role.endsWith("-letter"));
  const hasPhone = roles.has("companions") || [...roles].some((role) => role.endsWith("-mobile"));
  const covers = productCovers(product.destinationSlug, kind, locale);
  const pageRoles = city.raw("pageRole") as Record<string, string>;
  const galleryLabels = city.raw("gallery") as { close: string; previous: string; next: string; enlarge: string; pageOf: string };
  const tag = localeTag(locale);
  const languageNames = new Intl.DisplayNames([tag], { type: "language" });
  const list = new Intl.ListFormat(tag, { type: "conjunction" });
  const langList = list.format((fileLocales.length ? fileLocales : ["en"]).map((code) => languageNames.of(code) ?? code.toUpperCase()));
  const oneLanguage = fileLocales.length <= 1;
  const kidsGame = siblings.find((item) => item.kind === "kids");
  const adultGame = siblings.find((item) => item.kind === "adult");
  const bundle = siblings.find((item) => item.kind === "bundle");

  // Gallery: every real page of every game in the product, the cover first.
  const parts = kindsOf(kind).map((part) => ({
    kind: part,
    name: kind === "bundle" ? (part === "kids" ? kidsGame?.name : adultGame?.name) ?? product.name : product.name,
    pages: previewPages(product.destinationSlug, part, locale),
  }));
  const slides = parts.flatMap((part) =>
    part.pages.map((page) => {
      const caption = pageRoles[page.role] ?? page.role;
      const label = kind === "bundle" ? `${catalog(part.kind)} · ${caption}` : caption;
      return { src: page.src, caption: label, alt: `${part.name}: ${caption}` };
    }),
  );
  const hasCertificate = parts.some((part) => part.pages.some((page) => page.role === "certificate"));
  const sample = kind !== "adult" ? sampleFor(product.destinationSlug, locale) : null;
  const blog = getBlogIndexEntry(locale, `${product.destinationSlug}-with-kids`);
  const highlights = await getGameHighlights(product.slug, locale);
  // Stops, distance and duration come from the product record (a bundle adds up its two games), so the
  // facts, the practical details, the FAQ and its JSON-LD always name the same numbers.
  const twoGames = kind === "bundle" && kidsGame && adultGame ? { kids: kidsGame, adult: adultGame } : null;
  const stops = twoGames ? twoGames.kids.stops + twoGames.adult.stops : product.stops;
  const extras = routeExtras(product.textInEnglish ? "" : product.detail, product);
  const duration =
    product.durationMin > 0 || product.durationMax > 0 ? t("hoursValue", { range: formatHours(product.durationMin, product.durationMax, locale) }) : extras.duration;
  const distance = product.distanceKm > 0 ? distanceLabel(product.distanceKm, locale) : null;
  const bundleRoute =
    twoGames && twoGames.kids.distanceKm > 0 && twoGames.adult.distanceKm > 0
      ? t("routeBundle", { count: stops, kids: distanceLabel(twoGames.kids.distanceKm, locale), adult: distanceLabel(twoGames.adult.distanceKm, locale) })
      : null;
  const routeAnswer = [
    bundleRoute ?? (distance ? t("faqRouteA", { count: stops, distance }) : t("faqRouteStopsA", { count: stops })),
    duration ? t("faqDuration", { duration }) : null,
  ]
    .filter(Boolean)
    .join(" ");
  const route = hasRoute ? t("routeValue", { from: product.routeFrom, to: product.routeTo }) : null;
  const players = product.playersMax > 0 ? t("playersRange", { min: product.playersMin, max: product.playersMax }) : null;
  const shorter =
    product.shorterDistanceKm && product.shorterFromStop && product.shorterToStop
      ? t("shorterValue", { from: product.shorterFromStop, to: product.shorterToStop, km: distanceLabel(product.shorterDistanceKm, locale) })
      : null;

  const facts = [
    { icon: MapPin, label: t("stops"), value: String(stops) },
    distance ? { icon: Footprints, label: t("distance"), value: distance } : null,
    duration ? { icon: Clock, label: t("time"), value: duration } : null,
    { icon: Users, label: t("ages"), value: age },
    players ? { icon: Users, label: t("players"), value: players } : null,
    { icon: Languages, label: t("fileLanguage"), value: fileLocales.map((code) => code.toUpperCase()).join(" · ") || "EN" },
    route ? { icon: Flag, label: t("route"), value: route, wide: true } : null,
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; wide?: boolean }[];

  const steps = [
    hasRoute ? t("howStart", { from: product.routeFrom }) : null,
    t("howStops", { count: stops }),
    t("howHints"),
    hasRoute ? t("howFinish", { to: product.routeTo }) : null,
    hasCertificate ? t("howCertificate") : null,
  ].filter(Boolean) as string[];

  const downloads = (hasDualAgeKids
    ? [
        { icon: Users, title: productRequiresAgeGroup(product.slug) ? t("fileSelectableAge") : t("fileDualAge"), text: productRequiresAgeGroup(product.slug) ? t("fileSelectableAgeText") : t("fileDualAgeText") },
        { icon: Smartphone, title: t("fileMobilePdf"), text: t("fileMobilePdfText") },
        hasA4Colour ? { icon: Printer, title: t("fileA4Colour"), text: t("fileA4ColourText") } : null,
        hasA4InkSaver ? { icon: FileText, title: t("fileA4InkSaver"), text: t("fileA4InkSaverText") } : null,
        oneLanguage
          ? { icon: Languages, title: t("fileLangOne"), text: t("faqLangOneA", { lang: langList }) }
          : { icon: Languages, title: t("fileLangs"), text: `${langList}. ${t("fileLangsText")}` },
      ]
    : [
        hasA4 ? { icon: Printer, title: t("fileA4"), text: t("fileA4Text") } : null,
        hasLetter ? { icon: FileText, title: t("fileLetter"), text: t("fileLetterText") } : null,
        hasPhone ? { icon: Smartphone, title: t("filePhone"), text: t("filePhoneText") } : null,
        oneLanguage
          ? { icon: Languages, title: t("fileLangOne"), text: t("faqLangOneA", { lang: langList }) }
          : { icon: Languages, title: t("fileLangs"), text: `${langList}. ${t("fileLangsText")}` },
      ]
  ).filter(Boolean) as { icon: typeof Printer; title: string; text: string }[];

  const practical = [
    duration ? [t("time"), duration] : null,
    distance ? [t("distance"), distance] : null,
    [t("stops"), String(stops)],
    route ? [t("route"), route] : null,
    [t("ages"), age],
    players ? [t("players"), players] : null,
    shorter ? [t("shorterLabel"), shorter] : null,
    hasPhone ? [t("noApp"), t("noAppText")] : null,
  ].filter(Boolean) as [string, string][];

  // Exact prices from the catalogue; the saving only shows when all three products exist.
  const savings =
    kidsGame && adultGame && bundle && kidsGame.priceGrossBeCents + adultGame.priceGrossBeCents > bundle.priceGrossBeCents
      ? {
          kids: formatMoney(kidsGame.priceGrossBeCents, locale),
          adult: formatMoney(adultGame.priceGrossBeCents, locale),
          sum: formatMoney(kidsGame.priceGrossBeCents + adultGame.priceGrossBeCents, locale),
          bundle: formatMoney(bundle.priceGrossBeCents, locale),
          save: formatMoney(kidsGame.priceGrossBeCents + adultGame.priceGrossBeCents - bundle.priceGrossBeCents, locale),
        }
      : null;

  const faq = [
    { q: t("faqWhoQ", { name: product.name }), a: players ? t("faqWhoPlayersA", { age, min: product.playersMin, max: product.playersMax }) : t("faqWhoA", { age }) },
    { q: t("faqRouteQ"), a: routeAnswer },
    oneLanguage ? { q: t("faqLangOneQ"), a: t("faqLangOneA", { lang: langList }) } : { q: t("faqLangQ"), a: t("faqLangA", { langs: langList }) },
    { q: t("faqPrintQ"), a: hasPhone ? t("faqPrintPhoneA") : t("faqPrintA") },
    { q: t("faqWhenQ"), a: t("faqWhenA") },
    { q: t("faqGroupQ"), a: t("faqGroupA") },
  ];

  const productUrl = absoluteUrl(`/${locale}/adventures/${product.slug}`);
  const productImages =
    slides.length > 0
      ? slides.map((slide) => absoluteUrl(slide.src))
      : covers.length > 0
        ? covers.map((cover) => absoluteUrl(cover.src))
        : [ogImage(locale, product.destinationSlug)];
  const structured = [
    productJsonLd({
      name: product.name,
      description: product.summary || product.name,
      image: productImages,
      url: productUrl,
      priceCents: product.priceGrossBeCents,
      sku: product.sku,
    }),
    breadcrumbJsonLd([
      { name: catalog("destinations"), path: `/${locale}/destinations` },
      { name: countryName(product.countryCode, locale), path: `/${locale}/destinations/${countrySlug(product.countryCode)}` },
      { name: product.destinationName, path: `/${locale}${destinationPath(product.countryCode, product.destinationSlug)}` },
      { name: product.name, path: `/${locale}/adventures/${product.slug}` },
    ]),
    touristTripJsonLd({
      name: product.name,
      description: product.summary,
      url: productUrl,
      city: product.destinationName,
      stops: product.stops,
      routeFrom: product.routeFrom,
      routeTo: product.routeTo,
    }),
    faqJsonLd(faq),
  ].filter(Boolean);

  const trust = [
    [Download, t("trust.1")],
    [Printer, hasDualAgeKids && !hasLetter ? t("trust2Dual") : t("trust.2")],
    [Users, t("trust.3")],
  ] as const;

  const badges = (
    <>
      <span className="rounded-full bg-paper/95 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sea-deep shadow-sm">{catalog(kind)}</span>
      {product.filesAreSample ? (
        <span className="rounded-full bg-ink/75 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-paper backdrop-blur">{home("sampleBadge")}</span>
      ) : null}
    </>
  );

  const h2 = "font-serif text-2xl font-semibold tracking-tight text-sea-night sm:text-3xl";

  return (
    <div className="pb-20 lg:pb-0">
      <MetaViewContent
        contentName={product.name}
        contentIds={[product.slug]}
        contentType="product"
        value={product.priceGrossBeCents / 100}
      />
      <GaViewItem
        itemId={product.slug}
        itemName={product.name}
        itemCategory={product.kind}
        price={product.priceGrossBeCents / 100}
      />
      <JsonLd data={structured} />
      <div className="border-b border-line bg-sand/60">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-5 py-0.5 text-sm text-ink/65 sm:px-8" aria-label="Breadcrumb">
          <Link href="/adventures" className="inline-flex min-h-11 items-center hover:text-ink">
            {catalog("title")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <Link href={destinationPath(product.countryCode, product.destinationSlug)} className="inline-flex min-h-11 items-center hover:text-ink">
            {product.destinationName}
          </Link>
          {/* The h1 right below names the game; on a phone the crumb would only repeat it. */}
          <ChevronRight className="hidden h-3.5 w-3.5 sm:block" aria-hidden />
          <span className="hidden text-ink/80 sm:inline" aria-current="page">
            {product.name}
          </span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-6 sm:px-8 sm:py-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14 lg:py-14">
        <div className="min-w-0">
          {slides.length > 0 ? (
            <ProductGallery
              slides={slides}
              labels={galleryLabels}
              label={t("galleryLabel", { name: product.name })}
              thumbsLabel={t("galleryThumbs")}
              enlargeLabel={galleryLabels.enlarge}
            >
              {badges}
            </ProductGallery>
          ) : (
            <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-[var(--shadow-lift)]">
              <RouteArt seed={product.slug} stops={product.stops} variant={kind} className="aspect-[16/10] w-full" label={product.name} />
              {covers.length > 0 ? <CoverStack covers={covers} alt={product.name} size="lg" priority sizes="(min-width: 1024px) 300px, 55vw" className="absolute inset-0 py-10" /> : null}
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">{badges}</div>
            </div>
          )}

          <div className="mt-6 sm:mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stamp">
              {product.destinationName} · {catalog(kind)}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-sea-night sm:mt-3 sm:text-5xl lg:text-6xl">{product.name}</h1>
            {product.subtitle ? <p className="mt-2 text-base leading-7 text-ink/70 sm:mt-3 sm:text-lg">{product.subtitle}</p> : null}
          </div>

          {/* Phone: the purchase block right under the title; the sticky bar jumps here. */}
          <div id="buy" className="mt-5 scroll-mt-24 rounded-[1.5rem] border border-line bg-white p-5 shadow-[var(--shadow-card)] lg:hidden">
            <div className="flex items-baseline gap-2">
              <p className="font-serif text-4xl font-semibold tracking-tight text-sea-night">{formatMoney(product.priceGrossBeCents, locale)}</p>
              <p className="text-xs text-ink/65">{home("inclBe")}</p>
            </div>
            <div className="mt-4">
              <AddToCart slug={product.slug} name={product.name} priceGrossBeCents={product.priceGrossBeCents} defaultLocale={locale} fileLocales={fileLocales} ageSelectable={productRequiresAgeGroup(product.slug)} />
            </div>
            <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-ink/70">
              {trust.map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-sea" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className={`rounded-2xl border border-line bg-white/60 p-4 ${fact.wide ? "col-span-2 sm:col-span-3" : ""}`}>
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/65">
                  <fact.icon className="h-4 w-4 text-brass-deep" aria-hidden />
                  {fact.label}
                </dt>
                <dd className="mt-2 font-medium leading-snug text-sea-night">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {/* 1. The mission, the landmarks and what to expect; a game without them gets the general steps. */}
          {highlights ? (
            <>
              <section className="mt-12" aria-labelledby="mission">
                <h2 id="mission" className={h2}>
                  {t("missionTitle")}
                </h2>
                <p className="mt-4 font-serif text-lg leading-8 text-sea-night/90 sm:text-xl sm:leading-9">{highlights.missionHook}</p>
                <div className="mt-5 flex gap-3 rounded-2xl border border-brass/40 bg-[#f6eedd] p-4">
                  <Users className="mt-0.5 h-5 w-5 shrink-0 text-brass-deep" aria-hidden />
                  <p className="leading-7 text-ink/80">
                    <strong className="font-semibold text-sea-night">{t("missionFor")}:</strong> {highlights.whoIsItFor}
                  </p>
                </div>
              </section>

              <section className="mt-12" aria-labelledby="see">
                <h2 id="see" className={h2}>
                  {t("seeTitle")}
                </h2>
                <ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {highlights.whatYouWillSee.map((place) => (
                    <li key={place.name} className="flex gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sea/10 text-sea">
                        <MapPin className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-semibold leading-snug text-sea-night">{place.name}</h3>
                        <p className="mt-0.5 text-sm leading-6 text-ink/70">{place.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-12" aria-labelledby="expect">
                <h2 id="expect" className={h2}>
                  {t("expectTitle")}
                </h2>
                <ul className="mt-5 grid gap-3">
                  {highlights.whatToExpect.map((item) => (
                    <li key={item} className="flex gap-3 leading-7 text-ink/80">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sea text-paper">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : (
            <section className="mt-12" aria-labelledby="how">
              <h2 id="how" className={h2}>
                {t("howTitle")}
              </h2>
              <p className="mt-4 text-lg leading-8 text-ink/80">{product.summary}</p>
              {product.textInEnglish ? (
                <p className="mt-3 inline-flex items-center gap-2 text-xs text-ink/65">
                  <Info className="h-3.5 w-3.5" aria-hidden />
                  {t("englishText")}
                </p>
              ) : null}
              <ol className="mt-6 space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3 leading-7 text-ink/80">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sea text-sm font-semibold text-paper">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* 2. Look inside & free sample */}
          {slides.length > 0 || sample ? (
            <section className="mt-12" aria-labelledby="look">
              <h2 id="look" className={h2}>
                {t("lookTitle")}
              </h2>
              <p className="mt-3 leading-7 text-ink/70">{t("lookLead")}</p>
              {slides.length > 0 ? (
                <OpenGalleryLink className="group mt-5 flex items-center gap-4 rounded-2xl border border-line bg-white/70 p-3 pr-5 transition hover:border-sea/40">
                  <span className="flex shrink-0 -space-x-6">
                    {slides.slice(0, 3).map((slide) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={slide.src} src={smallSrc(slide.src)} alt="" width={360} height={509} loading="lazy" decoding="async" className="h-16 w-[2.85rem] rounded-sm bg-[#f6f1e6] object-cover object-top shadow ring-1 ring-black/10" />
                    ))}
                  </span>
                  <span className="min-w-0 flex-1 font-semibold text-sea-night">{t("lookButton", { count: slides.length })}</span>
                  <Images className="h-5 w-5 shrink-0 text-sea transition group-hover:scale-110" aria-hidden />
                </OpenGalleryLink>
              ) : null}
              {sample ? <SampleDownload citySlug={product.destinationSlug} locale={locale} className="mt-4" /> : null}
            </section>
          ) : null}

          {/* 3. What's in your instant download */}
          <section className="mt-12" aria-labelledby="download">
            <h2 id="download" className={h2}>
              {t("downloadTitle")}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {downloads.map((item) => (
                <li key={item.title} className="flex gap-3 rounded-2xl border border-line bg-white/60 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sea/10 text-sea">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-sea-night">{item.title}</span>
                    <span className="mt-0.5 block text-sm leading-6 text-ink/70">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            {product.includes.length > 0 ? (
              <ul className="mt-5 grid gap-2.5">
                {product.includes.map((item) => (
                  <li key={item} className="flex gap-3 leading-6">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sea text-paper">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-ink/80">{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-5 text-sm leading-6 text-ink/65">{t("licence")}</p>
            {product.filesAreSample ? <p className="mt-2 text-sm leading-6 text-stamp">{t("sample")}</p> : null}
          </section>

          {/* 4. Practical details */}
          <section className="mt-12 rounded-3xl border border-line bg-white/60 p-5 sm:p-8" aria-labelledby="practical">
            <h2 id="practical" className={`flex items-center gap-2.5 ${h2}`}>
              <Clock className="h-5 w-5 text-brass-deep" aria-hidden />
              {t("practicalTitle")}
            </h2>
            {bundleRoute || extras.notes.length > 0 ? (
              <p className="mt-3 leading-7 text-ink/75">{[bundleRoute, ...extras.notes].filter(Boolean).join(" ")}</p>
            ) : null}
            <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
              {practical.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-3 py-2.5 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-semibold text-ink/65">{label.charAt(0).toLocaleUpperCase(tag) + label.slice(1)}</dt>
                  <dd className="text-sea-night">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 5. Bundle */}
          {kind === "bundle" && kidsGame && adultGame ? (
            <section className="mt-12" aria-labelledby="bundle">
              <h2 id="bundle" className={h2}>
                {t("bundleContainsTitle")}
              </h2>
              <p className="mt-3 leading-7 text-ink/70">{t("bundleContainsLead", { city: product.destinationName })}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[kidsGame, adultGame].map((game) => {
                  const cover = productCovers(game.destinationSlug, game.kind, locale)[0];
                  return (
                    <li key={game.slug}>
                      <Link href={`/adventures/${game.slug}`} className="group flex h-full gap-4 rounded-2xl border border-line bg-white/70 p-3 transition hover:border-sea/40">
                        {cover ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={smallSrc(cover.src)} alt="" width={360} height={509} loading="lazy" decoding="async" className="h-24 w-[4.25rem] shrink-0 rounded-md bg-[#f6f1e6] object-cover shadow ring-1 ring-black/10" />
                        ) : null}
                        <span className="flex min-w-0 flex-col">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-deep">{catalog(game.kind)}</span>
                          <span className="mt-1 font-serif text-lg font-semibold leading-snug text-sea-night">{game.name}</span>
                          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-sea">
                            {t("bundleGame")}
                            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {savings ? <Savings savings={savings} t={t} /> : null}
            </section>
          ) : savings && bundle ? (
            <section className="mt-12 rounded-3xl bg-sea-night p-5 text-paper sm:p-8" aria-labelledby="bundle">
              <h2 id="bundle" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("bundleTitle")}
              </h2>
              <Savings savings={savings} t={t} dark />
              <Link
                href={`/adventures/${bundle.slug}`}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-sea-night transition hover:bg-paper"
              >
                {t("bundleCta")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </section>
          ) : null}

          {/* 6. FAQ */}
          <section className="mt-12" aria-labelledby="faq">
            <h2 id="faq" className={h2}>
              {t("faqTitle", { name: product.name })}
            </h2>
            <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white/60">
              {faq.map((item) => (
                <details key={item.q} className="group px-4 sm:px-5">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-sea-night [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronRight className="h-4 w-4 shrink-0 transition group-open:rotate-90" aria-hidden />
                  </summary>
                  <p className="pb-4 leading-7 text-ink/75">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Large screens: buy box in the right column */}
        <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[var(--shadow-lift)] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stamp">{product.destinationName}</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight tracking-tight text-sea-night">{product.name}</p>
              <div className="mt-5 flex items-baseline gap-2">
                <p className="font-serif text-5xl font-semibold tracking-tight text-sea-night">{formatMoney(product.priceGrossBeCents, locale)}</p>
                <p className="text-xs text-ink/65">{home("inclBe")}</p>
              </div>
              <div className="mt-6">
                <AddToCart slug={product.slug} name={product.name} priceGrossBeCents={product.priceGrossBeCents} defaultLocale={locale} fileLocales={fileLocales} ageSelectable={productRequiresAgeGroup(product.slug)} />
              </div>
              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink/70">
                {[...trust, [Gift, t("trust.gift")] as const, [Lock, t("trust.4")] as const].map(([Icon, label]) => (
                  <li key={label} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-sea" aria-hidden />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-5 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-ink/65">{product.name}</p>
            <p className="font-serif text-xl font-semibold text-sea-night">{formatMoney(product.priceGrossBeCents, locale)}</p>
          </div>
          <MobileBuyAction slug={product.slug} addLabel={t("add")} cartLabel={t("viewCart")} />
        </div>
      </div>

      <CityGuides locale={locale} citySlug={product.destinationSlug} cityName={product.destinationName} />

      {/* 7. More in this city */}
      <section className="border-t border-line bg-sand/50" aria-labelledby="more">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="more" className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("moreTitle", { city: product.destinationName })}
          </h2>
          {related.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} locale={locale} showCity={false} />
              ))}
            </div>
          ) : null}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Link
              href={destinationPath(product.countryCode, product.destinationSlug)}
              className="group flex min-h-24 items-center gap-4 rounded-2xl border border-line bg-white/70 p-5 transition hover:border-sea/40"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sea text-paper">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-lg font-semibold text-sea-night">{t("cityCardTitle", { city: product.destinationName })}</span>
                <span className="block text-sm text-ink/70">{t("cityCardText", { city: product.destinationName })}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-sea transition group-hover:translate-x-1" aria-hidden />
            </Link>
            {blog ? (
              <Link href={`/blog/${blog.slug}`} className="group flex min-h-24 items-center gap-4 rounded-2xl border border-line bg-white/70 p-5 transition hover:border-sea/40">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brass text-sea-night">
                  <BookOpen className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-deep">{t("blogCardEyebrow")}</span>
                  <span className="block font-serif text-lg font-semibold leading-snug text-sea-night">{blog.title}</span>
                  <span className="block text-sm text-sea">{t("blogCardCta")}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-sea transition group-hover:translate-x-1" aria-hidden />
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

function Savings({
  savings,
  t,
  dark = false,
}: {
  savings: { kids: string; adult: string; sum: string; bundle: string; save: string };
  t: Awaited<ReturnType<typeof getTranslations<"product">>>;
  dark?: boolean;
}) {
  return (
    <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl p-4 text-sm ${dark ? "bg-paper/10" : "border border-line bg-white/70"}`}>
      <p className={dark ? "text-paper/75" : "text-ink/70"}>{t("bundleSum", { kids: savings.kids, adult: savings.adult, sum: savings.sum })}</p>
      <p className={`font-semibold ${dark ? "text-paper" : "text-sea-night"}`}>{t("bundlePrice", { bundle: savings.bundle })}</p>
      <p className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${dark ? "bg-brass text-sea-night" : "bg-sea text-paper"}`}>
        <Sparkles className="h-3.5 w-3.5" aria-hidden />
        {t("bundleSave", { save: savings.save })}
      </p>
    </div>
  );
}
