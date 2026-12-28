import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { getDestination, getDestinations, listProducts } from "@/lib/catalog";
import { countryCodeFromSlug, countrySlug, destinationPath } from "@/lib/places";
import { countryName } from "@/lib/money";
import { CityCard } from "@/components/city-card";
import { PageHero } from "@/components/page-hero";
import { Link } from "@/i18n/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

/** The cities of a country with games on sale. */
async function liveCities(code: string, locale: string) {
  return (await getDestinations(locale)).filter(
    (item) => item.countryCode.toUpperCase() === code && item.status === "ready" && item.productCount > 0,
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const code = countryCodeFromSlug(slug);
  if (!code || (await liveCities(code, locale)).length === 0) return {};
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  const country = countryName(code, locale);
  return pageMetadata({
    locale,
    path: `/destinations/${countrySlug(code)}`,
    title: t("countryTitle", { country }),
    description: t("countryDescription", { country }),
  });
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const code = countryCodeFromSlug(slug);
  const city = await getDestination(slug, locale);
  if (!code && city && city.status === "ready") {
    redirect({ href: destinationPath(city.countryCode, city.slug), locale });
  }
  if (!code) {
    redirect({ href: "/destinations", locale });
    return null;
  }
  if (countrySlug(code) !== slug) {
    redirect({ href: `/destinations/${countrySlug(code)}`, locale });
    return null;
  }
  const t = await getTranslations("catalog");
  const cities = await liveCities(code, locale);
  if (cities.length === 0) notFound();
  const products = await listProducts(locale);
  const lowest = (citySlug: string) =>
    Math.min(...products.filter((product) => product.destinationSlug === citySlug).map((product) => product.priceGrossBeCents));
  return (
    <div>
      <PageHero
        eyebrow={
          <Link href="/destinations" className="hover:underline">
            {t("destinations")}
          </Link>
        }
        title={countryName(code, locale)}
        seed={`country-${slug}`}
      />
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((item) => (
            <CityCard key={item.slug} city={item} locale={locale} size="large" level="h2" fromCents={lowest(item.slug)} />
          ))}
        </div>
      </div>
    </div>
  );
}
