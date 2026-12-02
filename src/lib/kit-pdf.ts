import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { readFile } from "node:fs/promises";
import QRCode from "qrcode";
import { KIT, PIECE_PLACEMENT, type KitPiece } from "@/content/kit";
import type { Locale } from "@/lib/locales";

const forest = rgb(0.125, 0.239, 0.196);
const ink = rgb(0.141, 0.157, 0.141);
const gold = rgb(0.906, 0.741, 0.475);
const ivory = rgb(0.98, 0.976, 0.961);

const PAGE: Record<KitPiece, [number, number]> = {
  "a6-room": [297.64, 419.53],
  "a5-reception": [419.53, 595.28],
  "a4-poster": [595.28, 841.89],
  "table-card": [419.53, 297.64],
  "window-sticker": [340, 340],
  "welcome-banner": [595.28, 180],
  "email-banner": [600, 200],
  "guest-text": [595.28, 841.89],
  "staff-sheet": [595.28, 841.89],
};

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function writeLines(page: PDFPage, lines: string[], x: number, y: number, font: PDFFont, size: number, color = ink) {
  let cursor = y;
  for (const line of lines) {
    page.drawText(line, { x, y: cursor, size, font, color });
    cursor -= size + 4;
  }
  return cursor;
}

export async function renderKitPdf(input: {
  piece: KitPiece;
  locale: Locale;
  propertyName: string;
  city: string;
  targetUrl: string;
  example: boolean;
}): Promise<Uint8Array> {
  const copy = KIT[input.locale];
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const [width, height] = PAGE[input.piece];
  const page = doc.addPage([width, height]);
  const font = await doc.embedFont(await readFile("/usr/share/fonts/truetype/macos/Inter-Regular.ttf"));
  const bold = await doc.embedFont(await readFile("/usr/share/fonts/truetype/macos/Inter-Bold.ttf"));
  page.drawRectangle({ x: 0, y: 0, width, height, color: ivory });
  page.drawRectangle({ x: 0, y: height - 28, width, height: 28, color: forest });
  page.drawText("CITY ADVENTURES", { x: 16, y: height - 18, size: 9, font: bold, color: ivory });

  const png = await QRCode.toBuffer(input.targetUrl, { type: "png", width: 480, margin: 1 });
  const qr = await doc.embedPng(png);
  const qrSize = Math.min(180, width * 0.42);
  const margin = 20;

  if (input.piece === "guest-text" || input.piece === "staff-sheet") {
    writeLines(page, wrap(input.piece === "guest-text" ? copy.guestTitle : copy.staffTitle, bold, 22, width - 40), margin, height - 64, bold, 22, forest);
    page.drawText(input.propertyName, { x: margin, y: height - 120, size: 12, font, color: ink });
    const body = input.piece === "guest-text" ? copy.guestBody : copy.staff.join(" ");
    writeLines(page, wrap(body, font, 12, width - 40), margin, height - 150, font, 12);
    if (input.piece === "staff-sheet") {
      let y = height - 280;
      for (const step of copy.staff) {
        y = writeLines(page, wrap(`- ${step}`, font, 12, width - 48), margin, y, font, 12) - 8;
      }
    }
    page.drawText(copy.example, { x: margin, y: 36, size: 9, font, color: forest });
  } else if (input.piece === "welcome-banner" || input.piece === "email-banner") {
    page.drawText(copy.bannerTitle, { x: margin, y: height - 70, size: 16, font: bold, color: forest });
    page.drawText(`${input.propertyName} · ${input.city}`, { x: margin, y: height - 96, size: 11, font, color: ink });
    page.drawText(copy.noApp, { x: margin, y: 36, size: 10, font, color: ink });
    page.drawImage(qr, { x: width - qrSize - 16, y: 36, width: qrSize, height: qrSize });
  } else {
    const title =
      input.piece === "a6-room"
        ? copy.roomTitle
        : input.piece === "a5-reception"
          ? copy.receptionTitle
          : input.piece === "a4-poster"
            ? copy.posterTitle
            : input.piece === "table-card"
              ? copy.tableTitle
              : copy.sticker;
    const body = input.piece === "a4-poster" ? copy.posterBody : input.piece === "window-sticker" ? copy.tagline : copy.roomBody;
    const titleSize = width > 500 ? 28 : width > 400 ? 20 : 16;
    writeLines(page, wrap(title, bold, titleSize, width - qrSize - 48), margin, height - 56, bold, titleSize, forest);
    writeLines(page, wrap(body, font, 11, width - qrSize - 48), margin, height - 130, font, 11);
    page.drawText(input.propertyName, { x: margin, y: 78, size: 11, font: bold, color: ink });
    page.drawText(input.city, { x: margin, y: 62, size: 10, font, color: ink });
    page.drawText(copy.scan, { x: margin, y: 40, size: 10, font, color: forest });
    page.drawImage(qr, { x: width - qrSize - 16, y: 36, width: qrSize, height: qrSize });
    page.drawRectangle({ x: margin, y: 24, width: 36, height: 4, color: gold });
  }

  if (input.example) {
    page.drawText(copy.example, { x: margin, y: 12, size: 8, font, color: ink });
  }
  return doc.save();
}

export function widgetHtml(input: { locale: Locale; propertyName: string; targetUrl: string; qrUrl: string }): string {
  const copy = KIT[input.locale];
  const safe = (value: string) =>
    value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
  return `<a href="${safe(input.targetUrl)}" style="display:inline-block;font-family:sans-serif;color:#242824;text-decoration:none">
  <img src="${safe(input.qrUrl)}" width="160" height="160" alt="${safe(copy.scan)}" />
  <span style="display:block;margin-top:8px;font-weight:700">${safe(copy.bannerTitle)}</span>
  <span style="display:block;color:#203D32">${safe(input.propertyName)}</span>
</a>`;
}

export { PIECE_PLACEMENT };
