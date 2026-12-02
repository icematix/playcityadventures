import { PrismaClient } from "@prisma/client";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { destinations, products } from "./catalog";
import { LOCALES, rolesForKind } from "../src/lib/locales";
import { writeSamplePdf } from "../src/lib/sample-pdf";
import { hashPassword } from "../src/lib/secrets";

const prisma = new PrismaClient();

const roleFile: Record<string, string> = {
  "kids-a4": "kids-A4-colour-and-ink-saver",
  "kids-letter": "kids-US-Letter-colour-and-ink-saver",
  "adult-a4": "adult-A4-colour-and-ink-saver",
  "adult-letter": "adult-US-Letter-colour-and-ink-saver",
  companions: "guides-and-mobile",
};

async function main() {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_RESEED !== "true") {
    throw new Error("Refusing to wipe the database in production. Set ALLOW_RESEED=true to override.");
  }
  await prisma.commission.deleteMany();
  await prisma.downloadGrant.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productFile.deleteMany();
  await prisma.productTranslation.deleteMany();
  await prisma.product.deleteMany();
  await prisma.destinationTranslation.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.partner.deleteMany();
  await prisma.sequence.deleteMany();

  await mkdir(path.resolve(process.cwd(), "storage", "samples"), { recursive: true });

  for (const destination of destinations) {
    await prisma.destination.create({
      data: {
        slug: destination.slug,
        countryCode: destination.countryCode,
        latitude: destination.latitude,
        longitude: destination.longitude,
        status: destination.status,
        isExample: true,
        translations: {
          create: LOCALES.map((locale) => ({
            locale,
            name: destination.name[locale],
            tagline: destination.tagline[locale],
            summary: destination.summary[locale],
          })),
        },
      },
    });
  }

  for (const product of products) {
    const destination = await prisma.destination.findUniqueOrThrow({
      where: { slug: product.destinationSlug },
    });
    const created = await prisma.product.create({
      data: {
        slug: product.slug,
        sku: product.sku,
        destinationId: destination.id,
        kind: product.kind,
        priceGrossBeCents: product.priceGrossBeCents,
        stops: product.stops,
        distanceKm: product.distanceKm,
        durationMin: product.durationMin,
        durationMax: product.durationMax,
        ageMin: product.ageMin,
        ageMax: product.ageMax,
        playersMin: product.playersMin,
        playersMax: product.playersMax,
        shorterFromStop: product.shorterFromStop,
        shorterToStop: product.shorterToStop,
        shorterDistanceKm: product.shorterDistanceKm,
        routeFrom: product.routeFrom,
        routeTo: product.routeTo,
        published: true,
        isExample: true,
        translations: {
          create: LOCALES.map((locale) => ({
            locale,
            name: product.name[locale],
            subtitle: product.subtitle[locale],
            summary: product.summary[locale],
            detail: product.detail[locale],
            includes: product.includes[locale],
          })),
        },
      },
    });

    for (const locale of LOCALES) {
      for (const role of rolesForKind(product.kind)) {
        const storagePath = path.posix.join(
          "samples",
          product.slug,
          locale,
          `${roleFile[role]}.pdf`,
        );
        const bytes = await writeSamplePdf({
          storagePath,
          title: `${product.name.en} (${locale})`,
          role,
          locale,
          sku: product.sku,
        });
        await prisma.productFile.create({
          data: {
            productId: created.id,
            locale,
            role,
            filename: `${product.sku}_${locale}_${roleFile[role]}_EXAMPLE.pdf`,
            storagePath,
            bytes,
          },
        });
      }
    }
  }

  await prisma.partner.create({
    data: {
      code: "STAY-EXAMPLE",
      name: "Example — Strandpaviljoen Demo",
      kind: "hotel",
      city: "Knokke-Heist",
      countryCode: "BE",
      contactName: "Demo reception",
      email: "partner@example.com",
      passwordHash: hashPassword("example-partner"),
      status: "active",
      commissionBps: 1500,
      isExample: true,
      note: "Seeded demonstration partner. No real guests, no revenue.",
    },
  });

  await prisma.sequence.create({ data: { id: "order", value: 1000 } });

  const counts = {
    destinations: await prisma.destination.count(),
    products: await prisma.product.count(),
    files: await prisma.productFile.count(),
    orders: await prisma.order.count(),
    commissions: await prisma.commission.count(),
  };
  console.log("Seeded example catalog", counts);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
