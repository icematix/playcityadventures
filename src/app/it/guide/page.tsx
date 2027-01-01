import { GuideIndexRoute, guideIndexMetadata } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return guideIndexMetadata({ locale: "it", section: "guide" });
}

export default function Page() {
  return GuideIndexRoute({ locale: "it", section: "guide" });
}
