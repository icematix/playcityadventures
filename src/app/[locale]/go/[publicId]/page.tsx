import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export default async function StablePropertyRedirect({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; publicId: string }>;
  searchParams: Promise<{ place?: string; code?: string }>;
}) {
  const { locale, publicId } = await params;
  const query = await searchParams;
  const property = await prisma.property.findUnique({
    where: { publicId },
    include: { partner: true },
  });
  if (!property) notFound();
  const search = new URLSearchParams();
  if (query.place) search.set("place", query.place);
  const code = query.code || (property.partner.guestCodeActive ? property.partner.guestCode : "");
  if (code) search.set("code", code);
  const suffix = search.toString() ? `?${search.toString()}` : "";
  redirect(`/${locale}/p/${property.slug}${suffix}`);
}
