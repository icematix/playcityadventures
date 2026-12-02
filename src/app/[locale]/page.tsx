import { getTranslations, setRequestLocale } from "next-intl/server";
import { cookies } from "next/headers";
import { DestinationSearch } from "@/components/destination-search";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getDestinations, listProducts, formatHours, distanceLabel } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { pickLocale } from "@/lib/catalog";
import { formatMoney, illustrativeCents, isCurrency } from "@/lib/money";
import { destinationPath } from "@/lib/places";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const catalog = await getTranslations("catalog");
  const jar = await cookies();
  const rawCurrency = jar.get("ca_cur")?.value;
  const currency = isCurrency(rawCurrency) ? rawCurrency : "EUR";
  const money = (cents: number) => formatMoney(illustrativeCents(cents, currency), locale, currency);
  const destinations = (await getDestinations(locale)).filter((city) => city.status === "ready");
  const products = await listProducts(locale);
  const kids = products.filter((product) => product.kind === "kids");
  const adults = products.filter((product) => product.kind === "adult");
  const families = products.filter((product) => product.kind === "bundle");
  const collections = await prisma.collection.findMany({
    include: { translations: true },
    orderBy: { sort: "asc" },
  });

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-14 lg:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sea">{t("eyebrow")}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-ink/75">{t("lead")}</p>
        <DestinationSearch />
        <p className="mt-3 text-xs text-ink/50">{t("currencyNote")}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {(["group", "instant", "noApp", "pace", "offline"] as const).map((key) => (
            <li key={key} className="rounded-2xl border border-line bg-foam px-4 py-3 text-sm">
              {t(`benefit.${key}`)}
            </li>
          ))}
        </ul>
      </section>

      <Section title={t("popular")}>
        <div className="grid gap-4 md:grid-cols-2">
          {destinations.map((city) => (
            <Link key={city.slug} href={destinationPath(city.countryCode, city.slug)} className="rounded-2xl border border-line bg-foam p-6">
              <h3 className="font-serif text-3xl">{city.name}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/70">{city.tagline}</p>
            </Link>
          ))}
        </div>
      </Section>

      <ProductRow title={t("forKids")} products={kids} locale={locale} money={money} hours={t("hours")} example={t("exampleBadge")} />
      <ProductRow title={t("forAdults")} products={adults} locale={locale} money={money} hours={t("hours")} example={t("exampleBadge")} />
      <ProductRow title={t("forFamilies")} products={families} locale={locale} money={money} hours={t("hours")} example={t("exampleBadge")} />

      <Section title={catalog("collections")}>
        <div className="grid gap-4 md:grid-cols-3">
          {collections.map((collection) => {
            const copy = pickLocale(collection.translations, locale);
            return (
              <Link key={collection.slug} href={`/collections/${collection.slug}`} className="rounded-2xl border border-line p-5">
                <h3 className="font-serif text-2xl">{copy.name}</h3>
                <p className="mt-2 text-sm text-ink/70">{copy.summary}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section title={t("day")}>
        <ol className="grid gap-4 md:grid-cols-4">
          {(["1", "2", "3", "4"] as const).map((step) => (
            <li key={step} className="rounded-2xl border border-line p-5">
              <h3 className="font-medium">{t(`steps.${step}.title`)}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/70">{t(`steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t("whyTitle")}>
        <div className="grid gap-4 md:grid-cols-3">
          {(["one", "two", "three"] as const).map((key) => (
            <article key={key} className="rounded-2xl bg-foam p-5">
              <h3 className="font-serif text-2xl">{t(`facts.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">{t(`facts.${key}.text`)}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-3xl bg-sea px-6 py-10 text-foam sm:px-10">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">{t("hotelKicker")}</p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight">{t("hotelTitle")}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-foam/85">{t("hotelText")}</p>
          <Button asChild variant="brass" className="mt-6">
            <Link href="/partners">{t("ctaPartners")}</Link>
          </Button>
        </div>
      </section>

      <Section title={t("faqTitle")}>
        <div className="divide-y divide-line rounded-2xl border border-line">
          {(["1", "2", "3", "4"] as const).map((item) => (
            <details key={item} className="px-5 py-4">
              <summary className="cursor-pointer font-medium">{t(`faq.${item}.q`)}</summary>
              <p className="mt-2 text-sm leading-6 text-ink/75">{t(`faq.${item}.a`)}</p>
            </details>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="font-serif text-3xl">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ProductRow({
  title,
  products,
  locale,
  money,
  hours,
  example,
}: {
  title: string;
  products: Awaited<ReturnType<typeof listProducts>>;
  locale: string;
  money: (cents: number) => string;
  hours: string;
  example: string;
}) {
  return (
    <Section title={title}>
      <div className="grid gap-4 md:grid-cols-2">
        {products.map((product) => (
          <Link key={product.slug} href={`/adventures/${product.slug}`} className="rounded-2xl border border-line p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{product.destinationName}</p>
              {product.isExample ? <Badge>{example}</Badge> : null}
            </div>
            <h3 className="mt-2 font-serif text-2xl">{product.name}</h3>
            <p className="mt-2 text-sm text-ink/70">
              {distanceLabel(product.distanceKm, locale)} · {formatHours(product.durationMin, product.durationMax, locale)} {hours}
            </p>
            <p className="mt-3 font-medium">{money(product.priceGrossBeCents)}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
