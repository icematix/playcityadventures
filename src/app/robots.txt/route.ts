import { siteUrl } from "@/lib/company";
import { robotsTxtResponse, siteIsIndexable } from "@/lib/robots-txt";

export const dynamic = "force-dynamic";

function robots(method: string) {
  return robotsTxtResponse(siteIsIndexable(process.env.SITE_INDEXABLE), `${siteUrl()}/sitemap.xml`, method);
}

export function GET() {
  return robots("GET");
}

export function HEAD() {
  return robots("HEAD");
}
