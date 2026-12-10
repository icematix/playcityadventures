import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { pickLocale } from "@/lib/catalog";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/collections", title: t("collectionsTitle"), description: t("collectionsDescription") });
}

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
