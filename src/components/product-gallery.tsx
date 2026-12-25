"use client";

import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { previewSrcSet, smallSrc } from "@/content/previews";
import { GalleryLightbox, type LightboxLabels } from "./gallery-lightbox";

export type GallerySlide = { src: string; caption: string; alt: string };

/** Event that opens the gallery's lightbox from elsewhere on the page (see OpenGalleryLink). */
export const OPEN_GALLERY_EVENT = "ca:open-gallery";

/**
 * Every real page of a product: swipe (CSS scroll snap) on a phone, two pages side by side
 * with arrows on a large screen, thumbnails below, a tap opens the page large.
 * All images are in the server HTML; only the first loads eagerly.
 */
export function ProductGallery({
  slides,
  labels,
  label,
  thumbsLabel,
  enlargeLabel,
  children,
}: {
  slides: GallerySlide[];
  labels: LightboxLabels;
  /** Accessible name of the gallery, e.g. "Pages from The Golden Dragon". */
  label: string;
  thumbsLabel: string;
  enlargeLabel: string;
  /** Badges laid over the top left corner. */
  children?: React.ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  // Captions show only under pages that are fully in view, so none is ever cut off at the edge.
  const [inView, setInView] = useState<number[]>([0]);
  const [open, setOpen] = useState<number | null>(null);

  const slideAt = useCallback((index: number) => track.current?.children[index] as HTMLElement | undefined, []);

  const go = useCallback(
    (index: number) => {
      const list = track.current;
      const slide = slideAt(index);
      if (!list || !slide) return;
      const left = slide.offsetLeft - (list.clientWidth - slide.clientWidth) / 2;
      list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    },
    [slideAt],
  );

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const center = list.scrollLeft + list.clientWidth / 2;
        let best = 0;
        let distance = Infinity;
        const full: number[] = [];
        Array.from(list.children).forEach((child, index) => {
          const element = child as HTMLElement;
          const left = element.offsetLeft - list.scrollLeft;
          if (left >= -4 && left + element.clientWidth <= list.clientWidth + 4) full.push(index);
          const d = Math.abs(element.offsetLeft + element.clientWidth / 2 - center);
          if (d < distance) {
            distance = d;
            best = index;
          }
        });
        // On a wide screen the first and last page can never reach the centre.
        if (list.scrollLeft < 8) best = 0;
        else if (list.scrollLeft + list.clientWidth > list.scrollWidth - 8) best = list.children.length - 1;
        setActive(best);
        setInView((now) => (now.join() === full.join() ? now : full));
      });
    };
    onScroll();
    list.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(0);
    window.addEventListener(OPEN_GALLERY_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_GALLERY_EVENT, onOpen);
  }, []);

  const many = slides.length > 1;

  return (
    <section id="gallery" aria-label={label} className="scroll-mt-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-sand via-foam/70 to-sand py-5 shadow-[var(--shadow-card)] sm:py-7">
        <ul
          ref={track}
          className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[12%] [scrollbar-width:none] sm:gap-5 sm:px-[20%] lg:px-[6%] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <li key={slide.src} className="w-[76%] shrink-0 snap-center sm:w-[60%] lg:w-[44%]">
              <button type="button" onClick={() => setOpen(index)} className="group relative block w-full" aria-label={`${enlargeLabel}: ${slide.caption}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  srcSet={previewSrcSet(slide.src)}
                  sizes="(min-width: 1024px) 330px, (min-width: 640px) 60vw, 76vw"
                  alt={slide.alt}
                  width={720}
                  height={1018}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding={index === 0 ? "sync" : "async"}
                  className="aspect-[720/1018] w-full rounded-md bg-[#f6f1e6] object-contain shadow-[0_18px_40px_-16px_rgba(10,20,15,0.5)] ring-1 ring-black/10"
                />
                <span className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-ink/60 text-paper opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden />
                </span>
              </button>
              <p className={`mt-2 text-balance text-center text-xs font-medium text-ink/70 transition-opacity sm:text-sm ${inView.includes(index) || active === index ? "" : "opacity-0"}`}>{slide.caption}</p>
            </li>
          ))}
        </ul>

        {children ? <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2">{children}</div> : null}

        {many ? (
          <>
            <p className="absolute right-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-paper" aria-live="polite">
              {labels.pageOf.replace("{n}", String(active + 1)).replace("{total}", String(slides.length))}
            </p>
            <button
              type="button"
              onClick={() => go(Math.max(0, active - 1))}
              disabled={active === 0}
              className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/95 text-ink shadow transition disabled:opacity-0 sm:grid"
              aria-label={labels.previous}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(Math.min(slides.length - 1, active + 1))}
              disabled={active === slides.length - 1}
              className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/95 text-ink shadow transition disabled:opacity-0 sm:grid"
              aria-label={labels.next}
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </>
        ) : null}
      </div>

      {many ? (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label={thumbsLabel}>
          {slides.map((slide, index) => (
            <li key={slide.src} className="shrink-0">
              <button
                type="button"
                onClick={() => go(index)}
                aria-current={active === index ? "true" : undefined}
                aria-label={slide.caption}
                className={`block overflow-hidden rounded-md ring-2 transition ${active === index ? "ring-sea" : "ring-transparent opacity-70 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={smallSrc(slide.src)} alt="" width={360} height={509} loading="lazy" decoding="async" className="h-[4.5rem] w-[3.2rem] bg-[#f6f1e6] object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <GalleryLightbox pages={slides} index={open} onChange={setOpen} labels={labels} />
    </section>
  );
}

/** A link to the gallery that opens it large; without JavaScript it jumps to the gallery. */
export function OpenGalleryLink({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a
      href="#gallery"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        window.dispatchEvent(new Event(OPEN_GALLERY_EVENT));
      }}
    >
      {children}
    </a>
  );
}
