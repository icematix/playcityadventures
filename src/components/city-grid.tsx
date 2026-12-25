import { ArrowRight, ChevronDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { countryName } from "@/lib/money";
import { countrySlug, destinationPath } from "@/lib/places";
import { CityCard } from "./city-card";

type City = { slug: string; name: string; countryCode: string; productCount: number };

const tileGrid = "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4";

/**
 * Compact city tiles. Above `tileLimit` cities the first tiles are shown and the rest follow as
 * small links inside a disclosure: every city stays a real link in the server HTML.
 */
export async function CityGrid({
  cities,
  locale,
  fromCents,
  level = "h3",
  tileLimit = 16,
}: {
  cities: City[];
  locale: string;
  fromCents: (slug: string) => number;
  level?: "h2" | "h3";
  tileLimit?: number;
}) {
  const t = await getTranslations("home");
  const tiles = cities.length > tileLimit ? cities.slice(0, 12) : cities;
  const rest = cities.slice(tiles.length);
  return (
    <div>
      <ul className={tileGrid}>
        {tiles.map((city) => (
          <li key={city.slug}>
            <CityCard city={city} locale={locale} size="tile" level={level} fromCents={fromCents(city.slug)} />
          </li>
        ))}
      </ul>
      {rest.length > 0 ? (
        <details className="group mt-5 rounded-2xl border border-line bg-white/70">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 font-semibold text-sea">
            {t("moreCities", { count: rest.length })}
            <ChevronDown className="h-5 w-5 transition group-open:rotate-180" aria-hidden />
          </summary>
          <ul className="flex flex-wrap gap-2 px-5 pb-5">
            {rest.map((city) => (
              <li key={city.slug}>
                <Link
                  href={destinationPath(city.countryCode, city.slug)}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-medium text-sea-night transition hover:border-sea/40"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

/** Cities grouped by country, each country heading linking to its country page. Groups follow the data. */
export async function CitiesByCountry({
  cities,
  locale,
  fromCents,
}: {
  cities: City[];
  locale: string;
  fromCents: (slug: string) => number;
}) {
  const t = await getTranslations("home");
  const groups = new Map<string, City[]>();
  for (const city of cities) {
    const code = city.countryCode.toUpperCase();
    groups.set(code, [...(groups.get(code) ?? []), city]);
  }
  const ordered = [...groups.entries()].sort((a, b) => countryName(a[0], locale).localeCompare(countryName(b[0], locale), locale));
  // Groups flow in one grid: a country with one city takes one column, bigger countries take more.
  const span = (n: number) =>
    [n >= 2 ? "col-span-2" : "", n >= 3 ? "sm:col-span-3" : n === 2 ? "sm:col-span-2" : "sm:col-span-1", n >= 4 ? "lg:col-span-4" : n === 3 ? "lg:col-span-3" : ""].join(" ");
  const inner = (n: number) =>
    n === 1 ? "grid-cols-1" : `grid-cols-2 ${n >= 3 ? "sm:grid-cols-3" : ""} ${n >= 4 ? "lg:grid-cols-4" : ""}`;
  return (
    <div className="grid grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
      {ordered.map(([code, list]) => (
        <section key={code} aria-labelledby={`country-${code}`} className={span(list.length)}>
          <h2 id={`country-${code}`} className="mb-3 border-b border-line pb-1">
            <Link href={`/destinations/${countrySlug(code)}`} className="group flex min-h-11 items-center justify-between gap-2">
              <span className="min-w-0 truncate font-serif text-xl font-semibold tracking-tight text-sea-night sm:text-2xl">{countryName(code, locale)}</span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-normal text-ink/60 sm:text-sm">
                {t("cityCount", { count: list.length })}
                <ArrowRight className="h-4 w-4 text-sea transition group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </h2>
          <ul className={`grid gap-3 sm:gap-5 ${inner(list.length)}`}>
            {list.map((city) => (
              <li key={city.slug}>
                <CityCard city={city} locale={locale} size="tile" level="h3" showCountry={false} fromCents={fromCents(city.slug)} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
