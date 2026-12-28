import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, Download, Footprints, Smartphone } from "lucide-react";
import { CityCard } from "@/components/city-card";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { prisma } from "@/lib/db";
import { getDestinations, listProducts } from "@/lib/catalog";
import { isPlacement } from "@/lib/places";
import { isBot } from "@/lib/bots";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { chooseSeoTitle, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  const property = await prisma.property.findUnique({ where: { slug }, select: { name: true, city: true } });
  // Partner pages repeat the catalogue; they stay out of search results.
  const picked = chooseSeoTitle(
    property
      ? [t("guestTitle", { venue: property.name, city: property.city }), t("guestTitleShort", { city: property.city }), t("homeTitle")]
      : [t("homeTitle")],
  );
  return pageMetadata({
    locale,
    path: `/p/${slug}`,
    title: picked.title,
    absoluteTitle: picked.absoluteTitle,
    noindex: true,
  });
}

export default async function GuestPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ place?: string }>;
}) {
  const { locale, slug } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const property = await prisma.property.findUnique({
    where: { slug },
    include: { partner: true },
  });
  if (!property || property.partner.status !== "active") notFound();
  const place = isPlacement(query.place) ? query.place : "";
  const jar = await cookies();
  const agent = (await headers()).get("user-agent");
  const sid = jar.get("ca_sid")?.value;
  // Count a visit once per guest and property; a visit from another partner's page replaces it (last click).
  const known = sid ? await prisma.referralSession.findUnique({ where: { id: sid }, select: { propertyId: true } }) : null;
  if (!isBot(agent) && known?.propertyId !== property.id) {
    const visit = new URLSearchParams({ slug: property.slug, locale });
    if (place) visit.set("place", place);
    redirect(`/api/visit?${visit.toString()}`);
  }

  const t = await getTranslations("partners");
  const products = await listProducts(locale);
  const destinations = (await getDestinations(locale)).filter((city) => city.status === "ready");
  const local = products.filter((product) => product.destinationSlug === property.destinationSlug);
  const localCity = destinations.find((city) => city.slug === property.destinationSlug);
  const allOthers = destinations.filter((city) => city.slug !== property.destinationSlug);
  // With local games on the page, a short teaser of other cities is enough; without them, show every city.
  const others = local.length > 0 ? allOthers.slice(0, 6) : allOthers;
  const lowest = (citySlug: string) =>
    Math.min(...products.filter((product) => product.destinationSlug === citySlug).map((product) => product.priceGrossBeCents));

  const steps = [
    { icon: Footprints, title: t("guestStep1Title"), text: t("guestStep1Text") },
    { icon: Download, title: t("guestStep2Title"), text: t("guestStep2Text") },
    { icon: Smartphone, title: t("guestStep3Title"), text: t("guestStep3Text") },
  ];

  return (
    <div>
      <PageHero
        tone="dark"
        seed={`guest-${property.slug}`}
        eyebrow={t("guestEyebrow", { venue: property.name })}
        title={localCity ? t("guestTitleCity", { city: localCity.name }) : t("guestTitle")}
        lead={t("guestLead", { venue: property.name })}
      >
        <ul className="mt-7 flex flex-wrap gap-2 text-sm">
          {[t("guestFact1"), t("guestFact2"), t("guestFact3")].map((fact) => (
            <li key={fact} className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 bg-paper/5 px-3.5 py-1.5 text-paper/85">
              <Check className="size-3.5 text-brass" aria-hidden />
              {fact}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        {local.length > 0 && localCity ? (
          <section>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stamp">{t("guestGamesEyebrow")}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {t("guestGames", { city: localCity.name })}
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {local.map((product) => (
                <ProductCard key={product.slug} product={product} locale={locale} showCity={false} />
              ))}
            </div>
            {others.length < allOthers.length ? (
              <Link
                href="/destinations"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-sm font-semibold hover:bg-black/5"
              >
                {t("guestAllCities", { count: allOthers.length + 1 })}
              </Link>
            ) : null}
          </section>
        ) : null}

        <section className={local.length > 0 ? "mt-16" : ""}>
          <h2 className="font-serif text-3xl font-semibold tracking-tight">{t("guestHowTitle")}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-3xl border border-line bg-white/70 p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-sea-night text-brass">
                    <step.icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-serif text-3xl font-semibold text-brass-deep">0{index + 1}</span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {others.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">
              {local.length > 0 ? t("guestOtherCities") : t("guestChooseCity")}
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((city) => (
                <CityCard key={city.slug} city={city} locale={locale} fromCents={lowest(city.slug)} />
              ))}
            </div>
            {others.length < allOthers.length ? (
              <Link
                href="/destinations"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-sm font-semibold hover:bg-black/5"
              >
                {t("guestAllCities", { count: allOthers.length + 1 })}
              </Link>
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}
