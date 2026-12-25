"use client";

import { previewSrcSet } from "@/content/previews";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect } from "react";

export type LightboxPage = { src: string; caption: string; alt?: string };
export type LightboxLabels = { close: string; previous: string; next: string; pageOf: string };

/** A page shown large over the site, with arrows, Escape to close and the body scroll locked. */
export function GalleryLightbox({
  pages,
  index,
  onChange,
  labels,
}: {
  pages: LightboxPage[];
  /** The open page, or null when the lightbox is closed. */
  index: number | null;
  onChange: (index: number | null) => void;
  labels: LightboxLabels;
}) {
  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + pages.length) % pages.length);
    },
    [index, onChange, pages.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [index, close, step]);

  if (index === null || !pages[index]) return null;
  const page = pages[index];

  return (
    <div role="dialog" aria-modal="true" aria-label={page.caption} className="fixed inset-0 z-50 flex flex-col bg-ink/90 backdrop-blur-sm" onClick={close}>
      <div className="flex items-center justify-between px-4 py-3 text-paper sm:px-6">
        <p className="text-sm">
          <span className="font-semibold">{page.caption}</span>
          <span className="ml-2 text-paper/60">{labels.pageOf.replace("{n}", String(index + 1)).replace("{total}", String(pages.length))}</span>
        </p>
        <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full bg-paper/10 hover:bg-paper/20" aria-label={labels.close}>
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={page.src}
          srcSet={previewSrcSet(page.src)}
          sizes="(min-width: 640px) 720px, 100vw"
          alt={page.alt ?? page.caption}
          className="max-h-full max-w-full rounded-md object-contain shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        />
        {pages.length > 1 ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow sm:left-4"
              aria-label={labels.previous}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow sm:right-4"
              aria-label={labels.next}
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
