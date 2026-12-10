import { getTranslations, setRequestLocale } from "next-intl/server";
import { cookies } from "next/headers";
import { ProductCard } from "@/components/product-card";
import { PageHero } from "@/components/page-hero";
import { Link } from "@/i18n/navigation";
import { getDestinations, listProducts } from "@/lib/catalog";
import { isCurrency } from "@/lib/money";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/adventures", title: t("adventuresTitle"), description: t("adventuresDescription") });
}

export default async function AdventuresPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ city?: string; kind?: string }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const home = await getTranslations("home");
  const jar = await cookies();
  const rawCurrency = jar.get("ca_cur")?.value;
  const currency = isCurrency(rawCurrency) ? rawCurrency : "EUR";
  const destinations = (await getDestinations(locale)).filter((city) => city.status === "ready");
  const products = (await listProducts(locale)).filter((product) => {
    if (query.city && product.destinationSlug !== query.city) return false;
    if (query.kind && product.kind !== query.kind) return false;
    return true;
  });
  const kinds = ["kids", "adult", "bundle"] as const;
  const kindTitle = query.kind && (kinds as readonly string[]).includes(query.kind) ? t(query.kind as "kids") : t("title");

  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={kindTitle} lead={t("lead")} seed={`list-${query.kind ?? "all"}`} />

      <div className="sticky top-[4.5rem] z-20 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
            <Filter href={query.kind ? `/adventures?kind=${query.kind}` : "/adventures"} active={!query.city} label={t("allCities")} />
            {destinations.map((city) => (
              <Filter
                key={city.slug}
                href={`/adventures?city=${city.slug}${query.kind ? `&kind=${query.kind}` : ""}`}
                active={query.city === city.slug}
                label={city.name}
              />
            ))}
          </div>
          <div className="flex gap-1 rounded-full border border-line bg-white/70 p-1">
            <Segment href={query.city ? `/adventures?city=${query.city}` : "/adventures"} active={!query.kind} label={t("allKinds")} />
            {kinds.map((item) => (
              <Segment
                key={item}
                href={`/adventures?kind=${item}${query.city ? `&city=${query.city}` : ""}`}
                active={query.kind === item}
                label={t(item)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <p className="text-sm text-ink/55">{t("count", { count: products.length })}</p>
        {products.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-line px-6 py-20 text-center">
            <p className="font-serif text-3xl font-semibold">{t("emptyTitle")}</p>
            <p className="mt-2 text-sm text-ink/65">{t("empty")}</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} locale={locale} currency={currency} />
            ))}
          </div>
        )}
        <p className="mt-10 text-xs text-ink/45">{home("currencyNote")}</p>
      </div>
    </div>
  );
}

function Filter({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
        active ? "border-sea bg-sea text-paper" : "border-line bg-white/70 text-ink/75 hover:border-sea/40"
      }`}
    >
      {label}
    </Link>
  );
}

function Segment({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${active ? "bg-sea-night text-paper" : "text-ink/65 hover:text-ink"}`}
    >
      {label}
    </Link>
  );
}
