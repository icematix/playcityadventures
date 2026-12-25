import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Price } from "./price";
import { Link } from "@/i18n/navigation";
import { productCovers } from "@/content/previews";
import { countryName } from "@/lib/money";
import { destinationPath } from "@/lib/places";
import { CoverStack } from "./cover-stack";
import { RouteArt } from "./route-art";

type City = { slug: string; name: string; countryCode: string; productCount: number };

/**
 * One city, always a single link with the city name as its heading.
 * "tile" is the compact card for long city lists (two per row on a phone);
 * "default" and "large" are the editorial cards.
 * Every variant shows the real covers of the city's games when they exist.
 */
export async function CityCard({
  city,
  locale,
  fromCents,
  size = "default",
  level = "h3",
  showCountry = true,
}: {
  city: City;
  locale: string;
  fromCents: number;
  size?: "default" | "large" | "tile";
  /** h3 under a section heading; h2 where the cards sit right under the page title. */
  level?: "h2" | "h3";
  /** Off where a country heading already names it. */
  showCountry?: boolean;
}) {
  const t = await getTranslations("home");
  const Heading = level;
  const covers = productCovers(city.slug, "bundle", locale);
  const meta = (
    <>
      {t("adventuresCount", { count: city.productCount })} · <Price cents={fromCents} template={t.raw("fromPrice") as string} />
    </>
  );

  if (size === "tile") {
    return (
      <Link
        href={destinationPath(city.countryCode, city.slug)}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white/80 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-0.5 hover:border-sea/30 hover:shadow-[var(--shadow-lift)] sm:rounded-3xl"
      >
        <div className="relative h-28 overflow-hidden bg-sea-deep sm:h-44">
          <RouteArt
            seed={`city-${city.slug}`}
            stops={7}
            variant="city"
            showNumbers={false}
            band={[30, 140]}
            className={`absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.05] ${covers.length > 0 ? "opacity-55" : ""}`}
          />
          {covers.length > 0 ? (
            <CoverStack
              covers={covers}
              alt=""
              size="lg"
              sizes="(min-width: 640px) 110px, 70px"
              className="absolute inset-0 pt-1 transition duration-500 group-hover:-translate-y-0.5"
            />
          ) : null}
        </div>
        <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3">
          {showCountry ? (
            <p className="text-[10px] font-semibold uppercase leading-4 tracking-[0.06em] sm:tracking-[0.16em] text-brass-deep sm:text-[11px]">
              {countryName(city.countryCode, locale)}
            </p>
          ) : null}
          <Heading className={`${showCountry ? "mt-0.5" : ""} truncate font-serif text-xl font-semibold leading-tight tracking-tight text-sea-night sm:text-2xl`}>
            {city.name}
          </Heading>
          <p className="mt-1 flex flex-wrap gap-x-1.5 text-xs leading-5 text-ink/65 sm:text-sm">
            <span>{t("adventuresCount", { count: city.productCount })}</span>
            <span className="whitespace-nowrap font-medium text-sea-night">
              <Price cents={fromCents} template={t.raw("fromPrice") as string} />
            </span>
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={destinationPath(city.countryCode, city.slug)}
      className={`group relative flex overflow-hidden rounded-3xl border border-line bg-sea-deep shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
        size === "large" ? "min-h-[22rem]" : "min-h-[17rem]"
      }`}
    >
      <RouteArt
        seed={`city-${city.slug}`}
        stops={9}
        variant="city"
        showNumbers={false}
        band={[30, 140]}
        className={`absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.05] ${covers.length > 0 ? "opacity-60" : ""}`}
      />
      {covers.length > 0 ? (
        <CoverStack
          covers={covers}
          alt=""
          size="lg"
          sizes="(min-width: 1024px) 160px, 40vw"
          className={`absolute inset-x-0 top-0 transition duration-500 group-hover:-translate-y-1 ${size === "large" ? "h-[62%]" : "h-[58%]"}`}
        />
      ) : null}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-sea-night/95 via-sea-night/70 to-transparent" />
      <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{countryName(city.countryCode, locale)}</p>
          <Heading className={`mt-1 font-serif font-semibold tracking-tight text-paper ${size === "large" ? "text-5xl" : "text-4xl"}`}>
            {city.name}
          </Heading>
          <p className="mt-2 text-sm text-paper/80">{meta}</p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-sea transition group-hover:bg-brass">
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
