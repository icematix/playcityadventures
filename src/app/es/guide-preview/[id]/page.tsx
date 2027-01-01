import { notFound } from "next/navigation";
import { isAdmin } from "@/lib/session";
import { seoEngineEnabled } from "@/seo-engine/flag";
import { GuidePreview } from "@/seo-engine/pages";

export const dynamic = "force-dynamic";
export const metadata = { title: "Preview", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  if (!seoEngineEnabled() || !(await isAdmin())) notFound();
  return GuidePreview({ locale: "es", ...(await params) });
}
