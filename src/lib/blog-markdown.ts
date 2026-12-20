import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import { LOCALES, type Locale } from "./locales";

export const BLOG_LOCALES = LOCALES;
export type BlogLocale = Locale;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}(?:[Tt ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

const faqSchema = z.object({
  question: z.string().trim().min(1),
  answer: z.string().trim().min(1),
});

export const blogFrontmatterSchema = z.object({
  slug: z.string().regex(SLUG),
  translationKey: z.string().regex(SLUG),
  locale: z.enum(BLOG_LOCALES),
  title: z.string().trim().min(1),
  metaTitle: z.string().trim().min(1),
  metaDescription: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  publishedAt: z.string().regex(ISO_DATE),
  updatedAt: z.string().regex(ISO_DATE).optional(),
  author: z.string().trim().min(1).optional(),
  citySlug: z.string().regex(SLUG).optional(),
  countrySlug: z.string().regex(SLUG).optional(),
  adventureSlugs: z.array(z.string().regex(SLUG)).optional(),
  coverImage: z.string().trim().min(1).optional(),
  readingTimeMinutes: z.number().int().positive().optional(),
  faqs: z.array(faqSchema).optional(),
  draft: z.boolean().optional(),
});

export type BlogFaq = z.infer<typeof faqSchema>;
export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

export type BlogPost = {
  slug: string;
  translationKey: string;
  locale: BlogLocale;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  citySlug?: string;
  countrySlug?: string;
  adventureSlugs?: string[];
  coverImage?: string;
  readingTimeMinutes: number;
  faqs?: BlogFaq[];
  html: string;
};

export type BlogIndexEntry = Omit<BlogPost, "html" | "faqs" | "metaTitle" | "metaDescription"> & {
  metaTitle: string;
  metaDescription: string;
};

marked.setOptions({ gfm: true, breaks: false });

export function readingTimeMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_~-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function sanitizeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

export function renderBlogMarkdown(markdown: string): string {
  return sanitizeHtml(marked.parse(markdown, { async: false }) as string);
}

function asIsoDate(value: unknown): unknown {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  return value;
}

export function parseBlogMarkdown(source: string, filePath: string): BlogPost | null {
  const parsed = matter(source);
  const raw = { ...parsed.data, publishedAt: asIsoDate(parsed.data.publishedAt), updatedAt: asIsoDate(parsed.data.updatedAt) };
  const result = blogFrontmatterSchema.safeParse(raw);
  if (!result.success) {
    const detail = result.error.issues.map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`).join("; ");
    throw new Error(`${filePath}: ${detail}`);
  }
  const data = result.data;
  if (data.draft) return null;
  const body = parsed.content.trim();
  if (!body) throw new Error(`${filePath}: article body is empty`);
  return {
    slug: data.slug,
    translationKey: data.translationKey,
    locale: data.locale,
    title: data.title,
    metaTitle: data.metaTitle,
    metaDescription: data.metaDescription,
    excerpt: data.excerpt,
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt ?? data.publishedAt,
    author: data.author ?? "City Adventures",
    citySlug: data.citySlug,
    countrySlug: data.countrySlug,
    adventureSlugs: data.adventureSlugs,
    coverImage: data.coverImage,
    readingTimeMinutes: data.readingTimeMinutes ?? readingTimeMinutes(body),
    faqs: data.faqs,
    html: renderBlogMarkdown(body),
  };
}

export function toBlogIndexEntry(post: BlogPost): BlogIndexEntry {
  return {
    slug: post.slug,
    translationKey: post.translationKey,
    locale: post.locale,
    title: post.title,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
    citySlug: post.citySlug,
    countrySlug: post.countrySlug,
    adventureSlugs: post.adventureSlugs,
    coverImage: post.coverImage,
    readingTimeMinutes: post.readingTimeMinutes,
  };
}
