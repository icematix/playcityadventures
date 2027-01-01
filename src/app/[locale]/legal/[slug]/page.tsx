import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LEGAL_UPDATED, legalDocument } from "@/content/legal";
import { localeTag } from "@/lib/locales";
import { company } from "@/lib/company";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const doc = legalDocument(slug, locale);
  if (!doc) return {};
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: `/legal/${slug}`, title: doc.title, description: t("legalDescription", { title: doc.title }) });
}

const UPDATED_LABEL: Record<string, string> = {
  nl: "Laatst bijgewerkt:",
  en: "Last updated:",
  fr: "Dernière mise à jour :",
  de: "Zuletzt aktualisiert:",
  es: "Última actualización:",
  it: "Ultimo aggiornamento:",
};

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const doc = legalDocument(slug, locale);
  if (!doc) notFound();
  const seller = company();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-5xl tracking-tight">{doc.title}</h1>
      <p className="mt-4 text-sm text-ink/65">
        {seller.legalName} · {seller.address}
        {seller.email ? ` · ${seller.email}` : ""}
      </p>
      <p className="mt-1 text-sm text-ink/65">
        {UPDATED_LABEL[locale] ?? UPDATED_LABEL.en}{" "}
        <time dateTime={LEGAL_UPDATED}>
          {new Intl.DateTimeFormat(localeTag(locale), { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${LEGAL_UPDATED}T00:00:00Z`))}
        </time>
      </p>
      <div className="mt-8 space-y-4 text-sm leading-7 text-ink/80">
        {doc.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
