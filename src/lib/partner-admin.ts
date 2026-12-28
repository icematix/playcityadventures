import { prisma } from "@/lib/db";
import { sendPartnerWelcome } from "@/lib/mail";
import { hashPassword, randomToken } from "@/lib/secrets";
import {
  generateTrackingCode,
  isPlaceholderPartnerEmail,
  isTrackingChannel,
  sanitizePartnerCode,
  trackingPlaceholderEmail,
  type TrackingChannel,
} from "@/lib/tracking";

export class PartnerAdminError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/** New one-time password, stored hashed and mailed with the welcome mail. */
async function issueLogin(id: string, data: { status?: string } = {}) {
  const partner = await prisma.partner.findUnique({ where: { id }, include: { properties: true } });
  if (!partner) throw new PartnerAdminError("not_found", 404);
  const password = `stay-${randomToken(9)}`;
  await prisma.partner.update({ where: { id }, data: { ...data, passwordHash: await hashPassword(password) } });
  const mailed = await sendPartnerWelcome({
    to: partner.email,
    venue: partner.name,
    code: partner.code,
    password,
    slug: partner.properties[0]?.slug ?? "",
    countryCode: partner.countryCode,
  }).catch(() => false);
  return { password, code: partner.code, mailed: Boolean(mailed) };
}

export async function approvePartner(id: string) {
  const partner = await prisma.partner.findUnique({ where: { id } });
  if (!partner) throw new PartnerAdminError("not_found", 404);
  if (partner.status !== "pending") throw new PartnerAdminError("not_pending", 409);
  return issueLogin(id, { status: "active" });
}

export async function resetPartnerLogin(id: string) {
  const partner = await prisma.partner.findUnique({ where: { id } });
  if (!partner) throw new PartnerAdminError("not_found", 404);
  if (partner.status !== "active") throw new PartnerAdminError("not_active", 409);
  if (partner.commissionBps <= 0 || isPlaceholderPartnerEmail(partner.email)) {
    throw new PartnerAdminError("no_login", 409);
  }
  return issueLogin(id);
}

export async function createTrackingPartner(input: {
  name: string;
  code?: string | null;
  channel?: string | null;
}) {
  const name = input.name.trim();
  if (name.length < 2 || name.length > 120) throw new PartnerAdminError("validation", 400);
  const channel: TrackingChannel = isTrackingChannel(input.channel) ? input.channel : "other";

  let code = input.code?.trim() ? sanitizePartnerCode(input.code) : null;
  if (input.code?.trim() && !code) throw new PartnerAdminError("bad_code", 400);
  if (code) {
    const taken = await prisma.partner.findUnique({ where: { code }, select: { id: true } });
    if (taken) throw new PartnerAdminError("code_taken", 409);
  } else {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidate = generateTrackingCode(randomToken(4));
      const taken = await prisma.partner.findUnique({ where: { code: candidate }, select: { id: true } });
      if (!taken) {
        code = candidate;
        break;
      }
    }
    if (!code) throw new PartnerAdminError("code_taken", 409);
  }

  let email = trackingPlaceholderEmail(code);
  const emailTaken = await prisma.partner.findUnique({ where: { email }, select: { id: true } });
  if (emailTaken) email = trackingPlaceholderEmail(`${code}-${randomToken(2).replace(/[^A-Za-z0-9]/g, "X").slice(0, 3)}`);

  try {
    return await prisma.partner.create({
      data: {
        code,
        name,
        kind: channel,
        city: "online",
        countryCode: "BE",
        contactName: name,
        email,
        passwordHash: null,
        status: "active",
        commissionBps: 0,
        isExample: false,
        note: "",
      },
    });
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") {
      throw new PartnerAdminError("code_taken", 409);
    }
    throw error;
  }
}

const MOVES: Record<string, { from: string[]; to: string }> = {
  suspend: { from: ["active"], to: "suspended" },
  activate: { from: ["suspended"], to: "active" },
  reject: { from: ["pending"], to: "rejected" },
};

export async function movePartner(id: string, action: keyof typeof MOVES) {
  const move = MOVES[action];
  const changed = await prisma.partner.updateMany({ where: { id, status: { in: move.from } }, data: { status: move.to } });
  if (changed.count === 0) throw new PartnerAdminError("wrong_status", 409);
  return { status: move.to };
}
