/**
 * Partner kit images, laid out for satori. Runs in the partner's browser: the Worker's CPU budget is too small to
 * rasterise images, so the server never draws these. Everything here is pure: inputs in, element tree out.
 */
import { ASSET_SIZE, KIT, fillKit, type KitAsset } from "@/content/kit";
import type { Locale } from "@/lib/locales";

export const KIT_COLORS = {
  night: "#10241D",
  sea: "#203D32",
  paper: "#FAF9F5",
  foam: "#EEE7D8",
  brass: "#E7BD79",
  stamp: "#BF7055",
};
const C = KIT_COLORS;

export function seedOf(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A dashed trail with stops on a faint street grid. Decorative, not a map. */
export function routeSvg(width: number, height: number, seed: number): string {
  let a = seed;
  const rand = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const points: [number, number][] = [];
  const steps = 7;
  for (let i = 0; i <= steps; i++) {
    const x = width * (0.08 + (0.84 * i) / steps) + (rand() - 0.5) * width * 0.06;
    const y = height * (0.2 + rand() * 0.6);
    points.push([Math.round(x), Math.round(y)]);
  }
  const path = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const grid: string[] = [];
  const cell = Math.round(Math.min(width, height) / 9);
  for (let x = cell; x < width; x += cell) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${height}"/>`);
  for (let y = cell; y < height; y += cell) grid.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}"/>`);
  const stops = points
    .map(([x, y], i) =>
      i === points.length - 1
        ? `<circle cx="${x}" cy="${y}" r="${cell * 0.22}" fill="${C.stamp}"/>`
        : `<circle cx="${x}" cy="${y}" r="${cell * 0.13}" fill="${C.night}" stroke="${C.brass}" stroke-width="${cell * 0.05}"/>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g stroke="rgba(250,249,245,0.06)" stroke-width="2">${grid.join("")}</g><path d="${path}" fill="none" stroke="${C.brass}" stroke-opacity="0.55" stroke-width="${cell * 0.07}" stroke-dasharray="${cell * 0.25} ${cell * 0.2}" stroke-linecap="round" stroke-linejoin="round"/>${stops}</svg>`;
}

export function svgDataUri(svg: string): string {
  const bytes = new TextEncoder().encode(svg);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `data:image/svg+xml;base64,${btoa(binary)}`;
}

function Logo({ size }: { size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.5 }}>
      <div
        style={{
          width: size * 1.6,
          height: size * 1.6,
          borderRadius: size,
          border: `${Math.max(2, size * 0.12)}px solid ${C.brass}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: size * 0.42, height: size * 0.42, borderRadius: size, background: C.brass }} />
      </div>
      <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: size, color: C.paper, letterSpacing: -0.3 }}>
        City Adventures
      </div>
    </div>
  );
}

function QrBox({ src, size, label }: { src: string; size: number; label: string }) {
  const pad = Math.round(size * 0.09);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "#FFFFFF",
        borderRadius: Math.round(size * 0.1),
        padding: pad,
        paddingBottom: Math.round(pad * 0.8),
        boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={size} height={size} alt="" />
      <div
        style={{
          marginTop: Math.round(pad * 0.7),
          fontFamily: "Manrope",
          fontWeight: 800,
          fontSize: Math.round(size * 0.1),
          color: C.night,
          letterSpacing: -0.2,
        }}
      >
        {label}
      </div>
    </div>
  );
}

/** Two game covers, fanned like booklets on a table. Box size is width × height. */
function Covers({ covers, height }: { covers: string[]; height: number }) {
  const width = Math.round(height * (720 / 1018));
  const shadow = "0 24px 50px rgba(0,0,0,0.5)";
  if (covers.length === 0) return null;
  if (covers.length === 1) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={covers[0]} width={width} height={height} alt="" style={{ borderRadius: 6, boxShadow: shadow, transform: "rotate(-4deg)" }} />
    );
  }
  const boxW = Math.round(width * 1.62);
  const boxH = Math.round(height * 1.1);
  return (
    <div style={{ display: "flex", position: "relative", width: boxW, height: boxH }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={covers[0]}
        width={width}
        height={height}
        alt=""
        style={{ position: "absolute", left: 0, top: Math.round(height * 0.02), borderRadius: 6, boxShadow: shadow, transform: "rotate(-7deg)" }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={covers[1]}
        width={width}
        height={height}
        alt=""
        style={{ position: "absolute", left: boxW - width, top: Math.round(height * 0.08), borderRadius: 6, boxShadow: shadow, transform: "rotate(6deg)" }}
      />
    </div>
  );
}

export type KitDesignInput = {
  asset: KitAsset;
  locale: Locale;
  venue: string;
  city: string;
  /** Data URI of the QR code (SVG or PNG). */
  qr: string;
  /** Data URIs of the game covers, kids first. */
  covers: string[];
};

export function kitDesign(input: KitDesignInput) {
  const { width, height } = ASSET_SIZE[input.asset];
  const copy = KIT[input.locale];
  const venue = input.venue.length > 34 ? `${input.venue.slice(0, 33).trimEnd()}…` : input.venue;
  const eyebrow = fillKit(copy.eyebrow, { venue, city: input.city });
  const route = svgDataUri(routeSvg(width, height, seedOf(`${input.venue}-${input.asset}`)));
  const covers = input.covers.slice(0, 2);
  const background = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={route} width={width} height={height} alt="" style={{ position: "absolute", left: 0, top: 0, opacity: width > height ? 0.7 : 0.35 }} />
  );

  if (width > height) {
    const isEmail = input.asset === "email-banner";
    const unit = height / 100;
    const qrSize = Math.round(height * (isEmail ? 0.5 : 0.25));
    const coverH = Math.round(height * (isEmail ? 0.74 : 0.56));
    return {
      width,
      height,
      element: (
        <div style={{ display: "flex", width, height, background: C.night, position: "relative" }}>
          {background}
          <div
            style={{
              display: "flex",
              position: "absolute",
              left: 0,
              top: 0,
              width: width * 0.62,
              height,
              background: `linear-gradient(90deg, ${C.night} 75%, rgba(16,36,29,0))`,
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: width * (isEmail ? 0.5 : 0.53),
              height,
              padding: `${unit * (isEmail ? 9 : 8)}px 0 ${unit * (isEmail ? 9 : 8)}px ${width * 0.05}px`,
              position: "relative",
            }}
          >
            <Logo size={Math.round(unit * (isEmail ? 5.5 : 4.2))} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontFamily: "Inter",
                  fontWeight: 600,
                  fontSize: Math.round(unit * (isEmail ? 4.4 : 3.4)),
                  color: C.brass,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                }}
              >
                {eyebrow}
              </div>
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: Math.round(unit * (isEmail ? 12 : 10.5)),
                  lineHeight: 1.05,
                  color: C.paper,
                  marginTop: unit * 2.2,
                  letterSpacing: -1.5,
                }}
              >
                {copy.headline}
              </div>
              {isEmail ? null : (
                <div
                  style={{
                    fontFamily: "Inter",
                    fontWeight: 400,
                    fontSize: Math.round(unit * 4),
                    lineHeight: 1.4,
                    color: "rgba(250,249,245,0.82)",
                    marginTop: unit * 3,
                  }}
                >
                  {copy.sub}
                </div>
              )}
            </div>
            <div style={{ display: "flex", fontFamily: "Inter", fontWeight: 600, fontSize: Math.round(unit * (isEmail ? 4.4 : 3.4)), color: C.foam }}>
              {copy.facts}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              position: "absolute",
              left: width * (isEmail ? 0.53 : 0.585),
              top: 0,
              height,
              alignItems: "center",
            }}
          >
            <Covers covers={covers} height={coverH} />
          </div>
          <div
            style={{
              display: "flex",
              position: "absolute",
              right: width * 0.035,
              ...(isEmail ? { top: 0, height, alignItems: "center" } : { bottom: height * 0.06 }),
            }}
          >
            <QrBox src={input.qr} size={qrSize} label={copy.scan} />
          </div>
        </div>
      ),
    };
  }

  const layout = {
    "social-post": { head: 7.2, sub: false, pad: 6, coverH: 0.34, qr: 0.27, stack: false },
    "qr-card": { head: 6.8, sub: false, pad: 7, coverH: 0.3, qr: 0.36, stack: false },
    "social-story": { head: 9.4, sub: true, pad: 9, coverH: 0.22, qr: 0.32, stack: true },
  }[input.asset as "social-post" | "qr-card" | "social-story"];
  const unit = width / 100;
  const qrSize = Math.round(width * layout.qr);
  const coverH = Math.round(height * layout.coverH);
  const visual = layout.stack ? (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: unit * 6 }}>
      <Covers covers={covers} height={coverH} />
      <QrBox src={input.qr} size={qrSize} label={copy.scan} />
    </div>
  ) : (
    <div style={{ display: "flex", alignItems: "center", gap: unit * 5 }}>
      <Covers covers={covers} height={coverH} />
      <QrBox src={input.qr} size={qrSize} label={copy.scan} />
    </div>
  );
  return {
    width,
    height,
    element: (
      <div style={{ display: "flex", flexDirection: "column", width, height, background: C.night, position: "relative" }}>
        {background}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            position: "absolute",
            left: unit * 7,
            top: unit * layout.pad,
            width: width - unit * 14,
            height: height - unit * layout.pad * 2,
          }}
        >
          <Logo size={Math.round(unit * 4)} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: "100%" }}>
            <div
              style={{
                fontFamily: "Inter",
                fontWeight: 600,
                fontSize: Math.round(unit * 3),
                color: C.brass,
                textTransform: "uppercase",
                letterSpacing: 3,
                textAlign: "center",
                width: "100%",
                justifyContent: "center",
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: Math.round(unit * layout.head),
                lineHeight: 1.04,
                color: C.paper,
                marginTop: unit * 2.2,
                letterSpacing: -2,
                textAlign: "center",
                width: "100%",
                justifyContent: "center",
              }}
            >
              {copy.headline}
            </div>
            {layout.sub ? (
              <div
                style={{
                  fontFamily: "Inter",
                  fontWeight: 400,
                  fontSize: Math.round(unit * 3.4),
                  lineHeight: 1.45,
                  color: "rgba(250,249,245,0.82)",
                  marginTop: unit * 2.8,
                  maxWidth: width * 0.8,
                  textAlign: "center",
                }}
              >
                {copy.sub}
              </div>
            ) : null}
          </div>
          {visual}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: Math.round(unit * 3.2), color: C.foam }}>{copy.facts}</div>
            <div style={{ fontFamily: "Inter", fontWeight: 400, fontSize: Math.round(unit * 2.6), color: "rgba(250,249,245,0.6)", marginTop: unit * 1.2 }}>
              playcityadventures.com
            </div>
          </div>
        </div>
      </div>
    ),
  };
}

function fontData(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

/** Fonts for satori, decoded once. The font module is large, so it is only loaded where images are drawn. */
export async function kitFonts() {
  const { inter400, inter600, manrope700, manrope800 } = await import("@/lib/og-fonts");
  return [
    { name: "Manrope", data: fontData(manrope700), weight: 700 as const, style: "normal" as const },
    { name: "Manrope", data: fontData(manrope800), weight: 800 as const, style: "normal" as const },
    { name: "Inter", data: fontData(inter400), weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: fontData(inter600), weight: 600 as const, style: "normal" as const },
  ];
}
