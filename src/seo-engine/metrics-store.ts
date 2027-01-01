/** Counters and sales of the guides. Amounts are always read from the shop's own orders, never copied. */
import { prisma } from "@/lib/db";
import { sha256 } from "@/lib/secrets";
import { belgianDay } from "@/lib/pageview";
import { GUIDE_SECTION, isGuideLocale } from "./locales";
import { type Credit, trafficChannel, type GuideEvent, type TrafficChannel } from "./journey";

export async function countEvent(input: { guide: string; locale: string; event: GuideEvent; channel: TrafficChannel }, now = new Date()): Promise<boolean> {
  const known = await prisma.seoTranslation.findFirst({ where: { locale: input.locale, liveSlug: { not: null }, page: { key: input.guide } }, select: { id: true } });
  if (!known) return false;
  const day = belgianDay(now);
  const where = { day_guide_locale_event_channel: { day, guide: input.guide, locale: input.locale, event: input.event, channel: input.channel } };
  await prisma.seoMetric.upsert({ where, create: { day, ...input, count: 1 }, update: { count: { increment: 1 } } });
  return true;
}

/**
 * Links a paid order to the guides the buyer read. The first report of an order wins; later ones
 * (a reload, another device) change nothing, so an order can never count twice.
 */
export async function recordPurchase(orderNumber: string, token: string, credits: Credit[], now = new Date()): Promise<"stored" | "known" | "refused"> {
  const order = await prisma.order.findUnique({ where: { number: orderNumber }, select: { id: true, status: true, paidAt: true, createdAt: true } });
  if (!order || order.status !== "paid") return "refused";
  // The download link proves this is the buyer; the link of a gift does not count.
  const grant = await prisma.downloadGrant.findUnique({ where: { tokenHash: sha256(token) }, select: { orderId: true, isGift: true } });
  if (!grant || grant.orderId !== order.id || grant.isGift) return "refused";
  if (now.getTime() - (order.paidAt ?? order.createdAt).getTime() > 7 * 86_400_000) return "refused";
  if ((await prisma.seoConversion.count({ where: { orderNumber } })) > 0) return "known";
  const live = await prisma.seoTranslation.findMany({ where: { liveSlug: { not: null }, page: { key: { in: credits.map((row) => row.guide) } } }, select: { locale: true, page: { select: { key: true } } } });
  const valid = credits.filter((credit) => live.some((row) => row.locale === credit.locale && row.page.key === credit.guide));
  let direct = false;
  for (const credit of valid) {
    const role = credit.role === "direct" && !direct ? "direct" : "assisted";
    if (role === "direct") direct = true;
    await prisma.seoConversion.create({ data: { orderNumber, guide: credit.guide, locale: credit.locale, role, channel: credit.channel } }).catch(() => undefined);
  }
  for (const credit of valid.slice(0, 1)) await countEvent({ guide: credit.guide, locale: credit.locale, event: "guide_purchase", channel: credit.channel }, now);
  return valid.length > 0 ? "stored" : "refused";
}

export type GuideNumbers = {
  views: number | null;
  organic: number | null;
  /** Visits that started on the guide. */
  entries: number | null;
  channels: Record<string, number>;
  events: Record<string, number>;
  directOrders: number;
  directCents: number;
  assistedOrders: number;
  assistedCents: number;
};

const empty = (): GuideNumbers => ({ views: null, organic: null, entries: null, channels: {}, events: {}, directOrders: 0, directCents: 0, assistedOrders: 0, assistedCents: 0 });

/** Numbers per guide and language ("bruges:family-guide/nl") for the last `days` days. Null means: not measured. */
export async function guideNumbers(days: number, now = new Date()): Promise<{ guides: Map<string, GuideNumbers>; revenueCents: number; assistedCents: number; orders: number; assistedOrders: number; testOrders: number; measured: boolean }> {
  const since = belgianDay(new Date(now.getTime() - (days - 1) * 86_400_000));
  const [rows, views, metrics, conversions] = await Promise.all([
    prisma.seoTranslation.findMany({ where: { liveSlug: { not: null } }, select: { locale: true, liveSlug: true, page: { select: { key: true } } } }),
    prisma.pageView.groupBy({
      by: ["path", "locale", "referrerHost", "source", "medium", "isEntry"],
      where: { day: { gte: since }, OR: [...new Set(Object.values(GUIDE_SECTION))].map((section) => ({ path: { startsWith: `/${section}/` } })) },
      _count: { _all: true },
    }),
    prisma.seoMetric.groupBy({ by: ["guide", "locale", "event"], where: { day: { gte: since } }, _sum: { count: true } }),
    prisma.seoConversion.findMany({ where: { createdAt: { gte: new Date(now.getTime() - days * 86_400_000) } } }),
  ]);
  const guides = new Map<string, GuideNumbers>();
  const paths = new Map<string, string>();
  const of = (name: string) => guides.get(name) ?? guides.set(name, empty()).get(name)!;
  for (const row of rows) {
    if (!isGuideLocale(row.locale)) continue;
    const name = `${row.page.key}/${row.locale}`;
    of(name);
    paths.set(`${row.locale}/${GUIDE_SECTION[row.locale]}/${row.liveSlug}`, name);
  }
  for (const view of views) {
    const name = paths.get(`${view.locale}${view.path}`);
    if (!name) continue;
    const item = of(name);
    item.views = (item.views ?? 0) + view._count._all;
    if (!view.isEntry) continue;
    const channel = trafficChannel({ referrerHost: view.referrerHost, medium: view.medium, source: view.source, partner: view.source.startsWith("partner:") });
    item.entries = (item.entries ?? 0) + view._count._all;
    item.organic = (item.organic ?? 0) + (channel === "organic" ? view._count._all : 0);
    item.channels[channel] = (item.channels[channel] ?? 0) + view._count._all;
  }
  for (const metric of metrics) of(`${metric.guide}/${metric.locale}`).events[metric.event] = metric._sum.count ?? 0;

  const orders = conversions.length
    ? await prisma.order.findMany({ where: { number: { in: [...new Set(conversions.map((row) => row.orderNumber))] }, status: "paid" }, select: { number: true, grossCents: true, refundedCents: true, isTest: true } })
    : [];
  const byNumber = new Map(orders.filter((order) => !order.isTest).map((order) => [order.number, Math.max(0, order.grossCents - order.refundedCents)]));
  const directOrders = new Set<string>();
  const assistedOrders = new Set<string>();
  for (const row of conversions) {
    const cents = byNumber.get(row.orderNumber);
    if (cents === undefined) continue;
    const item = of(`${row.guide}/${row.locale}`);
    if (row.role === "direct") {
      item.directOrders += 1;
      item.directCents += cents;
      directOrders.add(row.orderNumber);
    } else {
      item.assistedOrders += 1;
      item.assistedCents += cents;
      assistedOrders.add(row.orderNumber);
    }
  }
  const sum = (numbers: Set<string>) => [...numbers].reduce((total, number) => total + (byNumber.get(number) ?? 0), 0);
  // An order with a direct guide is direct revenue; its other guides do not add it again.
  const onlyAssisted = new Set([...assistedOrders].filter((number) => !directOrders.has(number)));
  return {
    guides,
    revenueCents: sum(directOrders),
    assistedCents: sum(onlyAssisted),
    orders: directOrders.size,
    assistedOrders: onlyAssisted.size,
    testOrders: orders.filter((order) => order.isTest).length,
    measured: views.length > 0,
  };
}
