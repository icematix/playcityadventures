import type { DocumentImage } from "../schema";

export const imageUrl = (file: string) => `/guide-images/${file}`;

/** The 1200 × 630 crop made for shared links, when there is one. */
export const shareFile = (image: DocumentImage) => image.files.find((file) => file.file.endsWith("-1200.jpg"))?.file;

/** A guide photo in all its sizes. Only the hero loads at once; every other photo waits until it is near the screen. */
export function Photo({ image, sizes, className = "", hero = false }: { image: DocumentImage; sizes: string; className?: string; hero?: boolean }) {
  const files = image.files.filter((file) => !file.file.endsWith("-1200.jpg"));
  if (files.length === 0) return <div className={`bg-sand ${className}`} role="img" aria-label={image.alt} />;
  const fallback = files.find((file) => file.w >= 900) ?? files[files.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageUrl(fallback.file)}
      srcSet={files.map((file) => `${imageUrl(file.file)} ${file.w}w`).join(", ")}
      sizes={sizes}
      width={image.width || undefined}
      height={image.height || undefined}
      alt={image.alt}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      decoding={hero ? "sync" : "async"}
      className={className}
    />
  );
}

export function PhotoCredit({ image, className = "" }: { image: DocumentImage; className?: string }) {
  const licence = image.licenseUrl ? (
    <a href={image.licenseUrl} target="_blank" rel="noopener license" className="underline underline-offset-2">
      {image.license}
    </a>
  ) : (
    image.license
  );
  return (
    <span className={className}>
      {image.sourceUrl ? (
        <a href={image.sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2">
          {image.credit}
        </a>
      ) : (
        image.credit
      )}
      {image.license ? <> · {licence}</> : null}
    </span>
  );
}
