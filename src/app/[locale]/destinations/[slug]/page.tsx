import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { distanceLabel, formatHours, getDestination, listProducts } from "@/lib/catalog";
import { countryName, formatMoney } from "@/lib/money";

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const destination = await getDestination(slug, locale);
  if (!destination) notFound();
  const t = await getTranslations("destination");
  const catalog = await getTranslations("catalog");
  const home = await getTranslations("home");
  const products = (await listProducts(locale)).filter((product) => product.destinationSlug === slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.18em] text-sea">
        {countryName(destination.countryCode, locale)}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-5xl tracking-tight">{destination.name}</h1>
        {destination.status === "planned" ? <Badge tone="ink">{t("planned")}</Badge> : <Badge>{home("exampleBadge")}</Badge>}
      </div>
      <p className="mt-3 text-lg text-ink/70">{destination.tagline}</p>
      <p className="mt-4 max-w-2xl leading-7 text-ink/80">{destination.summary}</p>
      {products.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-line px-6 py-14">
          <p className="font-serif text-3xl">{t("noneTitle")}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-ink/70">{t("none")}</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-4">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/adventures/${product.slug}`}
              className="grid gap-3 rounded-3xl border border-line bg-foam p-5 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{catalog(product.kind as "bundle")}</p>
                <h2 className="mt-1 font-serif text-3xl">{product.name}</h2>
                <p className="mt-2 text-sm text-ink/70">
                  {product.routeFrom} → {product.routeTo} · {distanceLabel(product.distanceKm, locale)} ·{" "}
                  {formatHours(product.durationMin, product.durationMax, locale)} {home("hours")}
                </p>
              </div>
              <p className="font-serif text-3xl">{formatMoney(product.priceGrossBeCents, locale)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
