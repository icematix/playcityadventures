import { Check, ChevronRight, Clock, Download, Flag, Footprints, Gift, Info, Languages, Lock, MapPin, Printer, Users } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AddToCart } from "@/components/add-to-cart";
import { MobileBuyAction } from "@/components/mobile-buy-action";
import { ageLabel, ProductCard } from "@/components/product-card";
import { CoverStack } from "@/components/cover-stack";
import { DocGallery } from "@/components/doc-gallery";
import { RouteArt } from "@/components/route-art";
import { SampleDownload } from "@/components/sample-download";
import { kindsOf, previewPages, productCovers } from "@/content/previews";
import { Link } from "@/i18n/navigation";
import { distanceLabel, getProduct, listProducts } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { LOCALES } from "@/lib/locales";
import { formatMoney } from "@/lib/money";
import { countrySlug, destinationPath } from "@/lib/places";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, breadcrumbJsonLd, ogImage, pageMetadata, touristTripJsonLd } from "@/lib/seo";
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
  return pageMetadata({
    locale,
    path: `/adventures/${slug}`,
    title: t("productTitle", { name: product.name, kind: t(`kind${kind}`), city: product.destinationName }),
    description: t(`productDescription${kind}`, {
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
  const related = (await listProducts(locale)).filter(
    (item) => item.destinationSlug === product.destinationSlug && item.slug !== product.slug,
  );
  const kind = product.kind as "kids" | "adult" | "bundle";
  const age = await ageLabel(product);
  const hasRoute = product.routeFrom && product.routeFrom !== "not stated";
  const fileLocales = [...new Set(product.files.map((file) => file.locale))];
  const city = await getTranslations("city");
  const covers = productCovers(product.destinationSlug, kind, locale);
  const roles = city.raw("pageRole") as Record<string, string>;
  const galleryLabels = city.raw("gallery") as { close: string; previous: string; next: string; enlarge: string; pageOf: string };
  const inside = kindsOf(kind).map((part) => ({ kind: part, pages: previewPages(product.destinationSlug, part, locale) })).filter((part) => part.pages.length > 0);

  const facts = [
    { icon: MapPin, label: t("stops"), value: String(product.stops) },
    product.distanceKm > 0 ? { icon: Footprints, label: t("distance"), value: distanceLabel(product.distanceKm, locale) } : null,
    { icon: Users, label: t("ages"), value: age },
    product.playersMax > 0
      ? { icon: Users, label: t("players"), value: t("playersRange", { min: product.playersMin, max: product.playersMax }) }
      : null,
    { icon: Languages, label: t("fileLanguage"), value: fileLocales.map((code) => code.toUpperCase()).join(" · ") || "EN" },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string }[];

  const productUrl = absoluteUrl(`/${locale}/adventures/${product.slug}`);
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.summary,
      sku: product.sku,
      url: productUrl,
      image: inside.flatMap((part) => part.pages.slice(0, 3).map((page) => absoluteUrl(page.src))),
      brand: { "@type": "Brand", name: "City Adventures" },
      category: catalog(kind),
      offers: {
        "@type": "Offer",
        url: productUrl,
        price: (product.priceGrossBeCents / 100).toFixed(2),
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": absoluteUrl("/#organization") },
      },
    },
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
  ].filter(Boolean);

  return (
    <div className="pb-20 lg:pb-0">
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
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-ink/80">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14 lg:py-14">
        <div className="min-w-0">
          {/* Cover */}
          <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-[var(--shadow-lift)]">
            <RouteArt
              seed={product.slug}
              stops={product.stops}
              variant={kind}
              className={`aspect-[4/3.4] w-full sm:aspect-[16/10] ${covers.length > 0 ? "opacity-60" : ""}`}
              label={product.name}
            />
            {covers.length > 0 ? <CoverStack covers={covers} alt={product.name} size="lg" priority sizes="(min-width: 1024px) 300px, 55vw" className="absolute inset-0 pb-12 pt-14" /> : null}
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-paper/95 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sea-deep shadow-sm">
                {catalog(kind)}
              </span>
              {product.filesAreSample ? (
                <span className="rounded-full bg-ink/75 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-paper backdrop-blur">
                  {home("sampleBadge")}
                </span>
              ) : null}
            </div>
            {hasRoute ? (
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1.5 font-medium text-sea-deep shadow-sm">
                  <Flag className="h-3.5 w-3.5 text-stamp" aria-hidden />
                  {t("start")}: {product.routeFrom}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1.5 font-medium text-sea-deep shadow-sm">
                  <MapPin className="h-3.5 w-3.5 text-stamp" aria-hidden />
                  {t("finish")}: {product.routeTo}
                </span>
              </div>
            ) : null}
          </div>

          {/* Title block (mobile shows the buy box right after) */}
          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stamp">
              {product.destinationName} · {catalog(kind)}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-sea-night sm:text-5xl lg:text-6xl">
              {product.name}
            </h1>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-line bg-white/60 p-4">
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/65">
                  <fact.icon className="h-4 w-4 text-brass-deep" aria-hidden />
                  {fact.label}
                </dt>
                <dd className="mt-2 font-medium leading-snug text-sea-night">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {kind !== "adult" ? <SampleDownload citySlug={product.destinationSlug} locale={locale} className="mt-8" /> : null}

          <section className="mt-12">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">{t("story")}</h2>
            <p className="mt-4 text-lg leading-8 text-ink/80">{product.summary}</p>
            {product.textInEnglish ? (
              <p className="mt-3 inline-flex items-center gap-2 text-xs text-ink/65">
                <Info className="h-3.5 w-3.5" aria-hidden />
                {t("englishText")}
              </p>
            ) : null}
          </section>

          {inside.length > 0 ? (
            <section className="mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stamp">{city("insideEyebrow")}</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight">{city("insideTitle")}</h2>
              <p className="mt-2 leading-7 text-ink/70">{city("insideLead")}</p>
              {inside.map((part) => (
                <div key={part.kind} className="mt-7">
                  {inside.length > 1 ? (
                    <h3 className="mb-4 font-serif text-xl font-semibold tracking-tight">{city(part.kind === "kids" ? "kidsTitle" : "adultTitle")}</h3>
                  ) : null}
                  <DocGallery
                    pages={part.pages.map((page) => ({ src: page.src, caption: roles[page.role] ?? page.role }))}
                    labels={galleryLabels}
                    title={product.name}
                    wide={false}
                  />
                </div>
              ))}
            </section>
          ) : null}

          <section className="mt-12 rounded-3xl border border-line bg-white/60 p-6 sm:p-8">
            <h2 className="flex items-center gap-2.5 font-serif text-2xl font-semibold tracking-tight">
              <Clock className="h-5 w-5 text-brass-deep" aria-hidden />
              {t("practical")}
            </h2>
            <p className="mt-3 leading-7 text-ink/75">{product.detail}</p>
            {product.shorterDistanceKm && product.shorterFromStop && product.shorterToStop ? (
              <p className="mt-3 rounded-xl bg-sea/5 px-4 py-3 text-sm text-sea-deep">
                {t("shorter", {
                  from: product.shorterFromStop,
                  to: product.shorterToStop,
                  km: distanceLabel(product.shorterDistanceKm, locale),
                })}
              </p>
            ) : null}
          </section>

          <section className="mt-12">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">{t("included")}</h2>
            <ul className="mt-5 grid gap-3">
              {product.includes.map((item) => (
                <li key={item} className="flex gap-3 leading-6">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sea text-paper">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-ink/80">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-6 text-ink/65">{t("licence")}</p>
            {product.filesAreSample ? <p className="mt-2 text-sm leading-6 text-stamp">{t("sample")}</p> : null}
          </section>

        </div>

        {/* Buy box */}
        <aside id="buy" className="scroll-mt-24 lg:col-start-2 lg:row-start-1">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[var(--shadow-lift)] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stamp">{product.destinationName}</p>
              <p className="mt-2 font-serif text-2xl font-semibold leading-tight tracking-tight text-sea-night">{product.name}</p>
              <div className="mt-5 flex items-baseline gap-2">
                <p className="font-serif text-5xl font-semibold tracking-tight text-sea-night">
                  {formatMoney(product.priceGrossBeCents, locale)}
                </p>
                <p className="text-xs text-ink/65">{home("inclBe")}</p>
              </div>
              <div className="mt-6">
                <AddToCart
                  slug={product.slug}
                  name={product.name}
                  priceGrossBeCents={product.priceGrossBeCents}
                  defaultLocale={locale}
                  fileLocales={fileLocales}
                />
              </div>
              <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm text-ink/70">
                {[
                  [Download, t("trust.1")],
                  [Printer, t("trust.2")],
                  [Users, t("trust.3")],
                  [Gift, t("trust.gift")],
                  [Lock, t("trust.4")],
                ].map(([Icon, label], index) => {
                  const I = Icon as typeof Download;
                  return (
                    <li key={index} className="flex items-center gap-3">
                      <I className="h-4 w-4 shrink-0 text-sea" aria-hidden />
                      {label as string}
                    </li>
                  );
                })}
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

      {related.length > 0 ? (
        <section className="border-t border-line bg-sand/50">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{t("also")}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} locale={locale} showCity={false} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
