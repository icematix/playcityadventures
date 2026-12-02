import { setRequestLocale } from "next-intl/server";
import { CollectionDetail } from "../page";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return CollectionDetail({ params });
}
