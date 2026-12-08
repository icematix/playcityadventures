import { prisma } from "./db";
import { isLocale, type Locale } from "./locales";
import { partnerCommissionCents, reversalAmount } from "./finance";
import { discountGross, findGuestCode } from "./guest-code";
import { sendOrderMail } from "./mail";
import { paymentsMode, stripeIsTestKey } from "./company";
import { randomToken, seal, sha256, unseal } from "./secrets";
import {
  priceFromBelgianGross,
  sumAmounts,
  type PricedAmount,
  type VatTreatment,
} from "./vat";

const GRANT_DAYS = 7;
const MAX_GRANTS = 5;

export type CartLineInput = {
  slug: string;
  fileLocale: string;
  qty: number;
};

export type PricedLine = {
  productId: string;
  slug: string;
  sku: string;
  kind: string;
  fileLocale: Locale;
  name: string;
  quantity: number;
  unit: PricedAmount;
  line: PricedAmount;
};

export class OrderError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function priceLines(input: {
  lines: CartLineInput[];
  countryCode: string;
  vatNumber?: string;
  shopLocale: string;
  discountBps?: number;
}): Promise<{ lines: PricedLine[]; treatment: VatTreatment; totals: PricedAmount; listGrossCents: number }> {
  if (input.lines.length === 0) throw new OrderError("empty_cart", 400);
  if (input.lines.length > 12) throw new OrderError("too_many_lines", 400);
  const discountBps = input.discountBps ?? 0;

  const priced: PricedLine[] = [];
  let listGrossCents = 0;
  for (const line of input.lines) {
    if (!isLocale(line.fileLocale)) throw new OrderError("bad_locale", 400);
    if (!Number.isInteger(line.qty) || line.qty < 1 || line.qty > 3) {
      throw new OrderError("bad_quantity", 400);
    }
    const product = await prisma.product.findFirst({
      where: { slug: line.slug, published: true },
      include: {
        translations: true,
        files: { where: { locale: line.fileLocale } },
      },
    });
    if (!product || product.files.length === 0) throw new OrderError("unknown_product", 400);
    const translation =
      product.translations.find((item) => item.locale === input.shopLocale) ??
      product.translations.find((item) => item.locale === "en") ??
      product.translations[0];
    if (!translation) throw new OrderError("missing_translation", 500);

    const listUnit = priceFromBelgianGross(product.priceGrossBeCents, input.countryCode, input.vatNumber);
    listGrossCents += listUnit.grossCents * line.qty;
    const unit = priceFromBelgianGross(
      discountGross(product.priceGrossBeCents, discountBps),
      input.countryCode,
      input.vatNumber,
    );
    const lineAmount: PricedAmount = {
      ...unit,
      netCents: unit.netCents * line.qty,
      vatCents: unit.vatCents * line.qty,
      grossCents: unit.grossCents * line.qty,
    };
    priced.push({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      kind: product.kind,
      fileLocale: line.fileLocale,
      name: translation.name,
      quantity: line.qty,
      unit,
      line: lineAmount,
    });
  }

  const totals = sumAmounts(priced.map((line) => line.line));
  const treatment = priced[0]?.unit.treatment ?? "standard";
  return {
    lines: priced,
    treatment,
    listGrossCents,
    totals: {
      ...priced[0]!.unit,
      ...totals,
    },
  };
}

async function nextOrderNumber(): Promise<string> {
  const sequence = await prisma.sequence.upsert({
    where: { id: "order" },
    create: { id: "order", value: 1001 },
    update: { value: { increment: 1 } },
  });
  return `CA-${sequence.value}`;
}

