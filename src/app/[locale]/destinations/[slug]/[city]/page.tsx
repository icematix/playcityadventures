import { Price } from "@/components/price";
import { ArrowRight, Check, ChevronDown, ChevronRight, Download, Info, Languages, Map, Printer, Puzzle, Ticket } from "lucide-react";
import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CoverStack } from "@/components/cover-stack";
import { DocGallery } from "@/components/doc-gallery";
import { ProductCard } from "@/components/product-card";
import { RouteArt } from "@/components/route-art";
import { BrugesTeaserCallout } from "@/components/bruges-teaser-callout";
import { SampleDownload } from "@/components/sample-download";
import { previewPages, productCovers, type PreviewKind } from "@/content/previews";
import { cityFaq } from "@/content/city-faq";
import { Link } from "@/i18n/navigation";
import { getDestination, listProducts } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { LOCALES, localeTag } from "@/lib/locales";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, ogImage, pageMetadata, touristTripJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { MetaViewContent } from "@/components/meta-view-content";
import { countryName, formatMoney } from "@/lib/money";
import { CityGuides } from "@/seo-engine/pages";
import { countryCodeFromSlug, countrySlug, destinationPath } from "@/lib/places";

export const revalidate = 3600;

export async function generateStaticParams() {
  const rows = await prisma.destination.findMany({
    where: { status: "ready" },
    select: { slug: true, countryCode: true },
  });
  return LOCALES.flatMap((locale) =>
    rows.map((row) => ({ locale, slug: countrySlug(row.countryCode), city: row.slug })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string; city: string }> }) {
  const { locale, city } = await params;
  const destination = await getDestination(city, locale);
  if (!destination) return {};
  const canonical = countrySlug(destination.countryCode);
  const t = await getTranslations({ locale, namespace: "meta" });
  const products = (await listProducts(locale)).filter((item) => item.destinationSlug === city);
  const lowest = products.length > 0 ? Math.min(...products.map((item) => item.priceGrossBeCents)) : 995;
  const stops = products.find((item) => item.kind === "kids")?.stops ?? products[0]?.stops ?? 12;
  return pageMetadata({
    locale,
    path: `/destinations/${canonical}/${city}`,
    title: t("cityTitle", { city: destination.name }),
    description: t("cityDescription", { city: destination.name, stops, price: formatMoney(lowest, locale) }),
    image: ogImage(locale, city),
  });
}

