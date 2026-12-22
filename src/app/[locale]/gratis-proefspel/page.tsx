import { TeaserLandingPage, teaserMetadata } from "@/components/teaser-landing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return teaserMetadata(locale, "nl");
}

export default async function GratisProefspelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return TeaserLandingPage({ locale, lang: "nl" });
}
