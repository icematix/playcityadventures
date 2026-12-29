/**
 * The small text format of the guides: paragraphs split by an empty line, **bold**, *italic*,
 * [link](https://… | /path | guide:key) and {{price:product-slug}}. It is parsed into parts, never
 * into HTML, so nothing from an import can end up as markup.
 */

export type Inline =
  | { kind: "text"; text: string }
  | { kind: "bold"; text: string }
  | { kind: "italic"; text: string }
  | { kind: "price"; slug: string }
  | { kind: "link"; text: string; to: string };

const TOKEN = /\[([^\][]{1,200})\]\(([^()\s]{1,500})\)|\{\{price:([a-z0-9-]+)\}\}|\*\*([^*]+)\*\*|\*([^*\n]+)\*/g;

export function linkAllowed(to: string): boolean {
  if (/^guide:[a-z0-9:-]+$/.test(to)) return true;
  if (/^\/[a-z0-9/-]*(?:#[a-z0-9-]+)?$/.test(to)) return !to.startsWith("//");
  if (/^#[a-z0-9-]+$/.test(to)) return true;
  return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:[/?#][^\s"'<>]*)?$/i.test(to);
}

export function parseInline(value: string): Inline[] {
  const parts: Inline[] = [];
  let at = 0;
  for (const match of value.matchAll(TOKEN)) {
    if (match.index > at) parts.push({ kind: "text", text: value.slice(at, match.index) });
    if (match[1] !== undefined) {
      parts.push(linkAllowed(match[2]) ? { kind: "link", text: match[1], to: match[2] } : { kind: "text", text: match[1] });
    } else if (match[3] !== undefined) parts.push({ kind: "price", slug: match[3] });
    else if (match[4] !== undefined) parts.push({ kind: "bold", text: match[4] });
    else parts.push({ kind: "italic", text: match[5] });
    at = match.index + match[0].length;
  }
  if (at < value.length) parts.push({ kind: "text", text: value.slice(at) });
  return parts;
}

export function paragraphs(value: string): string[] {
  return value
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function plainText(value: string): string {
  return parseInline(value)
    .map((part) => (part.kind === "price" ? "" : part.text))
    .join("");
}
