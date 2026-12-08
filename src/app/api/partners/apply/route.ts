import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { sendPartnerWelcome } from "@/lib/mail";
import { allow, assertSameOrigin, clientIp } from "@/lib/rate-limit";
import { allocateGuestCode } from "@/lib/guest-code";
import { hashPassword, randomToken } from "@/lib/secrets";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  kind: z.enum(["hotel", "bnb", "tourism", "other"]),
  city: z.string().trim().min(2).max(80),
  countryCode: z.string().trim().regex(/^[A-Za-z]{2}$/),
  contactName: z.string().trim().min(2).max(120),
  email: z.string().email().max(200),
  note: z.string().max(1000).optional(),
});

function slugify(value: string): string {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return slug || "stay";
}

const welcome = (name: string, city: string) => ({
  nl: `Welkom bij ${name}. Je gastheer in ${city} heeft een digitale City Adventure klaargezet. Er wordt niets geprint.`,
  en: `Welcome to ${name}. Your host in ${city} has a digital City Adventure ready. Nothing is printed.`,
  fr: `Bienvenue à ${name}. Votre hôte à ${city} a préparé une City Adventure numérique. Rien n’est imprimé.`,
  de: `Willkommen bei ${name}. Euer Gastgeber in ${city} hat ein digitales City Adventure bereit. Es wird nichts gedruckt.`,
});

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    if (!allow(`apply:${clientIp(request)}`, 8, 60 * 60_000)) {
      return NextResponse.json({ error: "rate" }, { status: 429 });
    }
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "validation" }, { status: 400 });

    const destinations = await prisma.destination.findMany({
      where: { status: "ready" },
      include: { translations: true },
    });
    const city = parsed.data.city.trim();
    const match = destinations.find((destination) =>
      destination.translations.some((item) => item.name.toLowerCase() === city.toLowerCase()),
    );

    let slug = slugify(parsed.data.name);
    const taken = await prisma.property.findUnique({ where: { slug } });
    if (taken) slug = `${slug}-${randomToken(3).replace(/[^a-z0-9]/gi, "x").slice(0, 4).toLowerCase()}`;

    const password = `stay-${randomToken(9)}`;
    const code = `STAY-${randomToken(4).replace(/[^A-Za-z0-9]/g, "X").slice(0, 4).toUpperCase()}`;
    const guestCode = await allocateGuestCode(city, parsed.data.name.trim(), 15);
    const partner = await prisma.partner.create({
      data: {
        code,
        name: parsed.data.name.trim(),
        kind: parsed.data.kind,
        city,
        countryCode: parsed.data.countryCode.toUpperCase(),
        contactName: parsed.data.contactName.trim(),
        email: parsed.data.email.toLowerCase(),
        passwordHash: await hashPassword(password),
        status: "active",
        commissionBps: 0,
        commissionEnabled: false,
        guestCode,
        guestDiscountBps: 1500,
        guestCodeActive: true,
        isExample: false,
        note: parsed.data.note?.trim() || "",
        properties: {
          create: {
            publicId: `prp_${randomToken(8).replace(/[^a-z0-9]/gi, "a").slice(0, 10).toLowerCase()}`,
            slug,
            name: parsed.data.name.trim(),
            city,
            countryCode: parsed.data.countryCode.toUpperCase(),
            destinationSlug: match?.slug ?? "",
            isExample: false,
            welcome: welcome(parsed.data.name.trim(), city),
          },
        },
      },
      include: { properties: true },
    });

    await sendPartnerWelcome({
      to: partner.email,
      venue: partner.name,
      code: partner.code,
      password,
      slug,
    }).catch(() => undefined);

    return NextResponse.json({
      code: partner.code,
      password,
      slug,
      active: true,
    });
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
