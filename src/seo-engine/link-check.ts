/** Tries the external links and sources of a guide. Only public https hosts, and only on the admin's request. */
import { documentLinks } from "./document";
import type { GuideDocument } from "./schema";

const MAX_LINKS = 40;

/** Refuses addresses that could point inside a network: bare names, IP addresses and local endings. */
export function publicHost(address: string): boolean {
  try {
    const url = new URL(address);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password || (url.port && url.port !== "443")) return false;
    if (!host.includes(".") || /^[\d.]+$/.test(host) || host.includes(":") || host.startsWith("[")) return false;
    return !/\.(?:local|localhost|internal|intranet|lan|home|test|example|invalid|arpa)$/.test(host);
  } catch {
    return false;
  }
}

async function responds(address: string): Promise<number> {
  let current = address;
  for (let hop = 0; hop < 4; hop += 1) {
    if (!publicHost(current)) return 0;
    const response = await fetch(current, { redirect: "manual", headers: { "User-Agent": "CityAdventures-LinkCheck/1.0", Accept: "text/html,*/*" }, signal: AbortSignal.timeout(8000) });
    await response.body?.cancel();
    const next = response.status >= 300 && response.status < 400 ? response.headers.get("location") : null;
    if (!next) return response.status;
    current = new URL(next, current).toString();
  }
  return 0;
}

export async function checkLinks(doc: GuideDocument): Promise<{ checked: number; broken: { url: string; status: number }[] }> {
  const urls = [...new Set([...documentLinks(doc).map((link) => link.to), ...doc.sources.map((source) => source.url)])].filter((to) => to.startsWith("https://")).slice(0, MAX_LINKS);
  const broken: { url: string; status: number }[] = [];
  // Five at a time, to stay polite to the sites and within the connection limit of the server.
  for (let i = 0; i < urls.length; i += 5) {
    const statuses = await Promise.all(urls.slice(i, i + 5).map((url) => responds(url).catch(() => 0)));
    statuses.forEach((status, n) => {
      // 401, 403 and 429 mean the site refuses robots, not that the page is gone.
      if (status < 200 || (status >= 400 && ![401, 403, 429].includes(status))) broken.push({ url: urls[i + n], status });
    });
  }
  return { checked: urls.length, broken };
}
