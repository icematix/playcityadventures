import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Price } from "./price";
import { Link } from "@/i18n/navigation";
import { countryName } from "@/lib/money";
import { destinationPath } from "@/lib/places";
import { RouteArt } from "./route-art";

export async function CityCard({
  city,
  locale,
  fromCents,
  size = "default",
  level = "h3",
}: {
  city: { slug: string; name: string; countryCode: string; productCount: number };
  locale: string;
  fromCents: number;
  size?: "default" | "large";
  /** h3 under a section heading; h2 where the cards sit right under the page title. */
  level?: "h2" | "h3";
}) {
  const t = await getTranslations("home");
  const Heading = level;
  return (
    <Link
      href={destinationPath(city.countryCode, city.slug)}
      className={`group relative flex overflow-hidden rounded-3xl border border-line shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
        size === "large" ? "min-h-[22rem]" : "min-h-[17rem]"
      }`}
    >
      <RouteArt
        seed={`city-${city.slug}`}
        stops={9}
        variant="city"
        showNumbers={false}
        band={[30, 140]}
        className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-sea-night/90 via-sea-night/50 to-transparent" />
      <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
            {countryName(city.countryCode, locale)}
          </p>
          <Heading className={`mt-1 font-serif font-semibold tracking-tight text-paper ${size === "large" ? "text-5xl" : "text-4xl"}`}>
            {city.name}
          </Heading>
          <p className="mt-2 text-sm text-paper/80">
            {t("adventuresCount", { count: city.productCount })} · <Price cents={fromCents} template={t.raw("fromPrice") as string} />
          </p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper text-sea transition group-hover:bg-brass">
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
