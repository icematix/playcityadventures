import { GuideIndexRoute, guideIndexMetadata } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return guideIndexMetadata({ ...(await params), section: "reisefuehrer" });
}

export default async function Page({ params }: Props) {
  return GuideIndexRoute({ ...(await params), section: "reisefuehrer" });
}
