"use client";

import { previewSrcSet } from "@/content/previews";
import { ZoomIn } from "lucide-react";
import { useState } from "react";
import { GalleryLightbox } from "./gallery-lightbox";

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

      <GalleryLightbox
        pages={pages.map((page) => ({ ...page, alt: title ? `${title}: ${page.caption}` : page.caption }))}
        index={open}
        onChange={setOpen}
        labels={labels}
      />
    </>
  );
}
