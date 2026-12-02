import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { pickLocale } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalog");
  const collections = await prisma.collection.findMany({
    include: { translations: true, items: true },
    orderBy: { sort: "asc" },
  });
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-5xl">{t("collections")}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">{t("collectionsLead")}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {collections.map((collection) => {
          const copy = pickLocale(collection.translations, locale);
          return (
            <Link key={collection.slug} href={`/collections/${collection.slug}`} className="rounded-2xl border border-line bg-foam p-5">
              <h2 className="font-serif text-2xl">{copy.name}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/75">{copy.summary}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-sea">{collection.items.length}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export async function CollectionDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const collection = await prisma.collection.findUnique({
    where: { slug },
    include: {
      translations: true,
      items: { include: { product: { include: { translations: true } } } },
    },
  });
  if (!collection) notFound();
  const copy = pickLocale(collection.translations, locale);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-5xl">{copy.name}</h1>
      <p className="mt-3 max-w-2xl text-ink/75">{copy.summary}</p>
      <div className="mt-8 grid gap-3">
        {collection.items.map((item) => {
          const product = pickLocale(item.product.translations, locale);
          return (
            <Link key={item.id} href={`/adventures/${item.product.slug}`} className="flex items-center justify-between rounded-2xl border border-line px-4 py-4">
              <span className="font-serif text-2xl">{product.name}</span>
              <span>{formatMoney(item.product.priceGrossBeCents, locale)}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
