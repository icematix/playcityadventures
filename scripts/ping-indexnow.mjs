#!/usr/bin/env node
/**
 * Submit sitemap URLs to IndexNow after a deploy.
 * Usage: npm run seo:indexnow
 * Optional: SITEMAP_URL=https://playcityadventures.com/sitemap.xml
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const keySource = readFileSync(join(root, "src/lib/indexnow.ts"), "utf8");
const keyMatch = keySource.match(/INDEXNOW_KEY = "([a-f0-9]{32})"/);
if (!keyMatch) {
  console.error("Could not read INDEXNOW_KEY from src/lib/indexnow.ts");
  process.exit(1);
}

const key = keyMatch[1];
const host = "playcityadventures.com";
const sitemapUrl = process.env.SITEMAP_URL?.trim() || `https://${host}/sitemap.xml`;
const keyLocation = `https://${host}/${key}.txt`;

const sitemapResponse = await fetch(sitemapUrl);
if (!sitemapResponse.ok) {
  console.error(`Could not read sitemap ${sitemapUrl}: HTTP ${sitemapResponse.status}`);
  process.exit(1);
}

const xml = await sitemapResponse.text();
const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) {
  console.error(`No <loc> URLs found in ${sitemapUrl}`);
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

const body = await response.text();
console.log(`IndexNow ${response.status} for ${urlList.length} URLs`);
if (body) console.log(body);
if (!response.ok) process.exit(1);
