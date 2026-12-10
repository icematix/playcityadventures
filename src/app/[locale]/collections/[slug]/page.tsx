import { setRequestLocale } from "next-intl/server";
import { CollectionDetail } from "@/components/collection-detail";
import { pageMetadata } from "@/lib/seo";
import { pickLocale } from "@/lib/catalog";
import { prisma } from "@/lib/db";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const collection = await prisma.collection.findUnique({ where: { slug }, include: { translations: true } });
  if (!collection) return {};
  const copy = pickLocale(collection.translations, locale);
  return pageMetadata({ locale, path: `/collections/${slug}`, title: copy.name, description: copy.summary.slice(0, 160) });
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return CollectionDetail({ params });
}
