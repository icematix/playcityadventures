import { getTranslations, setRequestLocale } from "next-intl/server";
import { CitiesByCountry } from "@/components/city-grid";
import { DestinationSearch } from "@/components/destination-search";
import { PageHero } from "@/components/page-hero";
import { Link } from "@/i18n/navigation";
import { getDestinations, listProducts } from "@/lib/catalog";
import { countryName } from "@/lib/money";
import { countrySlug } from "@/lib/places";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/destinations", title: t("destinationsTitle"), description: t("destinationsDescription") });
}

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const home = await getTranslations("home");
  const cities = (await getDestinations(locale)).filter((city) => city.status === "ready" && city.productCount > 0);
  const products = await listProducts(locale);
  const countries = [...new Set(cities.map((city) => city.countryCode.toUpperCase()))].sort((a, b) =>
    countryName(a, locale).localeCompare(countryName(b, locale), locale),
  );
  const lowest = (slug: string) =>
    Math.min(...products.filter((product) => product.destinationSlug === slug).map((product) => product.priceGrossBeCents));

  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={t("destinations")} lead={home("citiesLead", { count: cities.length })} seed="destinations">
        <div className="mt-6 max-w-xl">
          <DestinationSearch />
        </div>
        <nav aria-label={t("countries")} className="relative mt-5 -mx-5 sm:mx-0">
          <ul className="flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
            {countries.map((code) => (
              <li key={code} className="shrink-0">
                <Link
                  href={`/destinations/${countrySlug(code)}`}
                  className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-line bg-white/80 px-4 text-sm font-medium text-ink/75 transition hover:border-sea/40"
                >
                  {countryName(code, locale)}
                </Link>
              </li>
            ))}
          </ul>
          {/* Scroll hint on phones: the row continues past the edge. */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-sand to-transparent sm:hidden" aria-hidden />
        </nav>
      </PageHero>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <CitiesByCountry cities={cities} locale={locale} fromCents={lowest} />
        <p className="mt-10 max-w-2xl text-sm text-ink/65">{t("directoryLead")}</p>
      </div>
    </div>
  );
}
