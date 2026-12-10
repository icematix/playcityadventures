import { ArrowUpRight, Footprints, MapPin, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { distanceLabel, type listProducts } from "@/lib/catalog";
import { formatMoney, type Currency, illustrativeCents } from "@/lib/money";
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
  currency = "EUR",
  showCity = true,
}: {
  product: CardProduct;
  locale: string;
  currency?: Currency;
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
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white/60 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-sea/25 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <RouteArt
          seed={product.slug}
          stops={product.stops}
          variant={kind}
          className={`h-full w-full transition duration-700 group-hover:scale-[1.04] ${covers.length > 0 ? "opacity-60" : ""}`}
        />
        {covers.length > 0 ? (
          <CoverStack
            covers={covers}
            alt={product.name}
            size="sm"
            className={`absolute inset-0 pt-6 transition duration-500 group-hover:-translate-y-1 ${showCity ? "pb-10" : "pb-2"}`}
          />
        ) : null}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur ${
              kind === "kids" ? "bg-paper/90 text-stamp" : "bg-paper/95 text-sea-deep"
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
        {showCity ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent px-4 pb-3 pt-10">
            <p className="font-serif text-2xl font-semibold tracking-tight text-paper">{product.destinationName}</p>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight">{product.name}</h3>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-ink/65">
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
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="font-serif text-2xl font-semibold tracking-tight">
            {formatMoney(illustrativeCents(product.priceGrossBeCents, currency), locale, currency)}
          </p>
          <span className="inline-flex h-10 items-center gap-1.5 rounded-full bg-sea px-4 text-sm font-medium text-paper transition group-hover:bg-sea-deep">
            {t("view")}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
