import { ArrowUpRight, Footprints, MapPin, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Price } from "./price";
import { Link } from "@/i18n/navigation";
import { distanceLabel, type listProducts } from "@/lib/catalog";
import { productCovers } from "@/content/previews";
import { CoverStack } from "./cover-stack";
import { RouteArt } from "./route-art";

export type CardProduct = Awaited<ReturnType<typeof listProducts>>[number];

export async function ageLabel(product: Pick<CardProduct, "kind" | "ageMin" | "ageMax">) {
  const t = await getTranslations("product");
  if (product.kind === "bundle") return t("ageFamily");
  if (product.ageMax) return t("ageKids", { min: product.ageMin, max: product.ageMax });
  return t("ageAdult", { min: product.ageMin });
}

export async function ProductCard({
  product,
  locale,
  showCity = true,
}: {
  product: CardProduct;
  locale: string;
  showCity?: boolean;
}) {
  const t = await getTranslations("product");
  const catalog = await getTranslations("catalog");
  const home = await getTranslations("home");
  const kind = product.kind as "kids" | "adult" | "bundle";
  const age = await ageLabel(product);
  const covers = productCovers(product.destinationSlug, kind, locale);

  return (
    <Link
      href={`/adventures/${product.slug}`}
      className="group flex flex-row overflow-hidden rounded-2xl border border-line bg-white/60 sm:flex-col sm:rounded-3xl shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-sea/25 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative min-h-[11.5rem] w-[42%] shrink-0 overflow-hidden bg-gradient-to-br from-sand to-foam sm:aspect-[4/3] sm:min-h-0 sm:w-auto">
        <RouteArt
          seed={product.slug}
          stops={product.stops}
          variant={kind}
          className={`absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.04] ${covers.length > 0 ? "opacity-45" : ""}`}
        />
        {covers.length > 0 ? (
          <CoverStack
            covers={covers}
            alt={product.name}
            size="lg"
            sizes="(min-width: 1024px) 170px, (min-width: 640px) 30vw, 120px"
            className="absolute inset-0 pb-2 pt-9 transition duration-500 group-hover:-translate-y-1 sm:py-4"
          />
        ) : null}
        <div className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-1.5 p-2 sm:gap-2 sm:p-3">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] shadow-sm backdrop-blur sm:px-2.5 sm:py-1 sm:text-[11px] sm:tracking-[0.14em] ${
              kind === "kids" ? "bg-paper/95 text-stamp" : "bg-paper/95 text-sea-deep"
            }`}
          >
            {catalog(kind)}
          </span>
          {product.filesAreSample ? (
            <span className="rounded-full bg-ink/70 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-paper/90 backdrop-blur">
              {home("sampleBadge")}
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5">
        {showCity ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-deep">{product.destinationName}</p>
        ) : null}
        <h3 className={`${showCity ? "mt-1" : ""} font-serif text-lg font-semibold leading-snug tracking-tight sm:text-xl`}>{product.name}</h3>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink/65 sm:mt-3 sm:gap-x-4 sm:gap-y-1.5 sm:text-[13px]">
          <li className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brass-deep" aria-hidden />
            {product.stops} {locale === "de" ? t("stops") : t("stops").toLowerCase()}
          </li>
          {product.distanceKm > 0 ? (
            <li className="flex items-center gap-1.5">
              <Footprints className="h-3.5 w-3.5 text-brass-deep" aria-hidden />
              {distanceLabel(product.distanceKm, locale)}
            </li>
          ) : null}
          <li className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-brass-deep" aria-hidden />
            {age}
          </li>
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4 sm:pt-5">
          <p className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
            <Price cents={product.priceGrossBeCents} />
          </p>
          <span className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-sea px-3 text-sm font-medium text-paper transition group-hover:bg-sea-deep sm:px-4">
            <span className="sr-only sm:not-sr-only">{t("view")}</span>
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
