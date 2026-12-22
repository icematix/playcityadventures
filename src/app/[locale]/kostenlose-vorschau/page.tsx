import { TeaserLandingPage, teaserMetadata } from "@/components/teaser-landing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return teaserMetadata(locale, "de");
}

export default async function KostenloseVorschauPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return TeaserLandingPage({ locale, lang: "de" });
}
