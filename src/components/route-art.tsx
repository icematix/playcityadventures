"use client";

/**
 * Abstract route artwork, drawn from the product's own data (stop count and slug).
 * It is a stylised trail on a street grid, not a picture of a real place.
 *
 * A client component on purpose: the page payload then carries only the props, not every
 * line and circle a second time next to the server-rendered SVG. The drawing is a pure
 * function of the props, so server and browser draw the same picture.
 */

type Variant = "kids" | "adult" | "bundle" | "city";

const palettes: Record<Variant, { bg: string; grid: string; water: string; route: string; stop: string; stopText: string; finish: string; block: string }> = {
  kids: {
    bg: "#EEE7D8",
    grid: "rgba(36,40,36,0.10)",
    water: "rgba(32,61,50,0.10)",
    route: "#BF7055",
    stop: "#FAF9F5",
    stopText: "#BF7055",
    finish: "#203D32",
    block: "rgba(231,189,121,0.28)",
  },
  adult: {
    bg: "#183229",
    grid: "rgba(250,249,245,0.08)",
    water: "rgba(250,249,245,0.05)",
    route: "#E7BD79",
    stop: "#183229",
    stopText: "#E7BD79",
    finish: "#BF7055",
    block: "rgba(250,249,245,0.04)",
  },
  bundle: {
    bg: "#203D32",
    grid: "rgba(250,249,245,0.09)",
    water: "rgba(231,189,121,0.08)",
    route: "#FAF9F5",
    stop: "#203D32",
    stopText: "#FAF9F5",
    finish: "#E7BD79",
    block: "rgba(231,189,121,0.10)",
  },
  city: {
    bg: "#F4EFE4",
    grid: "rgba(36,40,36,0.08)",
    water: "rgba(32,61,50,0.09)",
    route: "#203D32",
    stop: "#FAF9F5",
    stopText: "#203D32",
    finish: "#BF7055",
    block: "rgba(231,189,121,0.22)",
  },
};

function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
/** Whole units are enough for the background texture (a 400 x 300 viewbox). */
const r0 = (n: number) => Math.round(n);

export function RouteArt({
  seed,
  stops = 12,
  variant = "kids",
  className = "",
  showNumbers = true,
  label,
  band = [64, 236],
}: {
  seed: string;
  stops?: number;
  variant?: Variant;
  className?: string;
  showNumbers?: boolean;
  label?: string;
  /** Vertical range the route stays in, in a 300-high viewbox. */
  band?: [number, number];
}) {
  const W = 400;
  const H = 300;
  const p = palettes[variant];
  const rand = rng(hash(seed));
  const angle = r1(-18 + rand() * 36);

  // Street grid: two families of lines, slightly rotated.
  const streets: string[] = [];
  for (let x = -80; x < W + 80; x += 26 + rand() * 30) streets.push(`M${r0(x)} -60L${r0(x + (rand() - 0.5) * 40)} ${H + 60}`);
  for (let y = -40; y < H + 40; y += 24 + rand() * 28) streets.push(`M-80 ${r0(y)}L${W + 80} ${r0(y + (rand() - 0.5) * 40)}`);

  // A few filled blocks for texture.
  const blocks = Array.from({ length: 7 }, () => ({
    x: r0(rand() * W),
    y: r0(rand() * H),
    w: r0(18 + rand() * 40),
    h: r0(14 + rand() * 30),
  }));

  // Water: one soft curve across the map.
  const wy = 40 + rand() * (H - 80);
  const water = `M-20 ${r1(wy)} C ${r1(W * 0.3)} ${r1(wy - 70 + rand() * 140)}, ${r1(W * 0.65)} ${r1(wy - 70 + rand() * 140)}, ${W + 20} ${r1(wy - 30 + rand() * 60)}`;

  // Route points meander from the left to the right.
  const n = Math.max(4, Math.min(stops, 14));
  const pts: [number, number][] = [];
  const [top, bottom] = band;
  let y = top + 20 + rand() * Math.max(0, bottom - top - 40);
  for (let i = 0; i < n; i++) {
    const x = 46 + (i * (W - 92)) / (n - 1) + (rand() - 0.5) * 14;
    y = Math.max(top, Math.min(bottom, y + (rand() - 0.5) * 92));
    pts.push([r1(x), r1(y)]);
  }
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, yy] = pts[i];
    const mx = r1((px + x) / 2);
    d += ` C ${mx} ${py}, ${mx} ${yy}, ${x} ${yy}`;
  }
  const [fx, fy] = pts[pts.length - 1];
  const [sx, sy] = pts[0];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <rect width={W} height={H} fill={p.bg} />
      <g transform={`rotate(${angle} ${W / 2} ${H / 2})`}>
        <g fill={p.block}>
          {blocks.map((b, i) => (
            <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="3" />
          ))}
        </g>
        <path d={streets.join("")} stroke={p.grid} strokeWidth="1.2" fill="none" />
      </g>
      <path d={water} stroke={p.water} strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d={d} stroke={p.route} strokeOpacity="0.25" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d={d} stroke={p.route} strokeWidth="2.4" strokeDasharray="1 7" strokeLinecap="round" fill="none" />
      <g fill={p.stop} stroke={p.route} strokeWidth="2">
        {pts.slice(1, -1).map(([x, yy], i) => (
          <circle key={i} cx={x} cy={yy} r={showNumbers ? 9 : 5} />
        ))}
      </g>
      {showNumbers ? (
        <g textAnchor="middle" fontSize="9" fontWeight="700" fill={p.stopText} fontFamily="ui-sans-serif, system-ui">
          {pts.slice(1, -1).map(([x, yy], i) => (
            <text key={i} x={x} y={r1(yy + 3.2)}>
              {i + 2}
            </text>
          ))}
        </g>
      ) : null}
      <circle cx={sx} cy={sy} r="12" fill={p.route} />
      <circle cx={sx} cy={sy} r="5" fill={p.bg} />
      <g transform={`translate(${fx} ${fy})`}>
        <circle r="15" fill={p.finish} />
        <path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke={p.bg} strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
