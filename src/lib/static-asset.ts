import { readFile } from "node:fs/promises";
import path from "node:path";

type AssetFetcher = {
  fetch(input: URL, init?: { redirect?: RequestRedirect }): Promise<Response>;
};

function assetBinding(): AssetFetcher | null {
  try {
    // Loaded only when a request asks. The package throws outside a Worker.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getCloudflareContext } = require("@opennextjs/cloudflare") as typeof import("@opennextjs/cloudflare");
    const assets = getCloudflareContext().env.ASSETS;
    return assets ?? null;
  } catch {
    return null;
  }
}

async function fromAssets<T>(assets: AssetFetcher, urlPath: string): Promise<T | null> {
  const response = await assets.fetch(new URL(urlPath, "https://assets.local"), { redirect: "manual" });
  if (!response.ok) {
    await response.body?.cancel();
    return null;
  }
  return (await response.json()) as T;
}

async function fromDisk<T>(relativePath: string): Promise<T | null> {
  const roots = [path.join(process.cwd(), "public"), path.join(process.cwd(), ".open-next", "assets")];
  for (const root of roots) {
    try {
      const raw = await readFile(path.join(root, relativePath), "utf8");
      return JSON.parse(raw) as T;
    } catch {
      // Try the next location: `next build` uses public/, a local Worker preview uses the OpenNext assets copy.
    }
  }
  return null;
}

/**
 * Read one JSON file from the Worker ASSETS binding, or from disk during
 * `next dev` / `next build`. Large catalogues stay out of the Worker script.
 */
export async function readStaticJson<T>(urlPath: string): Promise<T | null> {
  const relative = urlPath.replace(/^\//, "");
  const assets = assetBinding();
  if (assets) return fromAssets<T>(assets, urlPath.startsWith("/") ? urlPath : `/${urlPath}`);
  return fromDisk<T>(relative);
}