export async function createPendingOrder(input: {
  lines: CartLineInput[];
  email: string;
  buyerName: string;
  countryCode: string;
  companyName?: string;
  vatNumber?: string;
  shopLocale: string;
  partnerCode?: string | null;
  referralSessionId?: string | null;
  guestCode?: string | null;
}): Promise<{ orderNumber: string; paymentNonce: string; grossCents: number; mode: "simulate" | "stripe" }> {
  const guest = await findGuestCode(input.guestCode);
  if (!guest.ok) throw new OrderError(guest.error, 400);
  const priced = await priceLines({
    ...input,
    discountBps: guest.empty ? 0 : guest.discountBps,
  });
  const mode = paymentsMode();
  let partnerId: string | null = null;
  if (!guest.empty) {
    partnerId = guest.partnerId;
  } else if (input.referralSessionId) {
    const session = await prisma.referralSession.findUnique({
      where: { id: input.referralSessionId },
    });
    if (session?.partnerId) {
      const partner = await prisma.partner.findUnique({ where: { id: session.partnerId } });
      if (partner && partner.status === "active") partnerId = partner.id;
    }
  }
  if (guest.empty && !partnerId && input.partnerCode) {
    const partner = await prisma.partner.findUnique({
      where: { code: input.partnerCode.toUpperCase() },
    });
    if (partner && partner.status === "active") partnerId = partner.id;
  }

  const nonce = randomToken(24);
  const number = await nextOrderNumber();
  const isTest = mode !== "stripe" || stripeIsTestKey() || !process.env.STRIPE_SECRET_KEY;

  await prisma.order.create({
    data: {
      number,
      email: input.email.toLowerCase(),
      buyerName: input.buyerName,
      countryCode: input.countryCode.toUpperCase(),
      companyName: input.companyName?.trim() || "",
      vatNumber: priced.totals.vatNumber,
      vatTreatment: priced.treatment,
      vatRateBps: priced.totals.rateBps,
      netCents: priced.totals.netCents,
      vatCents: priced.totals.vatCents,
      grossCents: priced.totals.grossCents,
      status: "pending",
      paymentMode: mode,
      paymentNonceHash: sha256(nonce),
      withdrawalConsent: true,
      partnerId,
      referralSessionId: input.referralSessionId || null,
      discountCode: guest.empty ? "" : guest.code,
      discountBps: guest.empty ? 0 : guest.discountBps,
      locale: input.shopLocale,
      isTest,
      items: {
        create: priced.lines.map((line) => ({
          productId: line.productId,
          locale: line.fileLocale,
          name: line.name,
          quantity: line.quantity,
          netCents: line.line.netCents,
          vatCents: line.line.vatCents,
          grossCents: line.line.grossCents,
        })),
      },
    },
  });

  return {
    orderNumber: number,
    paymentNonce: nonce,
    grossCents: priced.totals.grossCents,
    mode,
  };
}

function isUniqueConflict(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "P2002";
}

export async function fulfillOrder(orderId: string): Promise<{ token: string; already: boolean }> {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { partner: true },
  });
  if (!order) throw new OrderError("missing_order", 404);
  if (order.status !== "pending" && order.status !== "paid") throw new OrderError("not_pending", 409);

  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + GRANT_DAYS * 24 * 60 * 60 * 1000);

  // D1 rejects Prisma interactive transactions, so these writes are sequential.
  // updateMany on status=pending is the lock: a webhook retry loses the race and
  // continues below so a crash after "paid" can still create the grant and accrual.
  const claimed = await prisma.order.updateMany({
    where: { id: order.id, status: "pending" },
    data: { status: "paid", paidAt: new Date() },
  });

  if (claimed.count === 0) {
    const current = await prisma.order.findUnique({ where: { id: orderId } });
    if (current?.status !== "paid") throw new OrderError("not_pending", 409);
  }

  const prior = await prisma.downloadGrant.findFirst({
    where: { orderId },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });
  let createdGrant = false;
  if (!prior) {
    const created = await prisma.downloadGrant.create({
      data: {
        orderId: order.id,
        tokenHash: sha256(token),
        sealedToken: seal(token),
        expiresAt,
      },
    });
    const oldest = await prisma.downloadGrant.findFirst({
      where: { orderId },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    });
    if (oldest && oldest.id !== created.id) {
      await prisma.downloadGrant.delete({ where: { id: created.id } }).catch(() => undefined);
    } else {
      createdGrant = true;
    }
  }

  if (order.partner && order.partner.status === "active") {
    const amountCents = partnerCommissionCents(
      order.netCents,
      order.partner.commissionBps,
      order.partner.commissionEnabled,
    );
    if (amountCents > 0) {
      const existingAccrual = await prisma.commission.findFirst({
        where: { orderId: order.id, entryType: "accrual" },
      });
      if (!existingAccrual) {
        try {
          await prisma.commission.create({
            data: {
              partnerId: order.partner.id,
              orderId: order.id,
              basisCents: order.netCents,
              amountCents,
              status: "accrued",
              entryType: "accrual",
            },
          });
        } catch (error) {
          // Partial unique index Commission_one_accrual_per_order. The other retry won.
          if (!isUniqueConflict(error)) throw error;
        }
      }
    }
  }

  const savedGrant = await prisma.downloadGrant.findFirst({
    where: { orderId },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });
  if (!savedGrant) throw new OrderError("not_pending", 409);
  const savedToken = unseal(savedGrant.sealedToken);
  if (!savedToken) throw new OrderError("token_unreadable", 500);

  const firstCompletion = claimed.count === 1 || createdGrant;
  if (firstCompletion) {
    await sendOrderMail({
      to: order.email,
      orderNumber: order.number,
      locale: order.locale,
      token: savedToken,
      grossCents: order.grossCents,
    }).catch(() => undefined);
  }

  return { token: savedToken, already: !firstCompletion };
}

