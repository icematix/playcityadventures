import { productName } from "@/content/product-names";
import { prisma } from "./db";
import { fileMatchesAgeGroup, isAgeGroup, isGameLocale, productRequiresAgeGroup, type AgeGroup, type GameLocale } from "./locales";
import { partnerSalesThisMonth } from "./commission";
import { commissionCentsForSale, reversalAmount } from "./finance";
import { attributedPartnerId, shouldCreateCommission } from "./tracking";
import { DAY_MS, giftIsDue, type GiftInput } from "./gift";
import { sendGiftMail, sendOrderMail } from "./mail";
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
  ageGroup?: string;
  qty: number;
};

export type PricedLine = {
  productId: string;
  slug: string;
  sku: string;
  kind: string;
  fileLocale: GameLocale;
  ageGroup?: AgeGroup;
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
}): Promise<{ lines: PricedLine[]; treatment: VatTreatment; totals: PricedAmount }> {
  if (input.lines.length === 0) throw new OrderError("empty_cart", 400);
  if (input.lines.length > 12) throw new OrderError("too_many_lines", 400);

  const priced: PricedLine[] = [];
  for (const line of input.lines) {
    if (!isGameLocale(line.fileLocale)) throw new OrderError("bad_locale", 400);
    if (!Number.isInteger(line.qty) || line.qty < 1 || line.qty > 3) {
      throw new OrderError("bad_quantity", 400);
    }
    const product = await prisma.product.findFirst({
      where: { slug: line.slug, published: true },
      include: {
        translations: true,
        files: { where: { locale: line.fileLocale } },
        destination: { include: { translations: true } },
      },
    });
    if (!product || product.files.length === 0) throw new OrderError("unknown_product", 400);
    let selectedAgeGroup: AgeGroup | undefined;
    if (productRequiresAgeGroup(product.slug)) {
      if (!isAgeGroup(line.ageGroup)) throw new OrderError("bad_age_group", 400);
      if (!product.files.some((file) => fileMatchesAgeGroup(file.role, line.ageGroup))) {
        throw new OrderError("unknown_product", 400);
      }
      selectedAgeGroup = line.ageGroup;
    } else if (line.ageGroup !== undefined) {
      if (!isAgeGroup(line.ageGroup)) throw new OrderError("bad_age_group", 400);
      selectedAgeGroup = line.ageGroup;
    }
    const translation =
      product.translations.find((item) => item.locale === input.shopLocale) ??
      product.translations.find((item) => item.locale === "en") ??
      product.translations[0];
    if (!translation) throw new OrderError("missing_translation", 500);

    const unit = priceFromBelgianGross(
      product.priceGrossBeCents,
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
      ageGroup: selectedAgeGroup,
      // A game is named as on the cover of the files bought; a bundle in the shop language.
      name: productName(
        product.slug,
        product.kind,
        product.kind === "bundle" ? input.shopLocale : line.fileLocale,
        translation.name,
        (product.destination.translations.find((item) => item.locale === input.shopLocale) ?? product.destination.translations[0])?.name ?? "",
      ),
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
    totals: {
      ...priced[0]!.unit,
      ...totals,
    },
  };
}

/**
 * Totals for the checkout summary, with one light query for all lines. The
 * order itself is priced again with priceLines when it is placed.
 */
export async function quoteLines(input: {
  lines: CartLineInput[];
  countryCode: string;
  vatNumber?: string;
}): Promise<{ treatment: VatTreatment; totals: PricedAmount }> {
  if (input.lines.length === 0) throw new OrderError("empty_cart", 400);
  if (input.lines.length > 12) throw new OrderError("too_many_lines", 400);
  const products = await prisma.product.findMany({
    where: { slug: { in: [...new Set(input.lines.map((line) => line.slug))] }, published: true },
    select: { slug: true, priceGrossBeCents: true, files: { select: { locale: true, role: true } } },
  });
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  const amounts: PricedAmount[] = [];
  for (const line of input.lines) {
    if (!isGameLocale(line.fileLocale)) throw new OrderError("bad_locale", 400);
    if (!Number.isInteger(line.qty) || line.qty < 1 || line.qty > 3) throw new OrderError("bad_quantity", 400);
    const product = bySlug.get(line.slug);
    if (!product || !product.files.some((file) => file.locale === line.fileLocale)) {
      throw new OrderError("unknown_product", 400);
    }
    if (productRequiresAgeGroup(product.slug)) {
      if (!isAgeGroup(line.ageGroup)) throw new OrderError("bad_age_group", 400);
      if (!product.files.some((file) => file.locale === line.fileLocale && fileMatchesAgeGroup(file.role, line.ageGroup))) {
        throw new OrderError("unknown_product", 400);
      }
    }
    const unit = priceFromBelgianGross(product.priceGrossBeCents, input.countryCode, input.vatNumber);
    amounts.push({ ...unit, netCents: unit.netCents * line.qty, vatCents: unit.vatCents * line.qty, grossCents: unit.grossCents * line.qty });
  }
  return { treatment: amounts[0]!.treatment, totals: { ...amounts[0]!, ...sumAmounts(amounts) } };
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
  gift?: GiftInput | null;
}): Promise<{ orderNumber: string; paymentNonce: string; grossCents: number; mode: "simulate" | "stripe" }> {
  const priced = await priceLines(input);
  const mode = paymentsMode();
  let partnerId: string | null = null;
  if (input.referralSessionId) {
    const session = await prisma.referralSession.findUnique({
      where: { id: input.referralSessionId },
    });
    if (session?.partnerId) {
      const partner = await prisma.partner.findUnique({ where: { id: session.partnerId } });
      partnerId = attributedPartnerId(partner);
    }
  }
  if (!partnerId && input.partnerCode) {
    const partner = await prisma.partner.findUnique({
      where: { code: input.partnerCode.toUpperCase() },
    });
    partnerId = attributedPartnerId(partner);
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
      locale: input.shopLocale,
      isTest,
      giftRecipientName: input.gift?.recipientName.trim() ?? "",
      giftRecipientEmail: input.gift?.recipientEmail.trim().toLowerCase() ?? "",
      giftMessage: input.gift?.message.trim() ?? "",
      giftSendOn: input.gift?.sendOn ?? null,
      items: {
        create: priced.lines.map((line) => ({
          productId: line.productId,
          locale: line.fileLocale,

          ageGroup: line.ageGroup ?? null,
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

export async function fulfillOrder(orderId: string): Promise<{ token: string; already: boolean }> {
  const existing = await prisma.downloadGrant.findFirst({
    where: { orderId, isGift: false },
    orderBy: { createdAt: "desc" },
  });
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { partner: true },
  });
  if (!order) throw new OrderError("missing_order", 404);
  if (order.status === "paid" && existing) {
    const token = unseal(existing.sealedToken);
    if (!token) throw new OrderError("token_unreadable", 500);
    return { token, already: true };
  }
  // A paid order without a grant means an earlier run stopped half way: finish it below.
  const resuming = order.status === "paid" && !existing;
  if (order.status !== "pending" && !resuming) throw new OrderError("not_pending", 409);

  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + GRANT_DAYS * 24 * 60 * 60 * 1000);

  // D1 has no interactive transactions. The conditional update is the lock: only the
  // request that moves the order from pending to paid writes the grant and commission.
  if (!resuming) {
    const claimed = await prisma.order.updateMany({
      where: { id: order.id, status: "pending" },
      data: { status: "paid", paidAt: new Date() },
    });
    if (claimed.count === 0) return fulfillOrder(orderId);
  }
  await prisma.downloadGrant.create({
    data: {
      orderId: order.id,
      tokenHash: sha256(token),
      sealedToken: seal(token),
      expiresAt,
    },
  });
  // A partner buying through its own code earns nothing (partner terms).
  // Tracking partners (commissionBps <= 0) keep Order.partnerId and never get a Commission row.
  if (shouldCreateCommission(order.partner, order.email)) {
    const accrued = await prisma.commission.findFirst({
      where: { orderId: order.id, entryType: "accrual" },
    });
    if (!accrued && order.partner) {
      const salesBefore = await partnerSalesThisMonth(order.partner.id);
      const amountCents = commissionCentsForSale({
        partnerCommissionBps: order.partner.commissionBps,
        netCents: order.netCents,
        salesBefore,
      });
      if (amountCents > 0) {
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
      }
    }
  }

  const mailItems = await prisma.orderItem.findMany({ where: { orderId: order.id } });
  await sendOrderMail({
    to: order.email,
    orderNumber: order.number,
    locale: order.locale,
    token,
    grossCents: order.grossCents,
    isTest: order.isTest,
    items: mailItems.map((item) => ({ name: item.name, locale: item.locale, quantity: item.quantity })),
    gift: order.giftRecipientEmail
      ? { email: order.giftRecipientEmail, sendOn: giftIsDue(order.giftSendOn) ? null : order.giftSendOn }
      : null,
  }).catch((error) => {
    console.error("order_mail_failed", { order: order.number, error: String(error) });
  });

  if (order.giftRecipientEmail && giftIsDue(order.giftSendOn)) {
    await deliverGift(order.id).catch((error) => {
      console.error("gift_delivery_failed", { order: order.number, error: String(error) });
    });
  }

  return { token, already: false };
}

/**
 * Sends the gift mail with its own seven-day link. The conditional update makes sure
 * the recipient gets one mail even if payment confirmation and the daily run overlap.
 */
export async function deliverGift(orderId: string): Promise<boolean> {
  const claimed = await prisma.order.updateMany({
    where: { id: orderId, status: "paid", giftSentAt: null, NOT: { giftRecipientEmail: "" } },
    data: { giftSentAt: new Date() },
  });
  if (claimed.count === 0) return false;
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  // A fully refunded order sends nothing; giftSentAt stays set so it is not retried.
  if (!order || order.refundedCents >= order.grossCents) return false;
  const token = randomToken(32);
  await prisma.downloadGrant.create({
    data: {
      orderId: order.id,
      tokenHash: sha256(token),
      sealedToken: seal(token),
      expiresAt: new Date(Date.now() + GRANT_DAYS * DAY_MS),
      isGift: true,
    },
  });
  const sent = await sendGiftMail({
    to: order.giftRecipientEmail,
    orderNumber: order.number,
    locale: order.locale,
    token,
    from: order.buyerName,
    recipientName: order.giftRecipientName,
    message: order.giftMessage,
    items: order.items.map((item) => ({ name: item.name, locale: item.locale })),
  }).catch(() => false);
  if (!sent) {
    // Let the next daily run try again (for two weeks).
    await prisma.order.update({
      where: { id: order.id },
      data: { giftSentAt: null, giftSendOn: order.giftSendOn ?? new Date() },
    });
  }
  return sent;
}

/** Daily run: gift mails whose send day has come. */
export async function dispatchDueGifts(now = new Date()): Promise<{ due: number; sent: number }> {
  const due = await prisma.order.findMany({
    where: { status: "paid", giftSentAt: null, NOT: { giftRecipientEmail: "" }, giftSendOn: { lte: now, gte: new Date(now.getTime() - 14 * DAY_MS) } },
    select: { id: true },
    take: 50,
  });
  let sent = 0;
  for (const order of due) {
    if (await deliverGift(order.id)) sent += 1;
  }
  return { due: due.length, sent };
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

  // Sequential writes: D1 has no interactive transactions. The conditional
  // update is the lock: it only books the refund while enough is left, so two
  // refunds at the same moment cannot together exceed what was paid.
  {
    const booked = await prisma.order.updateMany({
      where: { id: order.id, status: "paid", refundedCents: { lte: order.grossCents - amountCents } },
      data: { refundedCents: { increment: amountCents } },
    });
    if (booked.count === 0) throw new OrderError("too_much", 400);
    const refund = await prisma.refund.create({
      data: { orderId: order.id, amountCents, reason: reason.slice(0, 240) },
    });
    if (accrual && reversal > 0) {
      await prisma.commission.create({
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
  }
}

/** Admin: mail the buyer the download link again, on a live grant or a new one. */
export async function resendOrderMail(orderNumber: string) {
  const found = await prisma.order.findUnique({ where: { number: orderNumber } });
  if (!found) throw new OrderError("not_found", 404);
  const { token, order } = await issueLookupGrant(orderNumber, found.email);
  const items = await prisma.orderItem.findMany({ where: { orderId: order.id } });
  return sendOrderMail({
    to: order.email,
    orderNumber: order.number,
    locale: order.locale,
    token,
    grossCents: order.grossCents,
    isTest: order.isTest,
    items: items.map((item) => ({ name: item.name, locale: item.locale, quantity: item.quantity })),
  });
}
