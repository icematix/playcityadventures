import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/product-card";
import { PageHero } from "@/components/page-hero";
import { AdventureFilters, FilterCount, FilterEmpty, FilterHeroArt, FilterItem, FilterLink, FilterTitle } from "@/components/adventure-filters";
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

  return (
    <AdventureFilters base={`/${locale}/adventures`} initial={initial} items={items}>
      <PageHero eyebrow={t("eyebrow")} title={<FilterTitle titles={titles} />} lead={t("lead")} seed="list-all" art={<FilterHeroArt />} />

      <div className="sticky top-[4.5rem] z-20 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
            <Filter value="" label={t("allCities")} />
            {destinations.map((city) => (
              <Filter key={city.slug} value={city.slug} label={city.name} />
            ))}
          </div>
          <div className="flex gap-1 rounded-full border border-line bg-white/70 p-1">
            <Segment value="" label={t("allKinds")} />
            {kinds.map((item) => (
              <Segment key={item} value={item} label={t(item)} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <h2 className="text-sm font-normal text-ink/65">
          <FilterCount labels={countLabels} />
        </h2>
        <FilterEmpty>
          <div className="mt-6 rounded-3xl border border-dashed border-line px-6 py-20 text-center">
            <p className="font-serif text-3xl font-semibold">{t("emptyTitle")}</p>
            <p className="mt-2 text-sm text-ink/65">{t("empty")}</p>
          </div>
        </FilterEmpty>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

function Filter({ value, label }: { value: string; label: string }) {
  return (
    <FilterLink
      dimension="city"
      value={value}
      label={label}
      className="shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition"
      activeClassName="border-sea bg-sea text-paper"
      inactiveClassName="border-line bg-white/70 text-ink/75 hover:border-sea/40"
    />
  );
}

function Segment({ value, label }: { value: string; label: string }) {
  return (
    <FilterLink
      dimension="kind"
      value={value}
      label={label}
      className="rounded-full px-4 py-1.5 text-sm font-medium transition"
      activeClassName="bg-sea-night text-paper"
      inactiveClassName="text-ink/65 hover:text-ink"
    />
  );
}
