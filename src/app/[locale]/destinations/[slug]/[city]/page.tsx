import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { getDestination, listProducts, routeCaption } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { LOCALES } from "@/lib/locales";
import { countryName, formatMoney } from "@/lib/money";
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
  const home = await getTranslations("home");
  const products = (await listProducts(locale)).filter((product) => product.destinationSlug === city);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm text-ink/60">
        <Link href="/destinations" className="underline decoration-brass underline-offset-4">
          {t("destinations")}
        </Link>
        {" / "}
        <Link href={`/destinations/${slug}`} className="underline decoration-brass underline-offset-4">
          {countryName(destination.countryCode, locale)}
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-5xl tracking-tight">{destination.name}</h1>
        {products.some((product) => product.filesAreSample) ? <Badge>{home("sampleBadge")}</Badge> : null}
      </div>
      {destination.tagline && destination.tagline !== destination.name ? (
        <p className="mt-3 text-lg text-ink/70">{destination.tagline}</p>
      ) : null}
      <p className="mt-4 max-w-2xl leading-7">{destination.summary}</p>
      <div className="mt-10 grid gap-4">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/adventures/${product.slug}`}
            className="grid gap-3 rounded-2xl border border-line bg-foam p-5 md:grid-cols-[1fr_auto] md:items-center"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{t(product.kind as "bundle")}</p>
              <h2 className="mt-1 font-serif text-3xl">{product.name}</h2>
              <p className="mt-2 text-sm text-ink/70">{routeCaption(product, locale, home("hours"))}</p>
            </div>
            <p className="font-serif text-3xl">{formatMoney(product.priceGrossBeCents, locale)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
