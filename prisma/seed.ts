import { PrismaClient } from "@prisma/client";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { destinations, products, SHELF_CENTS } from "./games";
import { suggestGuestCode } from "../src/lib/guest-code";
import { LOCALES, rolesForKind } from "../src/lib/locales";
import { writeSamplePdf } from "../src/lib/sample-pdf";
import { hashPassword } from "../src/lib/secrets";

const prisma = new PrismaClient();

const sourceNote: Record<string, string> = {
  nl: "Brontekst Engels.",
  fr: "Texte source en anglais.",
  de: "Quelltext auf Englisch.",
};

function textFor(texts: { en: string; nl?: string; fr?: string; de?: string }, locale: string): string {
  const direct = texts[locale as "en" | "nl" | "fr" | "de"];
  if (direct) return direct;
  const note = sourceNote[locale];
  return note ? `${texts.en} (${note})` : texts.en;
}

const includesByLocale: Record<string, string[]> = {
  en: [
    "Printable PDF, A4 and US Letter, where the Etsy listing says so.",
    "A phone edition, where the listing says so.",
    "The file in this shop is a one-page sample. The real PDF is not uploaded yet.",
  ],
  nl: [
    "Printbare pdf, A4 en US Letter, waar de Etsy-listing dat zegt.",
    "Een telefooneditie, waar de listing dat zegt.",
    "Het bestand in deze winkel is een voorbeeld van één pagina. De echte pdf is nog niet geüpload.",
  ],
  fr: [
    "PDF imprimable, A4 et US Letter, là où l’annonce Etsy le dit.",
    "Une édition téléphone, là où l’annonce le dit.",
    "Le fichier de cette boutique est un exemple d’une page. Le vrai PDF n’est pas encore téléversé.",
  ],
  de: [
    "Druckbares PDF, A4 und US Letter, wo das Etsy-Angebot das sagt.",
    "Eine Handy-Ausgabe, wo das Angebot das sagt.",
    "Die Datei in diesem Shop ist ein einseitiges Muster. Das echte PDF ist noch nicht hochgeladen.",
  ],
};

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
  await prisma.settlementItem.deleteMany();
  await prisma.settlement.deleteMany();
  await prisma.commission.deleteMany();
  await prisma.refund.deleteMany();
  await prisma.downloadGrant.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.referralSession.deleteMany();
  await prisma.property.deleteMany();
  await prisma.collectionItem.deleteMany();
  await prisma.collectionTranslation.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.etsyListing.deleteMany();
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
        status: "ready",
        sortOrder: destination.sortOrder,
        isExample: false,
        translations: {
          create: LOCALES.map((locale) => ({
            locale,
            name: textFor(destination.name, locale),
            tagline: textFor(destination.name, locale),
            summary: textFor(destination.summary, locale),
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
        priceGrossBeCents: SHELF_CENTS[product.kind],
        stops: product.stops,
        distanceKm: product.distanceKm,
        durationMin: 0,
        durationMax: 0,
        ageMin: product.ageMin,
        ageMax: product.ageMax,
        playersMin: product.playersMin,
        playersMax: product.playersMax,
        routeFrom: product.routeFrom,
        routeTo: product.routeTo,
        stableKey: product.slug,
        version: 1,
        difficulty: "",
        setting: "outdoor",
        verification: "",
        published: true,
        isExample: false,
        filesAreSample: true,
        translations: {
          create: LOCALES.map((locale) => ({
            locale,
            name: product.name,
            subtitle: locale === "en" ? product.ages : `${product.ages} (${sourceNote[locale] ?? "English source"})`,
            summary: textFor(product.summary, locale),
            detail: locale === "en" ? product.facts : `${product.facts} (${sourceNote[locale] ?? "English source"})`,
            includes: includesByLocale[locale] ?? includesByLocale.en,
          })),
        },
        etsyListings: {
          create: product.listings.map((item) => ({
            locale: item.locale,
            etsyListingId: item.etsyListingId,
            idStatus: item.idStatus,
            note: item.note,
          })),
        },
      },
    });

    for (const locale of product.fileLocales) {
      for (const role of rolesForKind(product.kind)) {
        const storagePath = path.posix.join(
          "samples",
          product.slug,
          locale,
          `${roleFile[role]}.pdf`,
        );
        const bytes = await writeSamplePdf({
          storagePath,
          title: `${product.name} (${locale})`,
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
      passwordHash: await hashPassword("example-partner"),
      status: "active",
      commissionBps: 0,
      commissionEnabled: false,
      guestCode: suggestGuestCode("Knokke-Heist", "Strandpaviljoen Demo", 15),
      guestDiscountBps: 1500,
      guestCodeActive: true,
      isExample: true,
      note: "Seeded demonstration partner. No real guests, no revenue. Commission is off until an admin sets a rate.",
      properties: {
        create: {
          publicId: "prp_example_paris",
          slug: "maison-demo",
          name: "Example — Maison Démo",
          city: "Paris",
          countryCode: "FR",
          destinationSlug: "paris",
          isExample: true,
          welcome: {
            nl: "Welkom. Je gastheer heeft een paar Parijse avonturen klaargezet. Dit is een voorbeeldverblijf, geen echt hotel.",
            en: "Welcome. Your host has set aside a few Paris adventures. This is an example property, not a real hotel.",
            fr: "Bienvenue. Votre hôte a préparé quelques aventures à Paris. Ceci est un hébergement d’exemple, pas un vrai hôtel.",
            de: "Willkommen. Euer Gastgeber hat ein paar Paris-Abenteuer bereitgelegt. Dies ist eine Beispielunterkunft, kein echtes Hotel.",
          },
        },
      },
    },
  });

  const collections = [
    {
      slug: "little-explorers",
      sort: 1,
      kinds: ["kids"],
      name: {
        nl: "Kleine ontdekkers",
        en: "Little Explorers",
        fr: "Petits explorateurs",
        de: "Kleine Entdecker",
      },
      summary: {
        nl: "De kinderspellen uit de catalogus. De leeftijd staat op elk product.",
        en: "The children’s games in the catalog. The age range is on each product.",
        fr: "Les jeux pour enfants du catalogue. L’âge est indiqué sur chaque produit.",
        de: "Die Kinderspiele im Katalog. Die Altersangabe steht auf jedem Produkt.",
      },
    },
    {
      slug: "mystery-detective",
      sort: 2,
      kinds: ["adult"],
      name: {
        nl: "Mysterie en detective",
        en: "Mystery & Detective",
        fr: "Mystère et enquête",
        de: "Mystery und Detektiv",
      },
      summary: {
        nl: "De spellen voor volwassenen en tieners uit de catalogus. De leeftijd staat op elk product.",
        en: "The games for adults and teens in the catalog. The age range is on each product.",
        fr: "Les jeux pour adultes et ados du catalogue. L’âge est indiqué sur chaque produit.",
        de: "Die Spiele für Erwachsene und Jugendliche im Katalog. Die Altersangabe steht auf jedem Produkt.",
      },
    },
    {
      slug: "family-bundles",
      sort: 3,
      kinds: ["bundle"],
      name: {
        nl: "Gezinsbundels",
        en: "Family bundles",
        fr: "Lots famille",
        de: "Familienpakete",
      },
      summary: {
        nl: "De bundels uit de catalogus. Brugge heeft in de bronnen geen bundel.",
        en: "The bundles in the catalog. The sources have no Bruges bundle.",
        fr: "Les lots du catalogue. Les sources n’ont pas de lot pour Bruges.",
        de: "Die Pakete im Katalog. Die Quellen haben kein Brügge-Paket.",
      },
    },
  ];
  for (const collection of collections) {
    const productsForCollection = await prisma.product.findMany({
      where: { kind: { in: collection.kinds }, published: true },
    });
    await prisma.collection.create({
      data: {
        slug: collection.slug,
        sort: collection.sort,
        isExample: false,
        translations: {
          create: (["nl", "en", "fr", "de"] as const).map((locale) => ({
            locale,
            name: collection.name[locale],
            summary: collection.summary[locale],
          })),
        },
        items: { create: productsForCollection.map((product) => ({ productId: product.id })) },
      },
    });
  }

  await prisma.sequence.create({ data: { id: "order", value: 1000 } });

  const counts = {
    destinations: await prisma.destination.count(),
    products: await prisma.product.count(),
    files: await prisma.productFile.count(),
    orders: await prisma.order.count(),
    commissions: await prisma.commission.count(),
  };
  console.log("Seeded catalog", counts);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
