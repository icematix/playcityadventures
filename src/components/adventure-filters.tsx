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

/** The current choice for one dimension, as a label ("Alle steden", "Rome"). */
export function FilterValue({ dimension, labels }: { dimension: "city" | "kind"; labels: Record<string, string> }) {
  const { filter } = useFilter();
  return <>{labels[filter[dimension]] ?? labels[""]}</>;
}

/**
 * The phone filter: one slim bar whose buttons open a bottom sheet with the same links as the desktop chips.
 * Built on <details>, so the sheet and its links are in the server HTML and it also opens without JavaScript.
 * A choice closes the sheet.
 */
export function FilterSheet({
  summary,
  title,
  closeLabel,
  children,
}: {
  summary: React.ReactNode;
  title: string;
  closeLabel: string;
  children: React.ReactNode;
}) {
  const { filter } = useFilter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [filter]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);
  return (
    <details
      open={open}
      onToggle={(event) => setOpen((event.currentTarget as HTMLDetailsElement).open)}
      className="group lg:hidden"
    >
      <summary className="flex list-none gap-2 [&::-webkit-details-marker]:hidden">{summary}</summary>
      <div className="fixed inset-0 z-40 bg-ink/40" aria-hidden onClick={() => setOpen(false)} />
      <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-3xl border-t border-line bg-paper px-5 pb-8 pt-3 shadow-[0_-20px_60px_-20px_rgba(16,36,29,0.45)]">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-line" aria-hidden />
        <div className="mb-4 flex items-center justify-between">
          <p className="font-serif text-2xl font-semibold">{title}</p>
          <button type="button" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium">
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </details>
  );
}

/** Narrows a long city list in the sheet as you type. Links that do not match are only hidden. */
export function CityListFilter({ placeholder, children }: { placeholder: string; children: React.ReactNode }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  return (
    <div>
      <input
        type="search"
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="mb-3 h-12 w-full rounded-full border border-line bg-white px-5 text-base outline-none focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10"
      />
      <div data-query={query} className="city-filter-list">
        <CityQueryContext.Provider value={query}>{children}</CityQueryContext.Provider>
      </div>
    </div>
  );
}

const CityQueryContext = createContext("");

/** One city in the sheet; hidden when it does not match the typed text. */
export function CityOption({ terms, children }: { terms: string; children: React.ReactNode }) {
  const query = useContext(CityQueryContext);
  return <li className={!query || terms.includes(query) ? "" : "hidden"}>{children}</li>;
}
