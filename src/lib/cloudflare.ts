import type { D1Database, R2Bucket } from "@cloudflare/workers-types";

export type ShopBindings = {
  DB?: D1Database;
  FILES?: R2Bucket;
};

/**
 * Bindings exist only inside a Cloudflare Worker. `next dev`, `next build`,
 * and the unit tests keep using SQLite and the local storage directory.
 */
export function shopBindings(): ShopBindings | null {
  try {
    // Loaded only when a request asks. The package throws outside a Worker.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getCloudflareContext } = require("@opennextjs/cloudflare") as typeof import("@opennextjs/cloudflare");
    const env = getCloudflareContext().env as ShopBindings;
    if (env?.DB || env?.FILES) return env;
    return null;
  } catch {
    return null;
  }
}
