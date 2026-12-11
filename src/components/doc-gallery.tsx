"use client";

import { previewSrcSet } from "@/content/previews";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export type GalleryPage = { src: string; caption: string };

/** Real pages from a game, as a scrollable strip; a tap opens the page large. */
export function DocGallery({
  pages,
  labels,
  title,
  wide = true,
}: {
  pages: GalleryPage[];
  /** Game name, used in each page's alt text. */
  title?: string;
  wide?: boolean;
  labels: { close: string; previous: string; next: string; enlarge: string; pageOf: string };
}) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) => setOpen((current) => (current === null ? null : (current + delta + pages.length) % pages.length)),
    [pages.length],
  );

  useEffect(() => {
    if (open === null) return;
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
  }, [open, close, step]);

  return (
    <>
      <ul className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 ${wide ? "lg:grid-cols-6" : ""}`}>
        {pages.map((page, index) => (
          <li key={page.src} className="w-[58%] shrink-0 snap-start sm:w-auto">
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="group block w-full text-left"
              aria-label={`${labels.enlarge}: ${page.caption}`}
            >
              <span className="relative block overflow-hidden rounded-md bg-white shadow-[0_10px_30px_-12px_rgba(10,20,15,0.45)] ring-1 ring-black/10 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_-14px_rgba(10,20,15,0.5)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={page.src} srcSet={previewSrcSet(page.src)} sizes={wide ? "(min-width: 1024px) 180px, (min-width: 640px) 30vw, 58vw" : "(min-width: 640px) 30vw, 58vw"} alt={title ? `${title}: ${page.caption}` : page.caption} loading="lazy" decoding="async" width={720} height={1018} className="aspect-[720/1018] w-full bg-[#f6f1e6] object-contain" />
                <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ink/60 text-paper opacity-0 backdrop-blur transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden />
                </span>
              </span>
              <span className="mt-2.5 block text-sm font-medium text-ink/75">{page.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pages[open].caption}
          className="fixed inset-0 z-50 flex flex-col bg-ink/90 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-3 text-paper sm:px-6">
            <p className="text-sm">
              <span className="font-semibold">{pages[open].caption}</span>
              <span className="ml-2 text-paper/60">
                {labels.pageOf.replace("{n}", String(open + 1)).replace("{total}", String(pages.length))}
              </span>
            </p>
            <button type="button" onClick={close} className="grid h-10 w-10 place-items-center rounded-full bg-paper/10 hover:bg-paper/20" aria-label={labels.close}>
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pages[open].src}
              alt={pages[open].caption}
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
      ) : null}
    </>
  );
}
