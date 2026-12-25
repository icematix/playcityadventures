import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { parseBlogMarkdown, readingTimeMinutes } from "./blog-markdown";
import { blogAlternatePath } from "./blog-nav";
import { blogIndexLanguages, blogSitemapEntries, getBlogIndexEntry, getBlogPost, listBlogPosts } from "./blog";

const sample = `---
slug: bruges-with-kids
translationKey: bruges-with-kids
locale: en
title: A self-guided city game in Bruges with kids
metaTitle: Bruges with kids – self-guided city game
metaDescription: Walk Bruges with children on a printable treasure hunt.
excerpt: Outdoor clues from the Markt to the canals.
publishedAt: 2026-12-20
citySlug: bruges
countrySlug: belgium
adventureSlugs:
  - bruges-kids
  - bruges-adult
faqs:
  - question: Is the game suitable for young children?
    answer: The kids game is for ages 6 to 12, with an adult.
---

Walk from the Markt and follow the clues. The kids game stays in public space.
`;

test("frontmatter parses into a typed article and renders markdown", () => {
  const post = parseBlogMarkdown(sample, "content/blog/en/bruges-with-kids.md");
  assert.ok(post);
  assert.equal(post.slug, "bruges-with-kids");
  assert.equal(post.translationKey, "bruges-with-kids");
  assert.equal(post.locale, "en");
  assert.equal(post.author, "City Adventures");
  assert.equal(post.updatedAt, "2026-12-20");
  assert.deepEqual(post.adventureSlugs, ["bruges-kids", "bruges-adult"]);
  assert.equal(post.faqs?.[0]?.question, "Is the game suitable for young children?");
  assert.match(post.html, /<p>/);
  assert.equal(post.readingTimeMinutes, 1);
});

test("draft articles stay unpublished", () => {
  const draft = sample.replace("locale: en", "locale: en\ndraft: true");
  assert.equal(parseBlogMarkdown(draft, "draft.md"), null);
});

test("invalid frontmatter is rejected", () => {
  assert.throws(() => parseBlogMarkdown("---\nslug: Nope\n---\nBody", "bad.md"), /slug/);
});

test("reading time is at least one minute", () => {
  assert.equal(readingTimeMinutes("Short."), 1);
  assert.ok(readingTimeMinutes(Array.from({ length: 450 }, () => "word").join(" ")) >= 3);
});

test("city articles are published in every shop language", async () => {
  const slugs = [
    "amsterdam-with-kids",
    "barcelona-with-kids",
    "berlin-with-kids",
    "bruges-with-kids",
    "edinburgh-with-kids",
    "florence-with-kids",
    "london-with-kids",
    "new-york-with-kids",
    "paris-with-kids",
    "porto-with-kids",
    "prague-with-kids",
    "rome-with-kids",
    "venice-with-kids",
  ];
  for (const locale of ["en", "nl", "fr", "de"] as const) {
    const names = readdirSync(join("content/blog", locale));
    assert.ok(names.includes(".gitkeep") || names.some((name) => name.endsWith(".md")));
    const posts = listBlogPosts(locale);
    assert.deepEqual(
      posts.map((post) => post.slug).sort(),
      [...slugs].sort(),
      locale,
    );
    for (const entry of posts) {
      const post = await getBlogPost(locale, entry.slug);
      assert.ok(post, `${locale}/${entry.slug} body`);
      assert.equal(post.html.includes("<h1"), false, `${locale}/${post.slug} html h1`);
      assert.equal(/Frequently Asked Questions|Veelgestelde vragen|Foire aux questions|Häufige Fragen/.test(post.html), false, `${locale}/${post.slug} faq in body`);
      assert.equal(post.faqs?.length, 5, `${locale}/${post.slug} faqs`);
      assert.ok(post.citySlug, `${locale}/${post.slug} citySlug`);
      assert.ok(post.countrySlug, `${locale}/${post.slug} countrySlug`);
      assert.ok(post.adventureSlugs?.length, `${locale}/${post.slug} adventureSlugs`);
      assert.ok(post.coverImage, `${locale}/${post.slug} coverImage`);
    }
  }
});

test("blog index hreflang includes every shop language and English x-default", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://playcityadventures.com";
  const languages = blogIndexLanguages();
  assert.equal(languages.en, "https://playcityadventures.com/en/blog");
  assert.equal(languages["x-default"], languages.en);
  const sitemap = blogSitemapEntries("https://playcityadventures.com");
  assert.equal(sitemap.filter((entry) => entry.url.endsWith("/blog")).length, 4);
  assert.equal(sitemap.filter((entry) => entry.url.includes("/blog/")).length, 52);
  assert.equal(sitemap.length, 56);
  for (const locale of ["en", "nl", "fr", "de"] as const) {
    for (const slug of ["prague-with-kids", "florence-with-kids", "berlin-with-kids", "porto-with-kids"]) {
      assert.ok(
        sitemap.some((entry) => entry.url === `https://playcityadventures.com/${locale}/blog/${slug}`),
        `${locale}/${slug}`,
      );
    }
  }
});

test("language switcher keeps non-article paths and falls back to the blog index", () => {
  assert.equal(blogAlternatePath("/destinations", "nl"), "/destinations");
  assert.equal(blogAlternatePath("/gratis-proefspel", "en"), "/free-teaser");
  assert.equal(blogAlternatePath("/free-teaser", "de"), "/kostenlose-vorschau");
  assert.equal(blogAlternatePath("/kostenlose-vorschau", "fr"), "/destinations/belgium/bruges");
  assert.equal(blogAlternatePath("/blog/missing-article", "fr"), "/blog");
  assert.equal(blogAlternatePath("/blog/bruges-with-kids", "nl"), "/blog/bruges-with-kids");
  assert.equal(getBlogIndexEntry("en", "bruges-with-kids")?.citySlug, "bruges");
});

test("full article bodies load from the per-slug JSON files", async () => {
  const post = await getBlogPost("en", "bruges-with-kids");
  assert.equal(post?.citySlug, "bruges");
  assert.ok(post?.html.includes("<p>"));
  assert.equal(await getBlogPost("en", "missing-article"), undefined);
});
