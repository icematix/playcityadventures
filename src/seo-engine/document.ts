/** Read-only helpers over a guide document: all its text, links, images, words. */
import type { GuideDocument } from "./schema";
import { parseInline, plainText } from "./text";

/** Every visible text of the document with the place it sits in, for checks and counting. */
export function documentTexts(doc: GuideDocument): { where: string; text: string }[] {
  const out: { where: string; text: string }[] = [
    { where: "h1", text: doc.h1 },
    { where: "intro", text: doc.intro },
  ];
  for (const [i, row] of doc.summary.entries()) out.push({ where: `summary.${i}`, text: `${row.label}: ${row.value}` });
  for (const section of doc.sections) {
    out.push({ where: section.id, text: section.heading });
    for (const [i, block] of section.blocks.entries()) {
      const where = `${section.id}.${i}`;
      if (block.type === "text") out.push({ where, text: block.text });
      if (block.type === "tip") out.push({ where, text: `${block.title}. ${block.text}` });
      if (block.type === "list") for (const item of block.items) out.push({ where, text: item });
      if (block.type === "image" && block.caption) out.push({ where, text: block.caption });
      if (block.type === "game" && block.text) out.push({ where, text: block.text });
      if (block.type === "place") {
        out.push({ where, text: block.heading }, { where, text: block.text });
        if (block.tip) out.push({ where, text: block.tip });
        for (const fact of block.facts ?? []) out.push({ where, text: `${fact.label}: ${fact.value}` });
      }
    }
  }
  if (doc.route?.text) out.push({ where: "route", text: doc.route.text });
  for (const [i, row] of doc.practical.entries()) out.push({ where: `practical.${i}`, text: `${row.label}. ${row.text}` });
  for (const [i, row] of doc.faqs.entries()) out.push({ where: `faq.${i}`, text: `${row.q} ${row.a}` });
  return out;
}

export function documentLinks(doc: GuideDocument): { where: string; to: string; label: string }[] {
  const links = doc.related.map((row, i) => ({ where: `related.${i}`, to: row.to, label: row.label }));
  for (const { where, text } of documentTexts(doc)) {
    for (const part of parseInline(text)) if (part.kind === "link") links.push({ where, to: part.to, label: part.text });
  }
  return links;
}

/** Image ids used in the page, the hero first. */
export function usedImageIds(doc: GuideDocument): string[] {
  const ids = doc.heroImageId ? [doc.heroImageId] : [];
  for (const section of doc.sections) {
    for (const block of section.blocks) if ((block.type === "image" || block.type === "place") && block.imageId) ids.push(block.imageId);
  }
  return [...new Set(ids)];
}

/** Place ids in the order they appear in the text. */
export function placesInText(doc: Pick<GuideDocument, "sections">): string[] {
  const ids: string[] = [];
  for (const section of doc.sections) for (const block of section.blocks) if (block.type === "place") ids.push(block.placeId);
  return [...new Set(ids)];
}

export function wordCount(doc: GuideDocument): number {
  return documentTexts(doc).reduce((sum, row) => sum + plainText(row.text).split(/\s+/).filter(Boolean).length, 0);
}

export function readingMinutes(doc: GuideDocument): number {
  return Math.max(1, Math.round(wordCount(doc) / 220));
}

/** Oldest check date of the sources, YYYY-MM-DD: every fact was read on that day or later. */
export function lastVerified(doc: GuideDocument): string {
  return doc.sources.map((source) => source.lastVerified).sort()[0] ?? "";
}

const EARTH_KM = 6371;
const rad = (deg: number) => (deg * Math.PI) / 180;

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.sqrt(h));
}

/* A 32-number fingerprint of the text (minhash over runs of four words). Two pages that share
   most of their sentences share most of the numbers, so thousands of pages compare cheaply. */
const HASHES = 32;

export function textSignature(doc: GuideDocument): string {
  const words = documentTexts(doc)
    .map((row) => plainText(row.text))
    .join(" ")
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu);
  if (!words || words.length < 40) return "";
  const mins = new Uint32Array(HASHES).fill(0xffffffff);
  for (let i = 0; i + 4 <= words.length; i += 1) {
    let hash = 2166136261;
    const run = `${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]}`;
    for (let c = 0; c < run.length; c += 1) hash = Math.imul(hash ^ run.charCodeAt(c), 16777619);
    for (let n = 0; n < HASHES; n += 1) {
      let mixed = Math.imul(hash ^ Math.imul(n + 1, 0x9e3779b1), 0x85ebca6b);
      mixed = (mixed ^ (mixed >>> 13)) >>> 0;
      if (mixed < mins[n]) mins[n] = mixed;
    }
  }
  return [...mins].map((n) => n.toString(36)).join(".");
}

/** Share of the text two fingerprints have in common, 0 to 1. */
export function similarity(a: string, b: string): number {
  if (!a || !b) return 0;
  const left = a.split(".");
  const right = b.split(".");
  return left.filter((value, i) => value === right[i]).length / HASHES;
}
