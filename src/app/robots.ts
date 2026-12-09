import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/company";

export const dynamic = "force-dynamic";

// Blocked until SITE_INDEXABLE=true is set on the Worker, the same switch
// that removes the noindex tag in the root layout.
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_INDEXABLE !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/admin", "/*/cart", "/*/checkout", "/*/orders", "/*/partners/dashboard", "/*/go/"],
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
