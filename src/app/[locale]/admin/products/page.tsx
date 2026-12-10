/* eslint-disable @next/next/no-img-element */
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductControls } from "@/components/admin-actions";
import { Panel, StatusPill } from "@/components/admin-ui";
import { Link } from "@/i18n/navigation";
import { productName } from "@/content/product-names";
import { productCovers } from "@/content/previews";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { isAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

const LOCALES = ["nl", "en", "fr", "de"] as const;

export default async function AdminProducts({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) return null;
  const t = await getTranslations("admin");
  const [destinations, sales] = await Promise.all([
    prisma.destination.findMany({
      include: {
        translations: true,
        products: {
          include: { translations: true, files: { select: { locale: true, role: true, bytes: true } } },
          orderBy: { kind: "desc" },
        },
      },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.orderItem.groupBy({
      by: ["productId"],
      where: { order: { status: "paid", isTest: false } },
      _sum: { quantity: true, grossCents: true },
    }),
  ]);
  const salesBy = new Map(sales.map((row) => [row.productId, row._sum]));
  const productCount = destinations.reduce((n, d) => n + d.products.length, 0);
  const online = destinations.reduce((n, d) => n + d.products.filter((p) => p.published).length, 0);
  const fileCount = destinations.reduce((n, d) => n + d.products.reduce((m, p) => m + p.files.length, 0), 0);

  return (
    <div className="space-y-6">
      <p className="text-sm text-ink/70">
        {t("productsSummary", { online, total: productCount, files: fileCount })} {t("productsLead")}
      </p>
      {destinations.map((destination) => {
        const city =
          destination.translations.find((tr) => tr.locale === locale)?.name ??
          destination.translations.find((tr) => tr.locale === "en")?.name ??
          destination.slug;
        return (
          <Panel
            key={destination.id}
            title={city}
            action={destination.status === "ready" ? undefined : <StatusPill tone="muted">{destination.status}</StatusPill>}
          >
            <ul className="divide-y divide-line">
              {destination.products.map((product) => {
                const tr = product.translations.find((row) => row.locale === locale) ?? product.translations[0];
                const name = productName(product.slug, product.kind, locale, tr?.name ?? product.slug, city);
                const cover = productCovers(destination.slug, product.kind, locale)[0];
                const sold = salesBy.get(product.id);
                const fileLangs = LOCALES.map((lang) => ({ lang, n: product.files.filter((file) => file.locale === lang).length }));
                return (
                  <li key={product.id} className="flex flex-wrap items-center gap-4 py-3 text-sm">
                    <div className="h-16 w-12 shrink-0 overflow-hidden rounded-md border border-line bg-sand">
                      {cover ? <img src={cover.src} alt="" className="h-full w-full object-cover" loading="lazy" /> : null}
                    </div>
                    <div className="min-w-[200px] flex-1">
                      <Link href={`/adventures/${product.slug}`} className="font-medium underline decoration-brass underline-offset-4">
                        {name}
                      </Link>
                      <p className="text-xs text-ink/55">
                        {t(`kind.${product.kind}`)} · {product.sku}
                        {product.kind !== "bundle" ? ` · ${product.stops} ${t("stops")}` : ""}
                      </p>
                      <p className="mt-1 flex flex-wrap gap-1">
                        {product.kind === "bundle" ? (
                          <span className="text-xs text-ink/50">{t("bundleFiles")}</span>
                        ) : (
                          fileLangs.map(({ lang, n }) => (
                            <span
                              key={lang}
                              title={t("filesIn", { count: n, lang: lang.toUpperCase() })}
                              className={`rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase ${n > 0 ? "bg-sea/10 text-sea-deep" : "bg-ink/5 text-ink/35 line-through"}`}
                            >
                              {lang}
                              {n > 0 ? ` ${n}` : ""}
                            </span>
                          ))
                        )}
                      </p>
                    </div>
                    <div className="w-28 text-right text-xs text-ink/65">
                      <span className="block text-sm tabular-nums text-ink">{sold?.quantity ?? 0}× {t("sold")}</span>
                      {formatMoney(sold?.grossCents ?? 0, locale)}
                    </div>
                    <ProductControls id={product.id} published={product.published} priceCents={product.priceGrossBeCents} />
                  </li>
                );
              })}
            </ul>
          </Panel>
        );
      })}
    </div>
  );
}
