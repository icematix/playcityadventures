"use client";

import { Map as MapIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

export type MapPoint = { id: string; name: string; lat: number; lng: number; note?: string; number: number };
const LiveMap = dynamic(() => import("./guide-map-live"), { ssr: false });

const WIDTH = 460;
const HEIGHT = 420;
const PAD = 46;
/** Room for the button under the drawing. */
const FOOT = 118;

/** Positions for the drawn overview: real coordinates, scaled to the frame. */
function project(points: MapPoint[]) {
  const lats = points.map((point) => point.lat);
  const lngs = points.map((point) => point.lng);
  const [top, bottom, left, right] = [Math.max(...lats), Math.min(...lats), Math.min(...lngs), Math.max(...lngs)];
  const squeeze = Math.cos((((top + bottom) / 2) * Math.PI) / 180);
  const scale = Math.min((WIDTH - 2 * PAD) / Math.max((right - left) * squeeze, 1e-6), (HEIGHT - PAD - FOOT) / Math.max(top - bottom, 1e-6));
  const x0 = (WIDTH - (right - left) * squeeze * scale) / 2;
  const y0 = PAD + (HEIGHT - PAD - FOOT - (top - bottom) * scale) / 2;
  return points.map((point) => ({ ...point, x: x0 + (point.lng - left) * squeeze * scale, y: y0 + (top - point.lat) * scale }));
}

/**
 * The map of a guide. First a light drawing made from the coordinates; the real map (and its
 * request to OpenStreetMap) only loads when the visitor asks for it.
 */
export function GuideMap({ points, routeIds, labels }: { points: MapPoint[]; routeIds: string[]; labels: { open: string; note: string; title: string } }) {
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const drawn = project(points);
  const route = routeIds.map((id) => drawn.find((point) => point.id === id)).filter((point) => point !== undefined);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const id = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-map-place]")?.dataset.mapPlace : undefined;
      if (!id) return;
      event.preventDefault();
      setFocus(id);
      setOpen(true);
      frame.current?.scrollIntoView({ block: "center" });
      frame.current?.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div ref={frame} tabIndex={-1} className="relative isolate h-[22rem] overflow-hidden rounded-2xl border border-line bg-sand outline-none sm:h-[28rem]" role="group" aria-label={labels.title}>
      {open ? (
        <LiveMap points={points} routeIds={routeIds} focus={focus} />
      ) : (
        <>
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="map-dots absolute inset-0 h-full w-full" aria-hidden="true">
            {route.length > 1 ? (
              <polyline points={route.map((point) => `${point.x},${point.y}`).join(" ")} fill="none" stroke="#a4553c" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
            {drawn.map((point) => (
              <g key={point.id} transform={`translate(${point.x} ${point.y})`}>
                <circle r="16" fill="#203d32" stroke="#faf9f5" strokeWidth="3" />
                <text textAnchor="middle" dy="5" fontSize="14" fontWeight="700" fill="#faf9f5">
                  {point.number}
                </text>
              </g>
            ))}
          </svg>
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 bg-gradient-to-t from-sand via-sand/90 to-transparent p-4 pt-8 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
            <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sea px-6 text-sm font-semibold text-paper transition hover:bg-sea-deep">
              <MapIcon className="h-4 w-4" aria-hidden />
              {labels.open}
            </button>
            <p className="text-xs text-ink/70">{labels.note}</p>
          </div>
        </>
      )}
    </div>
  );
}
