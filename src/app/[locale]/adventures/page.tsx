import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { distanceLabel, formatHours, getDestinations, listProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { Badge } from "@/components/ui/badge";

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
  const destinations = await getDestinations(locale);
  const products = (await listProducts(locale)).filter((product) => {
    if (query.city && product.destinationSlug !== query.city) return false;
    if (query.kind && product.kind !== query.kind) return false;
    return true;
  });
  const kinds = ["bundle", "kids", "adult"] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">{t("eyebrow")}</p>
      <h1 className="mt-2 font-serif text-5xl tracking-tight">{t("title")}</h1>
      <p className="mt-4 max-w-2xl text-ink/75">{t("lead")}</p>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          <Filter href="/adventures" active={!query.city} label={t("allCities")} />
          {destinations
            .filter((city) => city.status === "ready")
            .map((city) => (
              <Filter
                key={city.slug}
                href={`/adventures?city=${city.slug}${query.kind ? `&kind=${query.kind}` : ""}`}
                active={query.city === city.slug}
                label={city.name}
              />
            ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Filter href={query.city ? `/adventures?city=${query.city}` : "/adventures"} active={!query.kind} label={t("allKinds")} />
          {kinds.map((item) => (
            <Filter
              key={item}
              href={`/adventures?kind=${item}${query.city ? `&city=${query.city}` : ""}`}
              active={query.kind === item}
              label={t(item)}
            />
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <p className="font-serif text-3xl">{t("emptyTitle")}</p>
          <p className="mt-2 text-sm text-ink/70">{t("empty")}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/adventures/${product.slug}`}
              className="rounded-3xl border border-line bg-foam p-5 hover:border-sea/40"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.16em] text-ink/50">
                  {product.destinationName} · {t(product.kind as "bundle")}
                </p>
                <Badge>{home("exampleBadge")}</Badge>
              </div>
              <h2 className="mt-3 font-serif text-3xl leading-tight">{product.name}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/70">{product.summary}</p>
              <p className="mt-4 text-sm text-ink/60">
                {product.routeFrom} → {product.routeTo}
                {" · "}
                {distanceLabel(product.distanceKm, locale)}
                {" · "}
                {formatHours(product.durationMin, product.durationMax, locale)} {home("hours")}
              </p>
              <p className="mt-4 font-serif text-2xl">{formatMoney(product.priceGrossBeCents, locale)}</p>
              <p className="text-xs text-ink/45">{home("inclBe")}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Filter({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-3 py-1.5 text-sm ${
        active ? "border-ink bg-ink text-foam" : "border-line bg-foam text-ink/80"
      }`}
    >
      {label}
    </Link>
  );
}
