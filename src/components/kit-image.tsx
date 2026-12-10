"use client";

import { Download, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { KitAsset } from "@/content/kit";
import type { Locale } from "@/lib/locales";

type Props = {
  asset: KitAsset;
  locale: Locale;
  venue: string;
  city: string;
  targetUrl: string;
  /** Same-origin URLs of the game covers (webp), kids first. */
  coverUrls: string[];
  fileName: string;
  alt: string;
  width: number;
  height: number;
  labels: { download: string; drawing: string; failed: string };
};

/** Loads an image URL and returns it as a PNG data URI, scaled to the given width. */
async function toPngDataUri(url: string, width: number): Promise<string> {
  const image = new Image();
  image.decoding = "async";
  image.src = url;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round((image.naturalHeight / image.naturalWidth) * width);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.88);
}

// One shared queue: drawing five images at once would freeze a phone.
let queue: Promise<unknown> = Promise.resolve();
function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const next = queue.then(job, job);
  queue = next.catch(() => undefined);
  return next;
}

async function draw(props: Props): Promise<{ url: string; ext: "png" | "svg" }> {
  const [{ default: satori }, QRCode, design] = await Promise.all([
    import("satori"),
    import("qrcode"),
    import("@/lib/kit-design"),
  ]);
  const fonts = await design.kitFonts();
  const qrSvg = await QRCode.toString(props.targetUrl, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: design.KIT_COLORS.night, light: "#FFFFFF" },
  });
  const covers = await Promise.all(props.coverUrls.map((url) => toPngDataUri(url, 480).catch(() => null)));
  const { element, width, height } = design.kitDesign({
    asset: props.asset,
    locale: props.locale,
    venue: props.venue,
    city: props.city,
    qr: design.svgDataUri(qrSvg),
    covers: covers.filter((cover): cover is string => Boolean(cover)),
  });
  const svg = await satori(element, { width, height, fonts });
  const svgUri = design.svgDataUri(svg);
  try {
    const image = new Image();
    image.src = svgUri;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")!.drawImage(image, 0, 0);
    return { url: canvas.toDataURL("image/png"), ext: "png" };
  } catch (error) {
    // Some browsers refuse to rasterise an SVG with embedded images; the SVG itself is still a good file.
    console.warn("kit_image_svg_fallback", error);
    return { url: svgUri, ext: "svg" };
  }
}

/** A partner kit image, drawn in the browser, with a PNG download. */
export function KitImage(props: Props) {
  const [result, setResult] = useState<{ url: string; ext: "png" | "svg" } | null>(null);
  const png = result?.url ?? null;
  const [failed, setFailed] = useState(false);
  const key = `${props.asset}|${props.locale}|${props.venue}|${props.targetUrl}|${props.coverUrls.join(",")}`;

  useEffect(() => {
    let live = true;
    setResult(null);
    setFailed(false);
    enqueue(() => draw(props))
      .then((drawn) => live && setResult(drawn))
      .catch((error) => {
        console.error("kit_image_failed", error);
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <>
      <div className="flex h-64 items-center justify-center bg-foam p-4">
        {png ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={png}
            alt={props.alt}
            className="max-h-full max-w-full rounded-xl object-contain shadow-sm"
            style={{ aspectRatio: `${props.width} / ${props.height}` }}
          />
        ) : (
          <div
            className="flex max-h-full max-w-full items-center justify-center rounded-xl bg-sea-night/90 text-sm text-paper/80"
            style={{ aspectRatio: `${props.width} / ${props.height}`, height: props.width > props.height ? "auto" : "100%", width: props.width > props.height ? "100%" : "auto" }}
          >
            {failed ? (
              props.labels.failed
            ) : (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" aria-hidden />
                {props.labels.drawing}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="px-5 pt-4">
        {png ? (
          <a
            href={png}
            download={result?.ext === "svg" ? props.fileName.replace(/\.png$/, ".svg") : props.fileName}
            className="inline-flex items-center gap-1.5 rounded-full bg-sea-night px-3.5 py-1.5 text-sm font-medium text-paper hover:bg-sea"
          >
            <Download className="size-4" aria-hidden />
            {props.labels.download}
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sea-night/40 px-3.5 py-1.5 text-sm font-medium text-paper">
            <Download className="size-4" aria-hidden />
            {props.labels.download}
          </span>
        )}
      </div>
    </>
  );
}
