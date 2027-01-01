import { GuideRoute, guideMetadata } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return guideMetadata({ locale: "it", section: "guide", ...(await params) });
}

export default async function Page({ params }: Props) {
  return GuideRoute({ locale: "it", section: "guide", ...(await params) });
}
