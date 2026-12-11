import { type PreviewPage, previewSrcSet } from "@/content/previews";

const HEIGHT = { sm: "78%", md: "84%", lg: "90%" } as const;

/**
 * One or two game covers, fanned like printed booklets on a table.
 * The container needs a height (an aspect ratio or inset-0); the covers are sized from it.
 */
export function CoverStack({
  covers,
  alt,
  size = "md",
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 320px, 45vw",
}: {
  covers: PreviewPage[];
  alt: string;
  size?: keyof typeof HEIGHT;
  className?: string;
  /** The cover is the largest image above the fold: load it at once. */
  priority?: boolean;
  /** How wide one cover is shown, for picking the 360 or 720 px copy. */
  sizes?: string;
}) {
  if (covers.length === 0) return null;
  const shown = covers.slice(0, 2);
  const pair = shown.length > 1;
  return (
    <div className={className}>
      <div className="relative h-full w-full">
        {shown.map((cover, index) => {
          const transform = !pair
            ? "translate(-50%, -50%) rotate(-3deg)"
            : index === 0
              ? "translate(-92%, -52%) rotate(-6deg)"
              : "translate(-10%, -46%) rotate(5deg)";
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={cover.src}
              src={cover.src}
              srcSet={previewSrcSet(cover.src)}
              sizes={sizes}
              alt={alt ? (index === 0 ? alt : `${alt} (${index + 1})`) : ""}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority && index === 0 ? "high" : undefined}
              decoding="async"
              width={720}
              height={1018}
              style={{ height: HEIGHT[size], transform }}
              className="absolute left-1/2 top-1/2 aspect-[720/1018] w-auto max-w-none rounded-[4px] object-cover shadow-[0_18px_40px_-12px_rgba(10,20,15,0.55),0_2px_6px_rgba(10,20,15,0.25)] ring-1 ring-black/10"
            />
          );
        })}
      </div>
    </div>
  );
}
