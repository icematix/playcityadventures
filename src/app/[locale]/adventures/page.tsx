import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/product-card";
import { PageHero } from "@/components/page-hero";
import { ChevronDown } from "lucide-react";
import {
  AdventureFilters,
  CityListFilter,
  CityOption,
  FilterCount,
  FilterEmpty,
  FilterHeroArt,
  FilterItem,
  FilterLink,
  FilterSheet,
  FilterTitle,
  FilterValue,
} from "@/components/adventure-filters";
import { getDestinations, listProducts } from "@/lib/catalog";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/adventures", title: t("adventuresTitle"), description: t("adventuresDescription") });
}

export default async function AdventuresPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ city?: string; kind?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const home = await getTranslations("home");
  const destinations = (await getDestinations(locale)).filter((city) => city.status === "ready");
  // Every card is rendered; the filter (from the URL first, then from clicks) hides the others in the browser.
  const products = await listProducts(locale);
  const initial = { city: typeof query.city === "string" ? query.city : "", kind: typeof query.kind === "string" ? query.kind : "" };
  const kinds = ["kids", "adult", "bundle"] as const;
  const titles: Record<string, string> = { "": t("title"), kids: t("kids"), adult: t("adult"), bundle: t("bundle") };
  const countLabels = Array.from({ length: products.length + 1 }, (_, count) => t("count", { count }));
  const items = products.map((product) => ({ city: product.destinationSlug, kind: product.kind }));
  const cityLabels: Record<string, string> = { "": t("allCities"), ...Object.fromEntries(destinations.map((city) => [city.slug, city.name])) };
  const kindLabels: Record<string, string> = { "": t("allKinds"), kids: t("kids"), adult: t("adult"), bundle: t("bundle") };

  return (
    <AdventureFilters base={`/${locale}/adventures`} initial={initial} items={items}>
      <PageHero eyebrow={t("eyebrow")} title={<FilterTitle titles={titles} />} lead={t("lead", { count: destinations.filter((city) => city.productCount > 0).length })} seed="list-all" art={<FilterHeroArt />} />

      <div className="sticky top-[4.5rem] z-20 border-b border-line bg-paper/90 backdrop-blur-xl">
        {/* Phone: one slim bar; the choices open in a bottom sheet. */}
        <div className="mx-auto max-w-7xl px-5 py-2.5 sm:px-8 lg:hidden">
          <FilterSheet
            title={t("filterTitle")}
            closeLabel={t("filterDone")}
            summary={
              <>
                <SheetButton label={t("filterCity")} value={<FilterValue dimension="city" labels={{ ...cityLabels, "": t("allCitiesShort") }} />} />
                <SheetButton label={t("filterKind")} value={<FilterValue dimension="kind" labels={kindLabels} />} />
              </>
            }
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">{t("filterKind")}</p>
            <div className="mb-6 grid grid-cols-2 gap-2">
              <Segment value="" label={t("allKinds")} block />
              {kinds.map((item) => (
                <Segment key={item} value={item} label={t(item)} block />
              ))}
            </div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">{t("filterCity")}</p>
            <CityList searchable={destinations.length > 12} placeholder={t("filterCitySearch")}>
              <CityOption terms="">
                <Filter value="" label={t("allCities")} block />
              </CityOption>
              {destinations.map((city) => (
                <CityOption key={city.slug} terms={`${city.name} ${city.slug}`.toLowerCase()}>
                  <Filter value={city.slug} label={city.name} block />
                </CityOption>
              ))}
            </CityList>
          </FilterSheet>
        </div>
        {/* Desktop: chips that wrap, so many cities stay visible. */}
        <div className="mx-auto hidden max-w-7xl items-start justify-between gap-6 px-8 py-4 lg:flex">
          <div className="flex flex-wrap gap-2">
            <Filter value="" label={t("allCities")} />
            {destinations.map((city) => (
              <Filter key={city.slug} value={city.slug} label={city.name} />
            ))}
          </div>
          <div className="flex shrink-0 gap-1 rounded-full border border-line bg-white/70 p-1">
            <Segment value="" label={t("allKinds")} />
            {kinds.map((item) => (
              <Segment key={item} value={item} label={t(item)} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-10">
        <h2 className="text-sm font-normal text-ink/65">
          <FilterCount labels={countLabels} />
        </h2>
        <FilterEmpty>
          <div className="mt-6 rounded-3xl border border-dashed border-line px-6 py-20 text-center">
            <p className="font-serif text-3xl font-semibold">{t("emptyTitle")}</p>
            <p className="mt-2 text-sm text-ink/65">{t("empty")}</p>
          </div>
        </FilterEmpty>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <FilterItem key={product.slug} city={product.destinationSlug} kind={product.kind}>
              <ProductCard product={product} locale={locale} />
            </FilterItem>
          ))}
        </div>
        <p className="mt-10 text-xs text-ink/65">{home("currencyNote")}</p>
      </div>
    </AdventureFilters>
  );
}

function Filter({ value, label, block = false }: { value: string; label: string; block?: boolean }) {
  return (
    <FilterLink
      dimension="city"
      value={value}
      label={label}
      className={`${block ? "flex w-full" : "inline-flex shrink-0"} min-h-11 items-center rounded-full border px-4 text-sm font-medium transition`}
      activeClassName="border-sea bg-sea text-paper"
      inactiveClassName="border-line bg-white/70 text-ink/75 hover:border-sea/40"
    />
  );
}

function Segment({ value, label, block = false }: { value: string; label: string; block?: boolean }) {
  return (
    <FilterLink
      dimension="kind"
      value={value}
      label={label}
      className={`${block ? "flex justify-center border border-line" : "inline-flex"} min-h-11 items-center rounded-full px-4 text-sm font-medium transition`}
      activeClassName="bg-sea-night text-paper"
      inactiveClassName="text-ink/65 hover:text-ink"
    />
  );
}

function SheetButton({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <span className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-full border border-line bg-white px-4 text-sm shadow-sm">
      <span className="min-w-0 truncate">
        <span className="text-ink/60">{label}: </span>
        <span className="font-semibold text-sea-night">{value}</span>
      </span>
      <ChevronDown className="h-4 w-4 shrink-0 text-sea" aria-hidden />
    </span>
  );
}

function CityList({ searchable, placeholder, children }: { searchable: boolean; placeholder: string; children: React.ReactNode }) {
  const list = <ul className="grid grid-cols-2 gap-2">{children}</ul>;
  return searchable ? <CityListFilter placeholder={placeholder}>{list}</CityListFilter> : list;
}
