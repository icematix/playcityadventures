import { RouteArt } from "./route-art";
import { heroArtProps } from "./hero-art";

export function PageHero({
  eyebrow,
  title,
  lead,
  seed,
  art,
  children,
  tone = "light",
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: string;
  seed: string;
  /** Replaces the default route artwork (the adventures filter draws its own). */
  art?: React.ReactNode;
  children?: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={`grain relative overflow-hidden border-b ${dark ? "border-sea-night bg-sea-night text-paper" : "border-line bg-sand"}`}>
      {art ?? <RouteArt seed={seed} {...heroArtProps(dark)} />}
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          {eyebrow ? (
            <div className={`text-xs font-semibold uppercase tracking-[0.22em] ${dark ? "text-brass" : "text-sea"}`}>{eyebrow}</div>
          ) : null}
          <h1 className={`mt-3 font-serif text-5xl font-semibold tracking-[-0.025em] sm:text-6xl ${dark ? "text-paper" : "text-sea-night"}`}>
            {title}
          </h1>
          {lead ? <p className={`mt-5 text-lg leading-8 ${dark ? "text-paper/75" : "text-ink/70"}`}>{lead}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}
