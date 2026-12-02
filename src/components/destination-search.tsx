"use client";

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
    <div className="relative mt-8 max-w-xl">
      <label htmlFor="where" className="text-sm font-medium">
        {t("searchLabel")}
      </label>
      <input
        id="where"
        value={q}
        onChange={(event) => setQ(event.target.value)}
        placeholder={t("searchPlaceholder")}
        className="mt-2 h-14 w-full rounded-2xl border border-line bg-foam px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-sea"
        autoComplete="off"
      />
      {results.length > 0 ? (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-line bg-paper shadow-lg">
          {results.map((result) => (
            <li key={result.href}>
              <button
                type="button"
                className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-foam"
                onClick={() => router.push(result.href.replace(`/${locale}`, "") || "/")}
              >
                <span>{result.label}</span>
                <span className="text-xs uppercase tracking-wider text-ink/45">{result.type}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