export async function fulfillByNonce(orderNumber: string, nonce: string) {
  if (paymentsMode() !== "simulate") throw new OrderError("simulate_disabled", 403);
  const order = await prisma.order.findUnique({ where: { number: orderNumber } });
  if (!order || !order.paymentNonceHash) throw new OrderError("missing_order", 404);
  if (order.paymentNonceHash !== sha256(nonce)) throw new OrderError("bad_nonce", 403);
  if (order.paymentMode !== "simulate") throw new OrderError("not_simulated", 409);
  return fulfillOrder(order.id);
}

export async function issueLookupGrant(orderNumber: string, email: string) {
  const order = await prisma.order.findUnique({
    where: { number: orderNumber },
    include: { grants: true },
  });
  if (!order || order.email !== email.toLowerCase()) throw new OrderError("not_found", 404);
  if (order.status !== "paid") throw new OrderError("not_paid", 409);
  const live = order.grants.find(
    (grant) => grant.expiresAt > new Date() && grant.downloads < grant.maxDownloads,
  );
  if (live) {
    const token = unseal(live.sealedToken);
    if (!token) throw new OrderError("token_unreadable", 500);
    return { token, order };
  }
  if (order.grants.length >= MAX_GRANTS) throw new OrderError("too_many_grants", 429);
  const token = randomToken(32);
  await prisma.downloadGrant.create({
    data: {
      orderId: order.id,
      tokenHash: sha256(token),
      sealedToken: seal(token),
      expiresAt: new Date(Date.now() + GRANT_DAYS * 24 * 60 * 60 * 1000),
    },
  });
  return { token, order };
}

export async function refundOrder(orderNumber: string, amountCents: number, reason: string) {
  const order = await prisma.order.findUnique({
    where: { number: orderNumber },
    include: { commissions: true },
  });
  if (!order || order.status !== "paid") throw new OrderError("not_paid", 409);
  if (!Number.isInteger(amountCents) || amountCents < 1) throw new OrderError("validation", 400);
  const remaining = order.grossCents - order.refundedCents;
  if (amountCents > remaining) throw new OrderError("too_much", 400);
  const accrual = order.commissions.find((entry) => entry.entryType === "accrual");
  const reversed = order.commissions
    .filter((entry) => entry.entryType === "reversal")
    .reduce((sum, entry) => sum + entry.amountCents, 0);
  const reversal = accrual
    ? Math.min(
        Math.max(0, accrual.amountCents - reversed),
        reversalAmount(accrual.amountCents, amountCents, order.grossCents),
      )
    : 0;

  return prisma.$transaction(async (tx) => {
    const refund = await tx.refund.create({
      data: { orderId: order.id, amountCents, reason: reason.slice(0, 240) },
    });
    await tx.order.update({
      where: { id: order.id },
      data: { refundedCents: { increment: amountCents } },
    });
    if (accrual && reversal > 0) {
      await tx.commission.create({
        data: {
          partnerId: accrual.partnerId,
          orderId: order.id,
          basisCents: amountCents,
          amountCents: reversal,
          status: "reversed",
          entryType: "reversal",
          refundId: refund.id,
        },
      });
    }
    return { refundId: refund.id, reversalCents: reversal };
  });
}
