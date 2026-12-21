"use client";

import { useState } from "react";

/** One series of bars (revenue per month, visits per day), so no legend; hover or focus shows the value. */
export function MonthBars({
  data,
  label,
}: {
  data: { key: string; label: string; value: string; cents: number; orders: string; tick?: string }[];
  label: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.cents));
  const shown = active ?? data.length - 1;
  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="text-ink/65">{label}</span>
        <span>
          <span className="font-medium">{data[shown]?.label}</span>
          <span className="ml-2 tabular-nums">{data[shown]?.value}</span>
          <span className="ml-2 text-ink/65">{data[shown]?.orders}</span>
        </span>
      </figcaption>
      <div className="relative mt-4 h-44" onMouseLeave={() => setActive(null)}>
        <div className="absolute inset-x-0 bottom-0 border-t border-line" />
        <div className="absolute inset-x-0 top-0 border-t border-dashed border-line/70" />
        <ul className="absolute inset-0 flex items-end gap-[2px]">
          {data.map((d, i) => (
            <li key={d.key} className="flex h-full flex-1 items-end">
              <button
                type="button"
                className="group flex h-full w-full items-end px-[3px] focus:outline-none"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={`${d.label}: ${d.value}, ${d.orders}`}
              >
                <span
                  className={`block w-full rounded-t-[4px] transition-colors ${
                    i === shown ? "bg-sea-night" : "bg-sea/45 group-hover:bg-sea/70"
                  }`}
                  style={{ height: d.cents > 0 ? `${Math.max(2, (d.cents / max) * 100)}%` : "2px" }}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-2 flex gap-[2px] text-center text-[10px] text-ink/65">
        {data.map((d) => (
          <li key={d.key} className="flex-1 truncate">
            {d.tick ?? d.label.split(" ")[0]}
          </li>
        ))}
      </ul>
    </figure>
  );
}
