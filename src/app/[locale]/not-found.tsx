import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { RouteArt } from "@/components/route-art";

export default async function NotFound() {
  const t = await getTranslations("common");
  return (
    <div className="mx-auto max-w-xl px-5 py-20 text-center">
      <RouteArt seed="lost" stops={6} variant="kids" className="mx-auto aspect-[4/3] w-64 rounded-3xl border border-line shadow-[var(--shadow-lift)]" />
      <h1 className="mt-10 font-serif text-5xl font-semibold tracking-tight text-sea-night">{t("notFound")}</h1>
      <p className="mt-3 text-ink/70">{t("notFoundLead")}</p>
      <Button asChild size="lg" className="mt-8 rounded-full px-7">
        <Link href="/">{t("backHome")}</Link>
      </Button>
    </div>
  );
}
