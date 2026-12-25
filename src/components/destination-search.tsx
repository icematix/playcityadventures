"use client";

import { MapPin, Search, Ticket } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";

type Entry = { type: "destination" | "adventure"; label: string; href: string; terms: string };

const indexes = new Map<string, Promise<Entry[]>>();

/** The names to search, loaded once per language and kept for the visit. */
function searchIndex(locale: string): Promise<Entry[]> {
  let index = indexes.get(locale);
  if (!index) {
    index = fetch(`/api/search-index/${locale}`)
      .then((response) => (response.ok ? response.json() : { entries: [] }))
      .then((body: { entries?: Entry[] }) => body.entries ?? [])
      .catch(() => {
        indexes.delete(locale);
        return [];
      });
    indexes.set(locale, index);
  }
  return index;
}

/** City and game search: a combobox whose results are plain links (arrow keys, Enter and Escape work). */
export function DestinationSearch() {
  const t = useTranslations("home");
  const locale = useLocale();
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Entry[]>([]);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 1) {
      setResults([]);
      return;
    }
    let live = true;
    void searchIndex(locale).then((entries) => {
      if (!live) return;
      // Cities first, then games.
      const found = entries.filter((entry) => entry.terms.includes(query));
      setResults([...found.filter((e) => e.type === "destination"), ...found.filter((e) => e.type === "adventure")].slice(0, 8));
      setActive(-1);
    });
    return () => {
      live = false;
    };
  }, [q, locale]);

  const open = results.length > 0;
  const listId = `${id}-results`;
  const optionId = (index: number) => `${id}-option-${index}`;

  return (
    <div className="relative w-full">
      <label htmlFor={`${id}-input`} className="sr-only">
        {t("searchLabel")}
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-sea/60" aria-hidden />
        <input
          id={`${id}-input`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? optionId(active) : undefined}
          value={q}
          onChange={(event) => setQ(event.target.value)}
          onFocus={() => void searchIndex(locale)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && open) {
              event.preventDefault();
              setActive((index) => (index + 1) % results.length);
            } else if (event.key === "ArrowUp" && open) {
              event.preventDefault();
              setActive((index) => (index <= 0 ? results.length - 1 : index - 1));
            } else if (event.key === "Enter" && open) {
              event.preventDefault();
              router.push(results[Math.max(active, 0)].href);
            } else if (event.key === "Escape") {
              setResults([]);
              setActive(-1);
            }
          }}
          placeholder={`${t("searchLabel")} ${t("searchPlaceholder")}`}
          className="h-14 w-full rounded-full border border-line bg-white pl-13 pr-5 text-base shadow-[var(--shadow-card)] outline-none transition placeholder:text-ink/65 focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10"
          autoComplete="off"
        />
      </div>
      <ul
        id={listId}
        role="listbox"
        aria-label={t("searchLabel")}
        className={open ? "absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-lift)]" : "hidden"}
      >
        {results.map((result, index) => (
          <li key={result.href} id={optionId(index)} role="option" aria-selected={index === active}>
            <Link
              href={result.href}
              tabIndex={-1}
              onMouseEnter={() => setActive(index)}
              className={`flex min-h-12 w-full items-center justify-between gap-3 px-5 py-3 text-left ${index === active ? "bg-foam" : "hover:bg-foam"}`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                {result.type === "destination" ? (
                  <MapPin className="h-4 w-4 shrink-0 text-brass-deep" aria-hidden />
                ) : (
                  <Ticket className="h-4 w-4 shrink-0 text-sea" aria-hidden />
                )}
                <span className="truncate">{result.label}</span>
              </span>
              <span className="shrink-0 text-xs uppercase tracking-wider text-ink/65">{t(`searchType.${result.type}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
