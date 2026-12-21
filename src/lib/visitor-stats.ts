/**
 * Visitor statistics for the admin, read from the anonymous PageView log (see src/lib/pageview.ts).
 * A visit is an entry: a page opened from outside the shop (a search engine, a link, typed in).
 * Counting is done in the database with groupBy, so a year of data stays cheap.
 */
import { prisma } from "@/lib/db";
import { belgianDay, channelOf, type Channel } from "@/lib/pageview";

export const RANGES = [7, 30, 90, 365] as const;
export type Range = (typeof RANGES)[number];

export function rangeOf(value: string | undefined): Range {
  const n = Number(value);
  return (RANGES as readonly number[]).includes(n) ? (n as Range) : 30;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** The Belgian calendar days of the range, oldest first, ending today. */
export function daysOf(range: number, now = new Date()): string[] {
  const days: string[] = [];
  for (let back = range - 1; back >= 0; back -= 1) {
    const day = belgianDay(new Date(now.getTime() - back * DAY_MS));
    if (days[days.length - 1] !== day) days.push(day);
  }
  return days;
}

export type Count = { key: string; count: number };

export function sortCounts(map: Map<string, number>): Count[] {
  return [...map.entries()].map(([key, count]) => ({ key, count })).sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

export function channelCounts(rows: { referrerHost: string; source: string; medium: string; count: number }[]): Count[] {
  const map = new Map<Channel, number>();
  for (const row of rows) {
    const channel = channelOf(row);
    map.set(channel, (map.get(channel) ?? 0) + row.count);
  }
  return sortCounts(map);
}

/** Daily totals for every day of the range, also the days without visitors. */
export function dailySeries(days: string[], rows: { day: string; isEntry: boolean; count: number }[]) {
  const map = new Map(days.map((day) => [day, { day, visits: 0, views: 0 }]));
  for (const row of rows) {
    const entry = map.get(row.day);
    if (!entry) continue;
    entry.views += row.count;
    if (row.isEntry) entry.visits += row.count;
  }
  return [...map.values()];
}

/** Monday-based weeks, for the year view: 365 bars would be too thin. */
export function weeklySeries(daily: { day: string; visits: number; views: number }[]) {
  const weeks = new Map<string, { day: string; visits: number; views: number }>();
  for (const row of daily) {
    const date = new Date(`${row.day}T12:00:00Z`);
    const monday = new Date(date.getTime() - ((date.getUTCDay() + 6) % 7) * DAY_MS).toISOString().slice(0, 10);
    const week = weeks.get(monday) ?? { day: monday, visits: 0, views: 0 };
    week.visits += row.visits;
    week.views += row.views;
    weeks.set(monday, week);
  }
  return [...weeks.values()];
}

function toCounts<T extends Record<string, unknown>>(rows: (T & { _count: { _all: number } })[], key: (row: T) => string): Count[] {
  const map = new Map<string, number>();
  for (const row of rows) {
    const k = key(row);
    map.set(k, (map.get(k) ?? 0) + row._count._all);
  }
  return sortCounts(map);
}

export async function visitorStats(range: Range, now = new Date()) {
  const days = daysOf(range, now);
  const from = days[0];
  const previousFrom = daysOf(range * 2, now)[0];
  const inRange = { day: { gte: from } };
  const entries = { day: { gte: from }, isEntry: true };

  const [perDay, previousVisits, sources, campaigns, countries, landing, pages, devices, locales, orders] = await Promise.all([
    prisma.pageView.groupBy({ by: ["day", "isEntry"], where: inRange, _count: { _all: true } }),
    prisma.pageView.count({ where: { day: { gte: previousFrom, lt: from }, isEntry: true } }),
    prisma.pageView.groupBy({ by: ["referrerHost", "source", "medium"], where: entries, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ["source", "medium", "campaign"], where: { ...entries, source: { not: "" } }, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ["country"], where: entries, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ["path"], where: entries, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ["path"], where: inRange, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ["device"], where: entries, _count: { _all: true } }),
    prisma.pageView.groupBy({ by: ["locale"], where: entries, _count: { _all: true } }),
    prisma.order.count({
      where: { status: "paid", isTest: false, createdAt: { gte: new Date(now.getTime() - range * DAY_MS) } },
    }),
  ]);

  const daily = dailySeries(days, perDay.map((row) => ({ day: row.day, isEntry: row.isEntry, count: row._count._all })));
  const visits = daily.reduce((sum, row) => sum + row.visits, 0);
  const views = daily.reduce((sum, row) => sum + row.views, 0);
  const sourceRows = sources.map((row) => ({ referrerHost: row.referrerHost, source: row.source, medium: row.medium, count: row._count._all }));

  return {
    range,
    from,
    daily,
    visits,
    views,
    previousVisits,
    orders,
    channels: channelCounts(sourceRows),
    referrers: toCounts(sources.filter((row) => row.referrerHost), (row) => row.referrerHost),
    partners: toCounts(sources.filter((row) => row.source.startsWith("partner:")), (row) => row.source.slice(8)),
    campaigns: toCounts(
      campaigns.filter((row) => !row.source.startsWith("partner:")),
      (row) => [row.source, row.medium, row.campaign].filter(Boolean).join(" / "),
    ),
    countries: toCounts(countries, (row) => row.country),
    landing: toCounts(landing, (row) => row.path),
    pages: toCounts(pages, (row) => row.path),
    devices: toCounts(devices, (row) => row.device),
    locales: toCounts(locales, (row) => row.locale),
  };
}
