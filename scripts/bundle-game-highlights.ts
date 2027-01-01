/**
 * Write one JSON file per game and shop language under public/game-highlights/.
 * The Worker reads a single file through the ASSETS binding, so cart, checkout
 * and every other route never parse the full highlights catalogue.
 *
 * Source: src/content/game-highlights.ts
 * Output: public/game-highlights/<locale>/<slug>.json
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { GAME_HIGHLIGHTS } from "../src/content/game-highlights";
import { LOCALES } from "../src/lib/locales";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/game-highlights");

rmSync(outDir, { recursive: true, force: true });

let files = 0;
for (const [slug, byLocale] of Object.entries(GAME_HIGHLIGHTS)) {
  for (const locale of LOCALES) {
    const entry = byLocale[locale] ?? byLocale.en;
    if (!entry) {
      throw new Error(`game highlights: missing ${slug}/${locale}`);
    }
    const dir = join(outDir, locale);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, `${slug}.json`), `${JSON.stringify(entry)}\n`);
    files += 1;
  }
}

console.log(`Bundled ${files} game highlight file${files === 1 ? "" : "s"}`);
