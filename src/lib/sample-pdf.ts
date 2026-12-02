import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export async function writeSamplePdf(input: {
  storagePath: string;
  title: string;
  role: string;
  locale: string;
  sku: string;
}): Promise<number> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]);
  const font = await doc.embedFont(StandardFonts.TimesRoman);
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const ink = rgb(0.11, 0.1, 0.08);
  const stamp = rgb(0.71, 0.25, 0.17);

  page.drawRectangle({
    x: 36,
    y: 36,
    width: 523,
    height: 770,
    borderColor: ink,
    borderWidth: 1,
  });
  page.drawText("CITY ADVENTURES  ·  SMARTFORMKIT", {
    x: 56,
    y: 760,
    size: 11,
    font: bold,
    color: ink,
  });
  page.drawText("EXAMPLE FILE  —  NOT A PLAYABLE GAME", {
    x: 56,
    y: 720,
    size: 16,
    font: bold,
    color: stamp,
  });

  const lines = [
    input.title,
    `SKU ${input.sku}   ·   ${input.role}   ·   ${input.locale.toUpperCase()}`,
    "",
    "This one-page PDF is a labelled sample so the shop can",
    "demonstrate digital delivery. It does not contain the route,",
    "the clues, the solutions or the illustrations.",
    "",
    "Replace this file with the real print edition before a",
    "customer can buy the adventure.",
    "",
    "Knokke-Heist, Belgium",
  ];
  let y = 670;
  for (const line of lines) {
    page.drawText(line, { x: 56, y, size: 12, font, color: ink });
    y -= 22;
  }

  const bytes = await doc.save();
  const full = path.resolve(process.cwd(), "storage", input.storagePath);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, bytes);
  return bytes.length;
}
