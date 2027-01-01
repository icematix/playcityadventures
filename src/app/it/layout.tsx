import { GuideOnlyLayout } from "@/seo-engine/components/guide-only-layout";
import { guideOnlyMetadata } from "@/seo-engine/guide-only-metadata";

export const dynamic = "force-dynamic";
export const viewport = { themeColor: "#10241D" };
export const metadata = guideOnlyMetadata();

export default function Layout({ children }: { children: React.ReactNode }) {
  return <GuideOnlyLayout locale="it">{children}</GuideOnlyLayout>;
}
