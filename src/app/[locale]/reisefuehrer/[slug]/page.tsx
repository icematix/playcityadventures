import { GuideRoute, guideMetadata } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  return guideMetadata({ ...(await params), section: "reisefuehrer" });
}

export default async function Page({ params }: Props) {
  return GuideRoute({ ...(await params), section: "reisefuehrer" });
}
