import { GuideIndexRoute, guideIndexMetadata } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return guideIndexMetadata({ locale: "es", section: "guias" });
}

export default function Page() {
  return GuideIndexRoute({ locale: "es", section: "guias" });
}
