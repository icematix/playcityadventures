import { PrismaClient } from "@prisma/client";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { destinations, products, SHELF_CENTS } from "./games";
import { ageTexts, destinationSummaries, productTexts } from "./translations";
import { LOCALES, rolesForKind } from "../src/lib/locales";
import { planCatalogLink, readCatalogFiles } from "../src/lib/catalog-files";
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

const includesReal: Record<string, string[]> = {
  en: [
    "The full game as ZIP and PDF files, in A4 and US Letter.",
    "Colour and printer-friendly versions, hints and solutions.",
    "A phone edition to play from your phone.",
  ],
  nl: [
    "Het volledige spel als ZIP- en pdf-bestanden, in A4 en US Letter.",
    "Een kleurversie en een printvriendelijke versie, hints en oplossingen.",
    "Een gsm-versie om vanaf je telefoon te spelen.",
  ],
  fr: [
    "Le jeu complet en fichiers ZIP et PDF, en A4 et US Letter.",
    "Versions couleur et économe en encre, indices et solutions.",
    "Une version mobile pour jouer depuis votre téléphone.",
  ],
  de: [
    "Das komplette Spiel als ZIP- und PDF-Dateien, in A4 und US Letter.",
    "Farb- und druckerfreundliche Versionen, Hinweise und Lösungen.",
    "Eine Handy-Version zum Spielen auf dem Telefon.",
  ],
};

const roleFile: Record<string, string> = {
  "kids-a4": "kids-A4-colour-and-ink-saver",
  "kids-letter": "kids-US-Letter-colour-and-ink-saver",
  "adult-a4": "adult-A4-colour-and-ink-saver",
  "adult-letter": "adult-US-Letter-colour-and-ink-saver",
  companions: "guides-and-mobile",
};

const realFiles = process.env.SEED_CATALOG_FILES === "r2";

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
            summary: textFor({ ...destinationSummaries[destination.slug], ...destination.summary }, locale),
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
            subtitle: textFor({ en: product.ages, ...ageTexts[product.ages] }, locale),
            summary: textFor({ ...productTexts[product.slug]?.summary, ...product.summary }, locale),
            detail: textFor({ en: product.facts, ...productTexts[product.slug]?.facts }, locale),
            includes: realFiles
              ? (includesReal[locale] ?? includesReal.en)
              : (includesByLocale[locale] ?? includesByLocale.en),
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

  // The Worker build and the D1 seed use the real packs in R2. Local dev keeps
  // the one-page samples, because the packs are not on this disk.
  if (realFiles) {
    const plan = planCatalogLink(readCatalogFiles());
    for (const file of plan.linked) {
      const product = await prisma.product.findUniqueOrThrow({ where: { slug: file.slug } });
      await prisma.productFile.update({
        where: { productId_locale_role: { productId: product.id, locale: file.locale, role: file.role } },
        data: { storagePath: file.storagePath, filename: file.filename, bytes: file.bytes, sha256: file.sha256 },
      });
    }
    await prisma.product.updateMany({ where: { slug: { in: plan.complete } }, data: { filesAreSample: false } });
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
      commissionBps: 3000,
      isExample: true,
      note: "Seeded demonstration partner. No real guests, no revenue. Commission 30% of net.",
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
        nl: "Printbare stadsspellen voor kinderen van 6 tot 12 jaar, samen met een volwassene: raadsels, zoekopdrachten en een wandelroute langs de mooiste plekken van de stad.",
        en: "Printable city games for children aged 6 to 12, played with a grown-up: riddles, look-and-find tasks and a walking route past the city’s best spots.",
        fr: "Jeux de ville à imprimer pour les enfants de 6 à 12 ans, avec un adulte : énigmes, missions d’observation et un parcours à pied par les plus beaux lieux.",
        de: "Druckbare Stadtspiele für Kinder von 6 bis 12 Jahren mit einem Erwachsenen: Rätsel, Suchaufgaben und ein Spaziergang zu den schönsten Orten der Stadt.",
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
        nl: "Printbare detectivespellen voor volwassenen en tieners vanaf 16: los een mysterie op terwijl je de stad te voet ontdekt, in je eigen tempo.",
        en: "Printable detective games for adults and teens from 16: solve a mystery while you explore the city on foot, at your own pace.",
        fr: "Jeux d’enquête à imprimer pour adultes et ados dès 16 ans : résolvez un mystère en découvrant la ville à pied, à votre rythme.",
        de: "Druckbare Detektivspiele für Erwachsene und Jugendliche ab 16: Löst ein Rätsel, während ihr die Stadt zu Fuß und im eigenen Tempo entdeckt.",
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
        nl: "Het kinderspel en het detectivespel van één stad samen, voordeliger dan apart: zo speelt het hele gezin mee, van 6 jaar tot volwassen.",
        en: "The children’s game and the detective game for one city together, for less than buying both: the whole family plays, from age 6 to grown-ups.",
        fr: "Le jeu enfants et le jeu d’enquête d’une même ville réunis, moins cher que séparément : toute la famille joue, de 6 ans aux adultes.",
        de: "Das Kinderspiel und das Detektivspiel einer Stadt zusammen, günstiger als einzeln: So spielt die ganze Familie mit, von 6 Jahren bis zu den Erwachsenen.",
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
