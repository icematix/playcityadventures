import { ChevronRight, Info } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cookies } from "next/headers";
import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { Link } from "@/i18n/navigation";
import { getDestination, listProducts } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { LOCALES } from "@/lib/locales";
import { countryName, isCurrency } from "@/lib/money";
import { countrySlug } from "@/lib/places";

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

export async function generateMetadata({ params }: { params: Promise<{ locale: string; city: string }> }) {
  const { locale, city } = await params;
  const destination = await getDestination(city, locale);
  if (!destination) return {};
  return { title: destination.name, description: destination.summary.slice(0, 160) };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; city: string }>;
}) {
  const { locale, slug, city } = await params;
  setRequestLocale(locale);
  const destination = await getDestination(city, locale);
  if (!destination || destination.status !== "ready" || countrySlug(destination.countryCode) !== slug) {
    notFound();
  }
  const t = await getTranslations("catalog");
  const product = await getTranslations("product");
  const jar = await cookies();
  const rawCurrency = jar.get("ca_cur")?.value;
  const currency = isCurrency(rawCurrency) ? rawCurrency : "EUR";
  const order = { kids: 0, adult: 1, bundle: 2 } as Record<string, number>;
  const products = (await listProducts(locale))
    .filter((item) => item.destinationSlug === city)
    .sort((a, b) => (order[a.kind] ?? 9) - (order[b.kind] ?? 9));

  return (
    <div>
      <PageHero
        tone="dark"
        seed={`city-hero-${city}`}
        eyebrow={
          <span className="flex flex-wrap items-center gap-1.5">
            <Link href="/destinations" className="hover:underline">
              {t("destinations")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href={`/destinations/${slug}`} className="hover:underline">
              {countryName(destination.countryCode, locale)}
            </Link>
          </span>
        }
        title={destination.name}
        lead={destination.summary}
      >
        {destination.summaryInEnglish ? (
          <p className="mt-3 inline-flex items-center gap-2 text-xs text-paper/50">
            <Info className="h-3.5 w-3.5" aria-hidden />
            {product("englishText")}
          </p>
        ) : null}
      </PageHero>
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-4xl">
          {t("cityLead", { city: destination.name })}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <ProductCard key={item.slug} product={item} locale={locale} currency={currency} showCity={false} />
          ))}
        </div>
      </div>
    </div>
  );
}
