import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export default async function StablePropertyRedirect({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; publicId: string }>;
  searchParams: Promise<{ place?: string }>;
}) {
  const { locale, publicId } = await params;
  const query = await searchParams;
  const property = await prisma.property.findUnique({ where: { publicId } });
  if (!property) notFound();
  const place = query.place ? `?place=${encodeURIComponent(query.place)}` : "";
  redirect(`/${locale}/p/${property.slug}${place}`);
}
