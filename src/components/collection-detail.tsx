import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { pickLocale } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { formatMoney } from "@/lib/money";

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
