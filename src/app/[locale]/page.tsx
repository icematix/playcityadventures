import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDestinations, listProducts, formatHours, distanceLabel } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const kind = await getTranslations("catalog");
  const destinations = await getDestinations(locale);
  const products = await listProducts(locale);
  const featured = products.find((product) => product.slug === "paris-adult") ?? products[0];

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-8 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sea">{t("eyebrow")}</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-ink/75">{t("lead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/adventures">{t("ctaAdventures")}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/partners">{t("ctaPartners")}</Link>
            </Button>
          </div>
        </div>
        {featured ? (
          <Link href={`/adventures/${featured.slug}`} className="case-frame block rounded-[28px] border border-ink/10 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{t("case")}</p>
              <Badge>{t("exampleBadge")}</Badge>
            </div>
            <p className="mt-6 text-sm text-ink/60">{featured.destinationName}</p>
            <h2 className="mt-1 font-serif text-4xl leading-tight">{featured.name}</h2>
            <div className="mt-8 flex gap-4">
              <div className="flex flex-col items-center pt-1">
                <span className="h-2.5 w-2.5 rounded-full bg-stamp" />
                <span className="w-px flex-1 bg-ink/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-sea" />
              </div>
              <div className="space-y-8">
                <p className="font-medium">{featured.routeFrom}</p>
                <p className="font-medium">{featured.routeTo}</p>
              </div>
            </div>
            <p className="mt-8 text-sm text-ink/70">
              {featured.stops} {t("stops")} · {distanceLabel(featured.distanceKm, locale)} · {formatHours(featured.durationMin, featured.durationMax, locale)} {t("hours")}
            </p>
            <p className="mt-4 font-serif text-3xl">{formatMoney(featured.priceGrossBeCents, locale)}</p>
            <p className="text-xs text-ink/50">{t("inclBe")}</p>
          </Link>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-8 md:grid-cols-3">
        {(["one", "two", "three"] as const).map((key) => (
          <article key={key} className="rounded-3xl border border-line bg-foam/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sea">{t(`facts.${key}.kicker`)}</p>
            <h2 className="mt-2 font-serif text-2xl">{t(`facts.${key}.title`)}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/75">{t(`facts.${key}.text`)}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl">{t("cities")}</h2>
          <Link href="/adventures" className="text-sm underline decoration-brass underline-offset-4">
            {t("all")}
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {destinations.map((city) => (
            <Link
              key={city.slug}
              href={`/destinations/${city.slug}`}
              className="flex min-h-52 flex-col justify-between rounded-3xl border border-line bg-foam p-5 hover:border-sea/40"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-ink/45">{city.countryCode}</p>
                <h3 className="mt-2 font-serif text-3xl">{city.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">{city.tagline}</p>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-sea">
                {city.status === "planned" ? t("planned") : kind("count", { count: city.productCount })}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="font-serif text-4xl">{t("day")}</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {(["1", "2", "3", "4"] as const).map((step, index) => (
            <li key={step} className="rounded-3xl border border-line p-5">
              <p className="font-serif text-3xl text-brass">0{index + 1}</p>
              <h3 className="mt-3 font-medium">{t(`steps.${step}.title`)}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/70">{t(`steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="overflow-hidden rounded-[28px] bg-sea-deep px-6 py-10 text-foam sm:px-10">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">{t("hotelKicker")}</p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight">{t("hotelTitle")}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-foam/80">{t("hotelText")}</p>
          <Button asChild variant="brass" className="mt-6">
            <Link href="/partners">{t("ctaPartners")}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
