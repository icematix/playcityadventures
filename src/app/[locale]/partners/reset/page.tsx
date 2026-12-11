import { getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerResetForm } from "@/components/partner-forms";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/partners/reset", title: t("partnerResetTitle"), description: t("partnerResetDescription"), noindex: true });
}

export default async function PartnerResetPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ t?: string }>;
}) {
  const { locale } = await params;
  const { t: token } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("partners");
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="font-serif text-4xl">{t("resetTitle")}</h1>
      {token ? (
        <>
          <p className="mt-3 text-sm leading-6 text-ink/70">{t("resetLead")}</p>
          <div className="mt-6">
            <PartnerResetForm token={token} />
          </div>
        </>
      ) : (
        <p className="mt-4 text-sm leading-6 text-stamp">{t("resetMissing")}</p>
      )}
      <p className="mt-8 text-sm">
        <Link href="/partners/dashboard" className="font-medium underline underline-offset-4">
          {t("forgotBack")}
        </Link>
      </p>
    </div>
  );
}
