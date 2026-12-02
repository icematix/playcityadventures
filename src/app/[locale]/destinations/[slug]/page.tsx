import { redirect } from "@/i18n/navigation";
import { getDestination, getDestinations } from "@/lib/catalog";
import { countryCodeFromSlug, destinationPath } from "@/lib/places";
import { countryName } from "@/lib/money";
import { Link } from "@/i18n/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";

export default async function CountryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const code = countryCodeFromSlug(slug);
  const city = await getDestination(slug, locale);
  if (!code && city && city.status === "ready") {
    redirect({ href: destinationPath(city.countryCode, city.slug), locale });
  }
  if (!code) {
    redirect({ href: "/destinations", locale });
  }
  const t = await getTranslations("catalog");
  const cities = (await getDestinations(locale)).filter(
    (item) => item.countryCode === code && item.status === "ready",
  );
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">{t("eyebrow")}</p>
      <h1 className="mt-2 font-serif text-5xl">{countryName(code!, locale)}</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {cities.map((item) => (
          <Link
            key={item.slug}
            href={destinationPath(item.countryCode, item.slug)}
            className="rounded-2xl border border-line bg-foam p-6"
          >
            <h2 className="font-serif text-3xl">{item.name}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/75">{item.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
