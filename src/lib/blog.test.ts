import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { parseBlogMarkdown, readingTimeMinutes } from "./blog-markdown";
import { blogAlternatePath } from "./blog-nav";
import { blogIndexLanguages, blogSitemapEntries, listBlogPosts } from "./blog";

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

test("the bundler source folders exist and example files stay unpublished", () => {
  for (const locale of ["en", "nl", "fr", "de"]) {
    const names = readdirSync(join("content/blog", locale));
    assert.ok(names.includes(".gitkeep") || names.some((name) => name.endsWith(".md")));
  }
  assert.equal(listBlogPosts("en").some((post) => post.slug === "bruges-with-kids"), false);
});

test("blog index hreflang includes every shop language and English x-default", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://playcityadventures.com";
  const languages = blogIndexLanguages();
  assert.equal(languages.en, "https://playcityadventures.com/en/blog");
  assert.equal(languages["x-default"], languages.en);
  const sitemap = blogSitemapEntries("https://playcityadventures.com");
  assert.equal(sitemap.filter((entry) => entry.url.endsWith("/blog")).length, 4);
});

test("language switcher keeps non-article paths and falls back to the blog index", () => {
  assert.equal(blogAlternatePath("/destinations", "nl"), "/destinations");
  assert.equal(blogAlternatePath("/blog/missing-article", "fr"), "/blog");
});
