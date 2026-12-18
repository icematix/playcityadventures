"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { RouteArt } from "./route-art";
import { heroArtProps } from "./hero-art";

/**
 * City and kind filters on the adventures list, worked out in the browser.
 * The server renders every card once (and the page is edge-cached); a filter click
 * only hides cards and updates the address bar, so it costs no server render.
 * The links stay real links (/adventures?city=…&kind=…) for crawlers, new tabs and visitors without JavaScript.
 */

export type AdventureFilter = { city: string; kind: string };
type Item = { city: string; kind: string };

type Ctx = { filter: AdventureFilter; items: Item[]; base: string; choose: (next: AdventureFilter) => void };
const FilterContext = createContext<Ctx | null>(null);

function useFilter(): Ctx {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("AdventureFilters missing");
  return ctx;
}

export function filterHref(base: string, filter: AdventureFilter): string {
  const query = new URLSearchParams();
  if (filter.city) query.set("city", filter.city);
  if (filter.kind) query.set("kind", filter.kind);
  const search = query.toString();
  return search ? `${base}?${search}` : base;
}

const matches = (item: Item, filter: AdventureFilter) =>
  (!filter.city || item.city === filter.city) && (!filter.kind || item.kind === filter.kind);

function fromLocation(): AdventureFilter {
  const query = new URLSearchParams(window.location.search);
  return { city: query.get("city") ?? "", kind: query.get("kind") ?? "" };
}

export function AdventureFilters({
  base,
  initial,
  items,
  children,
}: {
  base: string;
  initial: AdventureFilter;
  items: Item[];
  children: React.ReactNode;
}) {
  const [filter, setFilter] = useState(initial);

  useEffect(() => {
    // Back and forward buttons move between filters too.
    const onPop = () => setFilter(fromLocation());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const choose = useCallback(
    (next: AdventureFilter) => {
      setFilter(next);
      window.history.pushState(null, "", filterHref(base, next));
    },
    [base],
  );

  const value = useMemo(() => ({ filter, items, base, choose }), [filter, items, base, choose]);
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

/** A filter chip or segment: a real link that, on a plain click, filters in place. */
export function FilterLink({
  dimension,
  value,
  label,
  className,
  activeClassName,
  inactiveClassName,
}: {
  dimension: "city" | "kind";
  value: string;
  label: string;
  className: string;
  activeClassName: string;
  inactiveClassName: string;
}) {
  const { filter, base, choose } = useFilter();
  const next = { ...filter, [dimension]: value };
  const active = filter[dimension] === value;
  return (
    <a
      href={filterHref(base, next)}
      aria-current={active ? "true" : undefined}
      className={`${className} ${active ? activeClassName : inactiveClassName}`}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        choose(next);
      }}
    >
      {label}
    </a>
  );
}

/** One card; hidden when it does not match the filter. */
export function FilterItem({ city, kind, children }: { city: string; kind: string; children: React.ReactNode }) {
  const { filter } = useFilter();
  return <div className={matches({ city, kind }, filter) ? "grid" : "hidden"}>{children}</div>;
}

/** The "N adventures" line. Labels come from the server for every possible count. */
export function FilterCount({ labels }: { labels: string[] }) {
  const { filter, items } = useFilter();
  const count = items.filter((item) => matches(item, filter)).length;
  return <>{labels[count] ?? String(count)}</>;
}

/** Shown only when no card matches. */
export function FilterEmpty({ children }: { children: React.ReactNode }) {
  const { filter, items } = useFilter();
  return items.some((item) => matches(item, filter)) ? null : <>{children}</>;
}

/** The page title follows the kind filter. */
export function FilterTitle({ titles }: { titles: Record<string, string> }) {
  const { filter } = useFilter();
  return <>{titles[filter.kind] ?? titles[""]}</>;
}

/** The hero artwork follows the kind filter, as it did when every filter was its own page. */
export function FilterHeroArt() {
  const { filter } = useFilter();
  return <RouteArt seed={`list-${filter.kind || "all"}`} {...heroArtProps(false)} />;
}
