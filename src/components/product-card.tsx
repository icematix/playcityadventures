import { ArrowUpRight, Footprints, MapPin, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Price } from "./price";
import { Link } from "@/i18n/navigation";
import { distanceLabel, type listProducts } from "@/lib/catalog";
import { productCovers, previewSrcSet, type PreviewPage } from "@/content/previews";
import { RouteArt } from "./route-art";

export type CardProduct = Awaited<ReturnType<typeof listProducts>>[number];

export async function ageLabel(product: Pick<CardProduct, "kind" | "ageMin" | "ageMax">) {
  const t = await getTranslations("product");
  if (product.kind === "bundle") return t("ageFamily");
  if (product.ageMax) return t("ageKids", { min: product.ageMin, max: product.ageMax });
  return t("ageAdult", { min: product.ageMin });
}

const COVER_IMG =
  "h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]";

/** Full-bleed cover art: one game fills the card; a bundle splits Kids | Adult edge to edge. */
function CardCoverArt({ covers, alt }: { covers: PreviewPage[]; alt: string }) {
  if (covers.length === 0) return null;
  if (covers.length === 1) {
    const cover = covers[0];
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={cover.src}
        srcSet={previewSrcSet(cover.src)}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        alt={alt}
        loading="lazy"
        decoding="async"
        width={720}
        height={1018}
        className={`absolute inset-0 ${COVER_IMG}`}
      />
    );
  }
  return (
    <div className="absolute inset-0 grid grid-cols-2">
      {covers.slice(0, 2).map((cover, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={cover.src}
          src={cover.src}
          srcSet={previewSrcSet(cover.src)}
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw"
          alt={index === 0 ? alt : `${alt} (${index + 1})`}
          loading="lazy"
          decoding="async"
          width={720}
          height={1018}
          className={COVER_IMG}
        />
      ))}
      <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-paper/35" aria-hidden />
    </div>
  );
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
      className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl bg-sea-night shadow-[var(--shadow-card)] outline-none transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:rounded-3xl"
    >
      {covers.length === 0 ? (
        <RouteArt
          seed={product.slug}
          stops={product.stops}
          variant={kind}
          className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <CardCoverArt covers={covers} alt={product.name} />
      )}

      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-sea-night/55 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-1.5 p-3 sm:gap-2 sm:p-4">
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] shadow-sm backdrop-blur sm:text-[11px] sm:tracking-[0.14em] ${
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

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-sea-night from-[18%] via-sea-night/80 via-[48%] to-transparent" aria-hidden />

      <div className="relative z-10 mt-auto flex flex-col p-4 pt-16 sm:p-5 sm:pt-20">
        {showCity ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">{product.destinationName}</p>
        ) : null}
        <h3 className={`${showCity ? "mt-1" : ""} font-serif text-xl font-semibold leading-snug tracking-tight text-paper sm:text-2xl`}>
          {product.name}
        </h3>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-paper/85 sm:mt-3 sm:gap-x-4 sm:text-[13px]">
          <li className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden />
            {product.stops} {locale === "de" ? t("stops") : t("stops").toLowerCase()}
          </li>
          {product.distanceKm > 0 ? (
            <li className="flex items-center gap-1.5">
              <Footprints className="h-3.5 w-3.5 text-brass" aria-hidden />
              {distanceLabel(product.distanceKm, locale)}
            </li>
          ) : null}
          <li className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-brass" aria-hidden />
            {age}
          </li>
        </ul>
        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="font-serif text-xl font-semibold tracking-tight text-paper sm:text-2xl">
            <Price cents={product.priceGrossBeCents} />
          </p>
          <span className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full bg-brass px-3.5 text-sm font-semibold text-sea-night transition group-hover:bg-paper sm:px-4">
            {t("view")}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
