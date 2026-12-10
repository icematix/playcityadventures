import { prisma } from "@/lib/db";
import { sendPartnerWelcome } from "@/lib/mail";
import { hashPassword, randomToken } from "@/lib/secrets";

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
  return issueLogin(id);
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
