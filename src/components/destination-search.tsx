"use client";

import { MapPin, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

type Result = { type: string; label: string; href: string };

export function DestinationSearch() {
  const t = useTranslations("home");
  const locale = useLocale();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);

  useEffect(() => {
    if (q.trim().length < 1) {
      setResults([]);
      return;
    }
    const handle = setTimeout(() => {
      void fetch(`/api/search?q=${encodeURIComponent(q)}&locale=${locale}`)
        .then((response) => response.json())
        .then((body) => setResults(body.results ?? []))
        .catch(() => setResults([]));
    }, 180);
    return () => clearTimeout(handle);
  }, [q, locale]);

  return (
    <div className="relative w-full">
      <label htmlFor="where" className="sr-only">
        {t("searchLabel")}
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-sea/60" aria-hidden />
        <input
          id="where"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder={`${t("searchLabel")} ${t("searchPlaceholder")}`}
          className="h-14 w-full rounded-full border border-line bg-white pl-13 pr-5 text-base shadow-[var(--shadow-card)] outline-none transition placeholder:text-ink/65 focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10"
          autoComplete="off"
        />
      </div>
      {results.length > 0 ? (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-lift)]">
          {results.map((result) => (
            <li key={result.href}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left hover:bg-foam"
                onClick={() => router.push(result.href.replace(`/${locale}`, "") || "/")}
              >
                <span className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-brass-deep" aria-hidden />
                  {result.label}
                </span>
                <span className="text-xs uppercase tracking-wider text-ink/65">{result.type}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
