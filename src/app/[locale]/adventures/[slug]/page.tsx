import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AddToCart } from "@/components/add-to-cart";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { distanceLabel, getProduct, listProducts } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { LOCALES } from "@/lib/locales";
import { formatMoney } from "@/lib/money";
import { destinationPath } from "@/lib/places";

export const revalidate = 3600;

export async function generateStaticParams() {
  const rows = await prisma.product.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return LOCALES.flatMap((locale) => rows.map((row) => ({ locale, slug: row.slug })));
}

export default async function AdventurePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = await getProduct(slug, locale);
  if (!product) notFound();
  const t = await getTranslations("product");
  const catalog = await getTranslations("catalog");
  const home = await getTranslations("home");
  const related = (await listProducts(locale)).filter(
    (item) => item.destinationSlug === product.destinationSlug && item.slug !== product.slug,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm text-ink/60">
        <Link href="/adventures" className="underline decoration-brass underline-offset-4">
          {catalog("title")}
        </Link>
        {" / "}
        <Link href={destinationPath(product.countryCode, product.destinationSlug)} className="underline decoration-brass underline-offset-4">
          {product.destinationName}
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge tone="ink">{catalog(product.kind as "bundle")}</Badge>
        {product.filesAreSample ? <Badge>{t("sampleFlag")}</Badge> : null}
        <span className="text-xs uppercase tracking-[0.14em] text-ink/45">{product.sku}</span>
      </div>
      <div className="mt-4 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight">{product.name}</h1>
          <p className="mt-3 text-lg text-ink/70">{product.subtitle}</p>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Fact label={t("stops")} value={String(product.stops)} />
            {product.distanceKm > 0 ? <Fact label={t("distance")} value={distanceLabel(product.distanceKm, locale)} /> : null}
            <Fact label={t("ages")} value={product.subtitle} />
          </dl>
          {product.routeFrom !== "not stated" ? (
            <p className="mt-2 text-sm text-ink/60">
              {product.routeFrom} → {product.routeTo}
            </p>
          ) : null}
          {product.shorterDistanceKm && product.shorterFromStop && product.shorterToStop ? (
            <p className="mt-2 text-sm text-sea-deep">
              {t("shorter", {
                from: product.shorterFromStop,
                to: product.shorterToStop,
                km: distanceLabel(product.shorterDistanceKm, locale),
              })}
            </p>
          ) : null}
          <p className="mt-8 text-lg leading-8">{product.summary}</p>
          <p className="mt-4 leading-7 text-ink/80">{product.detail}</p>
          <h2 className="mt-10 font-serif text-3xl">{t("included")}</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {product.includes.filter((item) => !isSampleDisclaimer(item)).map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl border border-line bg-paper p-5">
            <h2 className="font-serif text-2xl">{t("sourceTitle")}</h2>
            {product.filesAreSample ? <p className="mt-2 text-sm leading-6">{t("sampleFlag")}</p> : null}
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {product.etsyListings.map((item) => (
                <li key={`${item.locale}-${item.etsyListingId}`}>
                  Etsy {item.locale.toUpperCase()}: {item.etsyListingId || t("etsyMissing")} ({item.idStatus})
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-sm leading-6 text-ink/70">{t("licence")}</p>
          <p className={`mt-3 text-sm leading-6 ${product.filesAreSample ? "text-stamp" : "text-ink/70"}`}>
            {product.filesAreSample ? t("sample") : t("realDownload")}
          </p>
        </div>
        <div className="sticky bottom-4 z-30 space-y-4 self-start lg:top-24">
          <div>
            <p className="font-serif text-4xl">{formatMoney(product.priceGrossBeCents, locale)}</p>
            <p className="text-xs text-ink/50">{home("inclBe")}</p>
          </div>
          <AddToCart
            slug={product.slug}
            name={product.name}
            priceGrossBeCents={product.priceGrossBeCents}
            defaultLocale={locale}
            fileLocales={[...new Set(product.files.map((file) => file.locale))]}
          />
        </div>
      </div>
      {related.length > 0 ? (
        <div className="mt-14">
          <h2 className="font-serif text-3xl">{t("also")}</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {related.map((item) => (
              <Link key={item.slug} href={`/adventures/${item.slug}`} className="rounded-2xl border border-line p-4 hover:border-sea/40">
                <p className="text-xs uppercase tracking-[0.14em] text-ink/45">{catalog(item.kind as "bundle")}</p>
                <p className="mt-1 font-serif text-2xl">{item.name}</p>
                <p className="mt-2 text-sm">{formatMoney(item.priceGrossBeCents, locale)}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function isSampleDisclaimer(text: string): boolean {
  return /one-page sample|voorbeeld van één pagina|exemple d.une page|einseitiges Muster/i.test(text);
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-foam px-3 py-3">
      <dt className="text-[11px] uppercase tracking-[0.14em] text-ink/45">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
