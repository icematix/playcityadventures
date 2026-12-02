import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDestinations } from "@/lib/catalog";
import { countryName } from "@/lib/money";
import { countrySlug, destinationPath } from "@/lib/places";

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const cities = (await getDestinations(locale)).filter((city) => city.status === "ready");
  const countries = [...new Set(cities.map((city) => city.countryCode))];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">{t("eyebrow")}</p>
      <h1 className="mt-2 font-serif text-5xl">{t("destinations")}</h1>
      <p className="mt-4 max-w-2xl text-ink/75">{t("directoryLead")}</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {countries.map((code) => (
          <Link key={code} href={`/destinations/${countrySlug(code)}`} className="rounded-full border border-line px-3 py-1.5 text-sm">
            {countryName(code, locale)}
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {cities.map((city) => (
          <Link key={city.slug} href={destinationPath(city.countryCode, city.slug)} className="rounded-2xl border border-line bg-foam p-6">
            <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{countryName(city.countryCode, locale)}</p>
            <h2 className="mt-2 font-serif text-3xl">{city.name}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/75">{city.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
