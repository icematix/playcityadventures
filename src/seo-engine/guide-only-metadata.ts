import type { Metadata } from "next";
import { siteUrl } from "@/lib/company";

/** Same rules as the shop's own layout: nothing is indexable until SITE_INDEXABLE says so. */
export function guideOnlyMetadata(): Metadata {
  return {
    metadataBase: new URL(siteUrl()),
    applicationName: "City Adventures",
    title: "City Adventures",
    robots: process.env.SITE_INDEXABLE === "true" ? undefined : { index: false, follow: false },
    formatDetection: { telephone: false },
  };
}
