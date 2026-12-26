/**
 * Bundle Markdown blog articles into JSON.
 * Cloudflare Workers have no filesystem at runtime, so pages never read content/blog/.
 * Full article bodies go to public/blog-posts/ and are loaded one file at a time
 * through the ASSETS binding. The Worker only imports the slim index and nav maps.
 *
 * Source: content/blog/<locale>/<slug>.md
 * Output: src/content/blog/index.generated.json, nav.generated.json,
 *         src/content/blog/posts.generated.json (tests / local inspection),
 *         public/blog-posts/<locale>/<slug>.json
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_LOCALES, parseBlogMarkdown, toBlogIndexEntry, type BlogPost } from "../src/lib/blog-markdown";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "content/blog");
const outDir = join(root, "src/content/blog");
const publicDir = join(root, "public/blog-posts");

function listMarkdown(locale: string): string[] {
  const dir = join(sourceDir, locale);
  try {
    return readdirSync(dir)
      .filter((name) => name.endsWith(".md") && !name.startsWith("_") && name.toLowerCase() !== "readme.md")
      .sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

const posts: BlogPost[] = [];
const seen = new Set<string>();

for (const locale of BLOG_LOCALES) {
  for (const name of listMarkdown(locale)) {
    const filePath = `content/blog/${locale}/${name}`;
    const post = parseBlogMarkdown(readFileSync(join(sourceDir, locale, name), "utf8"), filePath);
    if (!post) continue;
    if (post.locale !== locale) {
      throw new Error(`${filePath}: locale "${post.locale}" does not match folder "${locale}"`);
    }
    const expected = `${post.slug}.md`;
    if (name !== expected) {
      throw new Error(`${filePath}: file name must be ${expected}`);
    }
    const key = `${post.locale}:${post.slug}`;
    if (seen.has(key)) throw new Error(`${filePath}: duplicate slug ${key}`);
    seen.add(key);
    posts.push(post);
  }
}

posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.locale.localeCompare(b.locale) || a.slug.localeCompare(b.slug));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "posts.generated.json"), `${JSON.stringify(posts, null, 2)}\n`);
writeFileSync(join(outDir, "index.generated.json"), `${JSON.stringify(posts.map(toBlogIndexEntry), null, 2)}\n`);
writeFileSync(
  join(outDir, "nav.generated.json"),
  `${JSON.stringify(posts.map((post) => ({ slug: post.slug, locale: post.locale, translationKey: post.translationKey })))}\n`,
);

rmSync(publicDir, { recursive: true, force: true });
for (const post of posts) {
  const dir = join(publicDir, post.locale);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${post.slug}.json`), `${JSON.stringify(post)}\n`);
}

console.log(`Bundled ${posts.length} blog article${posts.length === 1 ? "" : "s"}`);
