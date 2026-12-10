import { getTranslations, setRequestLocale } from "next-intl/server";
import { cookies } from "next/headers";
import { CityCard } from "@/components/city-card";
import { PageHero } from "@/components/page-hero";
import { Link } from "@/i18n/navigation";
import { getDestinations, listProducts } from "@/lib/catalog";
import { countryName, formatMoney, illustrativeCents, isCurrency } from "@/lib/money";
import { countrySlug } from "@/lib/places";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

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
  const jar = await cookies();
  const rawCurrency = jar.get("ca_cur")?.value;
  const currency = isCurrency(rawCurrency) ? rawCurrency : "EUR";
  const cities = (await getDestinations(locale)).filter((city) => city.status === "ready");
  const products = await listProducts(locale);
  const countries = [...new Set(cities.map((city) => city.countryCode))];
  const lowest = (slug: string) =>
    Math.min(...products.filter((product) => product.destinationSlug === slug).map((product) => product.priceGrossBeCents));

  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={t("destinations")} lead={home("citiesLead")} seed="destinations">
        <div className="mt-7 flex flex-wrap gap-2">
          {countries.map((code) => (
            <Link
              key={code}
              href={`/destinations/${countrySlug(code)}`}
              className="rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium text-ink/75 transition hover:border-sea/40"
            >
              {countryName(code, locale)}
            </Link>
          ))}
        </div>
      </PageHero>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <CityCard
              key={city.slug}
              city={city}
              locale={locale}
              size="large"
              fromPrice={formatMoney(illustrativeCents(lowest(city.slug), currency), locale, currency)}
            />
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-ink/55">{t("directoryLead")}</p>
      </div>
    </div>
  );
}
