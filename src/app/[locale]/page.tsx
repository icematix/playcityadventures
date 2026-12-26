import { Price } from "@/components/price";
import { ArrowRight, Check, Compass, Download, Map, Plus, Printer, Search, Sparkles, Trophy, Users } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CityGrid } from "@/components/city-grid";
import { DestinationSearch } from "@/components/destination-search";
import { HomePreview } from "@/components/home-preview";
import { ProductCard } from "@/components/product-card";
import { RouteArt } from "@/components/route-art";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getDestinations, listProducts } from "@/lib/catalog";
import { company } from "@/lib/company";
import { isLocale } from "@/lib/locales";
import { notFound } from "next/navigation";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { teaserPromo } from "@/lib/teaser";

export const dynamic = "force-dynamic";

const KIND_PRICE = { kids: 995, adult: 1495, bundle: 1995 } as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "", title: `${t("homeTitle")} · City Adventures`, absoluteTitle: true, description: t("homeDescription") });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const catalog = await getTranslations("catalog");
  const destinations = (await getDestinations(locale)).filter((city) => city.status === "ready" && city.productCount > 0);
  const products = await listProducts(locale);
  const lowest = (slug: string) =>
    Math.min(...products.filter((product) => product.destinationSlug === slug).map((product) => product.priceGrossBeCents));
  const kinds = ["kids", "adult", "bundle"] as const;
  // One of each kind, from different cities, for the featured row.
  const featured = kinds
    .map((kind, index) => products.filter((product) => product.kind === kind)[index * 2] ?? products.find((product) => product.kind === kind))
    .filter((product): product is (typeof products)[number] => Boolean(product));
  const email = company().email;
  const faq = (["1", "2", "3", "4"] as const).map((item) => ({ q: t(`faq.${item}.q`), a: t(`faq.${item}.a`) }));
  const teaser = teaserPromo(locale);

  return (
    <div>
      <JsonLd data={faqJsonLd(faq)} />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="map-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sea shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-brass-deep" aria-hidden />
              {t("eyebrow")}
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] text-sea-night sm:text-6xl lg:text-7xl">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/70 sm:text-xl">{t("lead")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-7 shadow-[var(--shadow-lift)]">
                <Link href="/adventures">
                  {t("ctaAdventures")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full bg-white/60 px-7">
                <a href="#cities">{t("ctaExplore")}</a>
              </Button>
            </div>
            {teaser ? (
              <p className="mt-4">
                <Link href={teaser.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sea underline decoration-brass decoration-2 underline-offset-4">
                  {teaser.homeLink}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </p>
            ) : null}
            <ul className={`${teaser ? "mt-5" : "mt-9"} grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 text-sm text-ink/75`}>
              {(["1", "2", "3", "4"] as const).map((key) => (
                <li key={key} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sea text-paper">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  {t(`trust.${key}`)}
                </li>
              ))}
            </ul>
          </div>
          <HeroVisual
            caseLabel={t("mockCase")}
            stops={t("mockStops")}
            clue={t("mockClue")}
            clueText={t("mockClueText")}
            price={<Price cents={995} template={t.raw("fromPrice") as string} />}
          />
        </div>
      </section>

      {/* Cities: the city finder sits right under the hero ("Kies je stad" jumps here). */}
      <section id="cities" className="scroll-mt-20 border-b border-line bg-sand/70">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-5xl">{t("popular")}</h2>
              <p className="mt-3 text-base leading-7 text-ink/65 sm:text-lg">{t("citiesLead", { count: destinations.length })}</p>
            </div>
            <Link href="/destinations" className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sea">
              {t("allCities", { count: destinations.length })}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="mt-6 max-w-xl">
            <DestinationSearch />
          </div>
          <div className="mt-6">
            <CityGrid cities={destinations} locale={locale} fromCents={lowest} />
          </div>
        </div>
      </section>

      <HomePreview locale={locale} />

      {/* Choose your kind */}
      <Section eyebrow={catalog("title")} title={t("chooseTitle")} lead={t("chooseLead")}>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {kinds.map((kind) => (
            <Link
              key={kind}
              href={`/adventures?kind=${kind}`}
              className={`grain group relative flex flex-col overflow-hidden rounded-3xl p-5 pt-16 md:min-h-[23rem] md:p-7 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
                kind === "kids" ? "bg-foam text-ink" : kind === "adult" ? "bg-sea-deep text-paper" : "bg-sea text-paper"
              }`}
            >
              <RouteArt
                seed={`kind-${kind}`}
                stops={8}
                variant={kind}
                showNumbers={false}
                className="absolute inset-x-0 top-0 h-20 w-full opacity-90 [mask-image:linear-gradient(to_bottom,black_40%,transparent)] md:h-44"
              />
              <div className="relative mt-auto">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-2xl md:h-12 md:w-12 ${
                    kind === "kids" ? "bg-stamp text-paper" : "bg-brass text-sea-night"
                  }`}
                >
                  {kind === "kids" ? <Map className="h-6 w-6" aria-hidden /> : kind === "adult" ? <Search className="h-6 w-6" aria-hidden /> : <Users className="h-6 w-6" aria-hidden />}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold tracking-tight md:mt-5 md:text-2xl">{t(`choose.${kind}.title`)}</h3>
                <p className={`mt-2 text-sm leading-6 ${kind === "kids" ? "text-ink/70" : "text-paper/75"}`}>{t(`choose.${kind}.text`)}</p>
                <div className="mt-4 flex items-center justify-between md:mt-6">
                  <p className="font-serif text-2xl font-semibold"><Price cents={KIND_PRICE[kind]} /></p>
                  <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${kind === "kids" ? "text-sea" : "text-brass"}`}>
                    {t("choose.cta")}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured */}
      <Section eyebrow={t("all")} title={t("featuredTitle")} action={{ href: "/adventures", label: t("viewAll") }}>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 [&>*:nth-child(3)]:hidden lg:[&>*:nth-child(3)]:flex">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} locale={locale} />
          ))}
        </div>
      </Section>

      {/* How it works */}
      <section className="grain relative overflow-hidden bg-sea-night py-12 text-paper sm:py-28">
        <div className="map-dots-light absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">{t("day")}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{t("dayLead")}</h2>
          </div>
          <ol className="mt-8 grid gap-px sm:mt-14 overflow-hidden rounded-3xl border border-paper/10 bg-paper/10 md:grid-cols-2 lg:grid-cols-4">
            {(["1", "2", "3", "4"] as const).map((step, index) => {
              const Icon = [Download, Printer, Compass, Trophy][index];
              return (
                <li key={step} className="grid grid-cols-[auto_1fr] gap-x-4 bg-sea-night/95 p-5 sm:block sm:p-7">
                  <div className="row-span-2 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brass/15 text-brass">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="hidden font-serif text-5xl font-semibold text-paper/10 sm:inline">0{step}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold sm:mt-6 sm:text-xl">{t(`steps.${step}.title`)}</h3>
                  <p className="mt-1 text-sm leading-6 text-paper/65 sm:mt-2">{t(`steps.${step}.text`)}</p>
                </li>
              );
            })}
          </ol>
          <Button asChild variant="brass" size="lg" className="mt-8 rounded-full px-7 sm:mt-10">
            <Link href="/how-it-works">
              {t("day")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why */}
      <Section eyebrow="City Adventures" title={t("whyTitle")} lead={t("whyLead")}>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {(["one", "two", "three"] as const).map((key, index) => (
            <article key={key} className="rounded-3xl border border-line bg-white/60 p-5 shadow-[var(--shadow-card)] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stamp">{t(`facts.${key}.kicker`)}</p>
              <h3 className="mt-2 font-serif text-xl font-semibold tracking-tight sm:mt-3 sm:text-2xl">{t(`facts.${key}.title`)}</h3>
              <p className="mt-2 sm:mt-3 text-sm leading-6 text-ink/70">{t(`facts.${key}.text`)}</p>
              <div className="mt-6 hidden h-1 w-12 rounded-full sm:block" style={{ background: ["#203D32", "#E7BD79", "#BF7055"][index] }} />
            </article>
          ))}
        </div>
      </Section>

      {/* Hosts */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="grain relative overflow-hidden rounded-[2rem] bg-sea px-6 py-9 text-paper sm:px-12 sm:py-16">
          <RouteArt
            seed="hosts"
            stops={10}
            variant="bundle"
            showNumbers={false}
            className="absolute inset-y-0 right-0 hidden h-full w-1/2 opacity-60 [mask-image:linear-gradient(to_right,transparent,black_40%)] md:block"
          />
          <div className="relative max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brass">{t("hotelKicker")}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{t("hotelTitle")}</h2>
            <p className="mt-4 text-base leading-7 text-paper/80">{t("hotelText")}</p>
            <Button asChild variant="brass" size="lg" className="mt-6 rounded-full px-7 sm:mt-8">
              <Link href="/partners">
                {t("ctaPartners")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sea">FAQ</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight">{t("faqTitle")}</h2>
          <p className="mt-4 max-w-sm text-ink/65">{t("faqLead")}</p>
          {email ? (
            <a href={`mailto:${email}`} className="mt-2 inline-flex min-h-11 items-center font-medium text-sea underline decoration-brass decoration-2 underline-offset-4">
              {email}
            </a>
          ) : null}
        </div>
        <div className="divide-y divide-line rounded-3xl border border-line bg-white/60 shadow-[var(--shadow-card)]">
          {(["1", "2", "3", "4"] as const).map((item) => (
            <details key={item} className="group px-6 py-5">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-serif text-lg font-semibold">
                {t(`faq.${item}.q`)}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foam transition group-open:rotate-45 group-open:bg-sea group-open:text-paper">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-6 text-ink/70">{t(`faq.${item}.a`)}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-6 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-foam px-6 py-10 text-center sm:px-12 sm:py-14">
          <div className="map-dots absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <Compass className="mx-auto h-10 w-10 text-stamp" aria-hidden />
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{t("finalTitle")}</h2>
            <p className="mx-auto mt-4 max-w-lg text-ink/70">{t("finalText")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/adventures">
                  {t("ctaAdventures")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-xs text-ink/65">{t("currencyNote")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  lead,
  action,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  action?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sea">{eyebrow}</p> : null}
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-sea-night sm:text-5xl">{title}</h2>
          {lead ? <p className="mt-3 text-base leading-7 text-ink/65 sm:mt-4 sm:text-lg sm:leading-8">{lead}</p> : null}
        </div>
        {action ? (
          <Link href={action.href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sea">
            {action.label}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        ) : null}
      </div>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}

function HeroVisual({
  caseLabel,
  stops,
  clue,
  clueText,
  price,
}: {
  caseLabel: string;
  stops: string;
  clue: string;
  clueText: string;
  price: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto aspect-[5/5] w-full max-w-[34rem] lg:aspect-[5/5.2]" aria-hidden>
      {/* Back sheet: map */}
      <div className="absolute left-[6%] top-[4%] w-[78%] rotate-[-5deg] overflow-hidden rounded-2xl border border-line bg-paper p-2 shadow-[var(--shadow-lift)]">
        <RouteArt seed="hero-map" stops={12} variant="kids" className="aspect-[4/3] w-full rounded-xl" />
      </div>
      {/* Case file */}
      <div className="absolute bottom-[6%] right-[2%] w-[64%] rotate-[4deg] rounded-2xl bg-sea-deep p-5 text-paper shadow-[0_40px_80px_-30px_rgba(16,36,29,0.6)]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brass">{caseLabel} · 07</span>
          <span className="rounded-full border border-brass/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brass">
            {stops}
          </span>
        </div>
        <RouteArt seed="hero-case" stops={8} variant="adult" showNumbers={false} className="mt-4 aspect-[16/9] w-full rounded-lg" />
        <div className="mt-4 space-y-1.5">
          <div className="h-2 w-4/5 rounded-full bg-paper/20" />
          <div className="h-2 w-3/5 rounded-full bg-paper/15" />
        </div>
        <div className="absolute -right-3 -top-5 grid h-20 w-20 rotate-[14deg] place-items-center rounded-full border-2 border-dashed border-stamp bg-paper/95 text-center text-[10px] font-bold uppercase leading-tight tracking-[0.1em] text-stamp">
          Top
          <br />
          secret
        </div>
      </div>
      {/* Clue card */}
      <div className="animate-float absolute left-0 top-[52%] w-[52%] rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-lift)] [--tilt:-3deg]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-stamp">{clue}</p>
        <p className="mt-2 font-serif text-sm font-semibold leading-snug text-sea-night">{clueText}</p>
        <div className="mt-3 flex gap-1.5">
          {["3", "?", "?", "?"].map((digit, index) => (
            <span
              key={index}
              className={`grid h-8 w-7 place-items-center rounded-md text-sm font-bold ${index === 0 ? "bg-sea text-paper" : "bg-foam text-ink/65"}`}
            >
              {digit}
            </span>
          ))}
        </div>
      </div>
      {/* Price tag */}
      <div className="absolute right-[6%] top-[2%] rounded-full bg-brass px-4 py-2 text-sm font-semibold text-sea-night shadow-[var(--shadow-lift)]">
        {price}
      </div>
    </div>
  );
}
