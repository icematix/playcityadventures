import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { timingSafeEqual, createHash } from "node:crypto";

export const runtime = "nodejs";

const localeText = z.object({
  nl: z.string().min(1).max(500),
  en: z.string().min(1).max(500),
  fr: z.string().min(1).max(500),
  de: z.string().min(1).max(500),
});

const manifest = z.object({
  stableKey: z.string().min(3).max(80),
  version: z.number().int().min(1),
  destinationSlug: z.string().min(2).max(80),
  kind: z.enum(["kids", "adult", "bundle"]),
  sku: z.string().min(3).max(40),
  priceGrossBeCents: z.number().int().min(100).max(100000),
  titles: localeText,
  summaries: localeText,
});

function same(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  const expected = process.env.INGEST_API_KEY;
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!expected || expected.length < 16 || !token || !same(token, expected)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const parsed = manifest.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });
  const destination = await prisma.destination.findUnique({
    where: { slug: parsed.data.destinationSlug },
  });
  if (!destination) return NextResponse.json({ error: "unknown_destination" }, { status: 400 });
  const existing = await prisma.product.findUnique({ where: { stableKey: parsed.data.stableKey } });
  if (existing && existing.version === parsed.data.version) {
    return NextResponse.json({ status: "unchanged", slug: existing.slug, published: existing.published });
  }
  const slug = existing?.slug ?? parsed.data.stableKey;
  const product = await prisma.product.upsert({
    where: { stableKey: parsed.data.stableKey },
    create: {
      slug,
      sku: parsed.data.sku,
      stableKey: parsed.data.stableKey,
      version: parsed.data.version,
      destinationId: destination.id,
      kind: parsed.data.kind,
      priceGrossBeCents: parsed.data.priceGrossBeCents,
      stops: 0,
      distanceKm: 0,
      durationMin: 0,
      durationMax: 0,
      ageMin: parsed.data.kind === "adult" ? 16 : 6,
      ageMax: parsed.data.kind === "kids" ? 12 : null,
      playersMin: 1,
      playersMax: 6,
      routeFrom: "",
      routeTo: "",
      verification: "remote",
      published: false,
      isExample: true,
      translations: {
        create: (["nl", "en", "fr", "de"] as const).map((locale) => ({
          locale,
          name: parsed.data.titles[locale],
          subtitle: parsed.data.kind,
          summary: parsed.data.summaries[locale],
          detail: parsed.data.summaries[locale],
          includes: [],
        })),
      },
    },
    update: {
      version: parsed.data.version,
      priceGrossBeCents: parsed.data.priceGrossBeCents,
      published: false,
    },
  });
  return NextResponse.json({
    status: existing ? "updated_draft" : "created_draft",
    slug: product.slug,
    published: false,
    note: "Imports stay unpublished until an owner approves them. No files were attached.",
  });
}
