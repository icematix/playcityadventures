import { TeaserLandingPage, teaserMetadata } from "@/components/teaser-landing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return teaserMetadata(locale, "en");
}

export default async function FreeTeaserPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return TeaserLandingPage({ locale, lang: "en" });
}
