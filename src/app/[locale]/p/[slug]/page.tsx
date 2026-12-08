import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { listProducts } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { isPlacement } from "@/lib/places";

export default async function GuestPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ place?: string }>;
}) {
  const { locale, slug } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const property = await prisma.property.findUnique({
    where: { slug },
    include: { partner: true },
  });
  if (!property || property.partner.status !== "active") notFound();
  const welcomeMap = property.welcome as Record<string, string>;
  const welcome = welcomeMap[locale] ?? welcomeMap.en ?? "";
  const place = isPlacement(query.place) ? query.place : "";
  const jar = await cookies();
  if (!jar.get("ca_sid")?.value) {
    const visit = new URLSearchParams({ slug: property.slug, locale });
    if (place) visit.set("place", place);
    redirect(`/api/visit?${visit.toString()}`);
  }
  const t = await getTranslations("partners");
  const adventures = (await listProducts(locale)).filter(
    (product) => product.destinationSlug === property.destinationSlug,
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {property.isExample ? <Badge>{t("exampleBadge")}</Badge> : null}
      <p className="mt-3 text-xs uppercase tracking-[0.16em] text-sea">{property.city}</p>
      <h1 className="mt-2 font-serif text-5xl">{property.name}</h1>
      <p className="mt-4 text-lg leading-8">{welcome}</p>
      {property.partner.guestCodeActive && property.partner.guestCode ? (
        <p className="mt-4 text-sm">
          {t("guestOn", { percent: Math.round(property.partner.guestDiscountBps / 100) })} {property.partner.guestCode}
        </p>
      ) : null}
      {adventures.length === 0 ? (
        <p className="mt-8 text-sm text-ink/70">{t("noLocalGames")}</p>
      ) : (
        <div className="mt-8 grid gap-3">
          {adventures.map((product) => (
            <div key={product.slug} className="flex flex-col gap-3 rounded-2xl border border-line bg-foam p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl">{product.name}</h2>
                <p className="text-sm text-ink/70">{product.subtitle}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-medium">{formatMoney(product.priceGrossBeCents, locale)}</span>
                <Button asChild>
                  <Link
                    href={
                      property.partner.guestCodeActive && property.partner.guestCode
                        ? `/adventures/${product.slug}?code=${property.partner.guestCode}`
                        : `/adventures/${product.slug}`
                    }
                  >
                    {t("start")}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
