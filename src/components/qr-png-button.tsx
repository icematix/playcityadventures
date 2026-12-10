"use client";

import { Download } from "lucide-react";
import { useState } from "react";

/** Turns the QR SVG into a 1024 px PNG in the browser and downloads it. */
export function QrPngButton({ svgUrl, fileName, label }: { svgUrl: string; fileName: string; label: string }) {
  const [busy, setBusy] = useState(false);
  async function download() {
    setBusy(true);
    try {
      const svg = await (await fetch(svgUrl)).text();
      const image = new Image();
      image.src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1024;
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#FFFFFF";
      context.fillRect(0, 0, 1024, 1024);
      context.drawImage(image, 0, 0, 1024, 1024);
      URL.revokeObjectURL(image.src);
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = fileName;
      link.click();
    } finally {
      setBusy(false);
    }
  }
  return (
    <button
      type="button"
      onClick={download}
      disabled={busy}
      className="inline-flex items-center gap-1.5 rounded-full bg-sea-night px-3.5 py-1.5 text-sm font-medium text-paper hover:bg-sea disabled:opacity-60"
    >
      <Download className="size-4" aria-hidden />
      {label}
    </button>
  );
}