function languageList(codes: string[], locale: string): string {
  const names = new Intl.DisplayNames([localeTag(locale)], { type: "language" });
  const list = new Intl.ListFormat(localeTag(locale), { style: "long", type: "conjunction" });
  return list.format(codes.map((code) => names.of(code) ?? code.toUpperCase()));
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; city: string }>;
}) {
  const { locale, slug, city } = await params;
  setRequestLocale(locale);
  const destination = await getDestination(city, locale);
  if (!destination || destination.status !== "ready") {
    notFound();
  }
  const canonical = countrySlug(destination.countryCode);
  if (canonical !== slug) {
    const alias = countryCodeFromSlug(slug);
    if (alias && alias === destination.countryCode.toUpperCase()) {
      redirect({ href: destinationPath(destination.countryCode, destination.slug), locale });
    }
    notFound();
  }
  const t = await getTranslations("city");
  const catalog = await getTranslations("catalog");
  const product = await getTranslations("product");
  const order = { kids: 0, adult: 1, bundle: 2 } as Record<string, number>;
  const products = (await listProducts(locale))
    .filter((item) => item.destinationSlug === city)
    .sort((a, b) => (order[a.kind] ?? 9) - (order[b.kind] ?? 9));
  const price = (cents: number) => <Price cents={cents} />;
  const lowest = products.length > 0 ? Math.min(...products.map((item) => item.priceGrossBeCents)) : 0;
  const fileLocales = [...new Set(products.flatMap((item) => item.files.map((file) => file.locale)))].sort();
  const bundle = products.find((item) => item.kind === "bundle");
  const heroCovers = productCovers(city, "bundle", locale);
  const roles = t.raw("pageRole") as Record<string, string>;
  const gallery = t.raw("gallery") as { close: string; previous: string; next: string; enlarge: string; pageOf: string };
  const steps = t.raw("steps") as { title: string; text: string }[];
  const faq = cityFaq(city, locale);

  const games = (["kids", "adult"] as PreviewKind[])
    .map((kind) => ({
      kind,
      product: products.find((item) => item.kind === kind),
      pages: previewPages(city, kind, locale),
    }))
    .filter((game) => game.product && game.pages.length > 0);

  const facts = [
    { icon: Puzzle, label: t("factGames", { count: products.length }) },
    lowest > 0 ? { icon: Ticket, label: <Price cents={lowest} template={t.raw("factFrom") as string} /> } : null,
    fileLocales.length > 0 ? { icon: Languages, label: t("factLanguages", { langs: languageList(fileLocales, locale) }) } : null,
    { icon: Download, label: t("factInstant") },
  ].filter(Boolean) as { icon: typeof Puzzle; label: string }[];

  const stepIcons = [Ticket, Printer, Map];

  const country = countryName(destination.countryCode, locale);
  const structured = [
    breadcrumbJsonLd([
      { name: catalog("destinations"), path: `/${locale}/destinations` },
      { name: country, path: `/${locale}/destinations/${slug}` },
      { name: destination.name, path: `/${locale}/destinations/${slug}/${city}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: t("gamesTitle", { city: destination.name }),
      itemListElement: products.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/${locale}/adventures/${item.slug}`),
        name: item.name,
      })),
    },
    faqJsonLd(faq),
    ...products
      .filter((item) => item.kind !== "bundle")
      .map((item) =>
        touristTripJsonLd({
          name: item.name,
          description: item.summary,
          url: absoluteUrl(`/${locale}/adventures/${item.slug}`),
          city: destination.name,
          stops: item.stops,
          routeFrom: item.routeFrom,
          routeTo: item.routeTo,
        }),
      )
      .filter((item): item is NonNullable<typeof item> => Boolean(item)),
  ];

  return (
    <div>
      <MetaViewContent contentName={destination.name} contentIds={[destination.slug]} contentType="product_group" />
      <JsonLd data={structured} />
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-sea-night bg-sea-night text-paper">
        <RouteArt
          seed={`city-hero-${city}`}
          stops={10}
          variant="adult"
          showNumbers={false}
          band={[40, 260]}
          className="absolute inset-0 h-full w-full opacity-40 [mask-image:linear-gradient(to_right,transparent,black_60%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brass" aria-label="Breadcrumb">
              <Link href="/destinations" className="hover:underline">
                {catalog("destinations")}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <Link href={`/destinations/${slug}`} className="hover:underline">
                {countryName(destination.countryCode, locale)}
              </Link>
            </nav>
            <h1 className="mt-4 font-serif text-5xl font-semibold tracking-[-0.025em] sm:text-7xl">{destination.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-paper/80">{destination.summary}</p>
            {destination.summaryInEnglish ? (
              <p className="mt-3 inline-flex items-center gap-2 text-xs text-paper/50">
                <Info className="h-3.5 w-3.5" aria-hidden />
                {product("englishText")}
              </p>
            ) : null}
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {facts.map((fact) => (
                <li key={fact.label} className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3.5 py-2 text-sm text-paper/90">
                  <fact.icon className="h-4 w-4 text-brass" aria-hidden />
                  {fact.label}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#games" className="inline-flex h-12 items-center gap-2 rounded-full bg-brass px-6 font-semibold text-sea-night transition hover:bg-brass-deep">
                {t("ctaChoose")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              {games.length > 0 ? (
                <a href="#inside" className="inline-flex h-12 items-center gap-2 rounded-full border border-paper/25 px-6 font-semibold text-paper transition hover:bg-paper/10">
                  {t("ctaLook")}
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </a>
              ) : null}
            </div>
          </div>
          {heroCovers.length > 0 ? (
            <CoverStack covers={heroCovers} alt={`${destination.name}: ${t("insideTitle")}`} size="lg" priority sizes="(min-width: 1024px) 260px, 45vw" className="mx-auto aspect-[5/4] w-full max-w-md" />
          ) : null}
        </div>
      </section>

      {/* Games */}
      <section id="games" className="scroll-mt-20">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-4xl">{t("gamesTitle", { city: destination.name })}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-ink/70">{t("gamesLead")}</p>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((item) => (
              <ProductCard key={item.slug} product={item} locale={locale} showCity={false} />
            ))}
          </div>
          <BrugesTeaserCallout locale={locale} citySlug={city} />
        </div>
      </section>

      {/* Look inside */}
      {games.length > 0 ? (
        <section id="inside" className="scroll-mt-20 border-y border-line bg-sand/60">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stamp">{t("insideEyebrow")}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-4xl">{t("insideTitle")}</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-ink/70">{t("insideLead")}</p>

            <div className="mt-12 space-y-16">
              {games.map((game) => {
                const items = t.raw(game.kind === "kids" ? "kidsItems" : "adultItems") as string[];
                const lang = game.pages[0].lang;
                return (
                  <article key={game.kind}>
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-deep">{catalog(game.kind)}</p>
                        <h3 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-sea-night">
                          {t(game.kind === "kids" ? "kidsTitle" : "adultTitle")}
                        </h3>
                        <p className="mt-1 font-serif text-xl text-ink/70">{game.product!.name}</p>
                        <p className="mt-4 leading-7 text-ink/75">{t(game.kind === "kids" ? "kidsLead" : "adultLead")}</p>
                      </div>
                      <div>
                        <ul className="grid gap-3">
                          {items.map((item) => (
                            <li key={item} className="flex gap-3 leading-6">
                              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sea text-paper">
                                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                              </span>
                              <span className="text-ink/80">{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                          <Link
                            href={`/adventures/${game.product!.slug}`}
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-sea px-5 text-sm font-semibold text-paper transition hover:bg-sea-deep"
                          >
                            {t("viewGame")} · {price(game.product!.priceGrossBeCents)}
                            <ArrowRight className="h-4 w-4" aria-hidden />
                          </Link>
                          {lang !== locale ? (
                            <span className="text-sm text-ink/65">{t("insideLang", { lang: languageList([lang], locale) })}</span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                    <div className="mt-8">
                      <DocGallery
                        pages={game.pages.map((page) => ({ src: page.src, caption: roles[page.role] ?? page.role }))}
                        labels={gallery}
                        title={game.product!.name}
                      />
                    </div>
                    {game.kind === "kids" ? <SampleDownload citySlug={city} locale={locale} className="mt-8" /> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-4xl">{t("stepsTitle")}</h2>
        <ol className="mt-9 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? Map;
            return (
              <li key={step.title} className="rounded-3xl border border-line bg-white/60 p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sea text-paper">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-serif text-4xl font-semibold text-brass-deep/60">{index + 1}</span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 leading-7 text-ink/70">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Bundle */}
      {bundle ? (
        <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
          <div className="grain relative grid items-center gap-8 overflow-hidden rounded-[2rem] bg-sea-night p-8 text-paper sm:p-12 md:grid-cols-[1.2fr_0.8fr]">
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">{catalog("bundle")}</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{t("bundleTitle")}</h2>
              <p className="mt-4 max-w-lg text-lg leading-8 text-paper/80"><Price cents={bundle.priceGrossBeCents} template={t.raw("bundleText") as string} /></p>
              <Link
                href={`/adventures/${bundle.slug}`}
                className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-brass px-6 font-semibold text-sea-night transition hover:bg-brass-deep"
              >
                {t("bundleCta")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <CoverStack covers={heroCovers} alt={`${destination.name}: ${t("insideTitle")}`} className="relative mx-auto aspect-[5/4] w-full max-w-sm" />
          </div>
        </section>
      ) : null}

      <CityGuides locale={locale} citySlug={city} cityName={destination.name} />

      {/* FAQ */}
      <section className="border-t border-line bg-sand/50">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-4xl">{t("faqTitle", { city: destination.name })}</h2>
          <div className="mt-8 divide-y divide-line rounded-3xl border border-line bg-white/70">
            {faq.map((item) => (
              <details key={item.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-sea-night">
                  {item.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-ink/65 transition group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 leading-7 text-ink/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
