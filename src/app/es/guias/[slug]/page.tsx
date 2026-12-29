import { GuideRoute, guideMetadata } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return guideMetadata({ locale: "es", section: "guias", ...(await params) });
}

export default async function Page({ params }: Props) {
  return GuideRoute({ locale: "es", section: "guias", ...(await params) });
}
