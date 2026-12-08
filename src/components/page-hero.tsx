import { RouteArt } from "./route-art";

export function PageHero({
  eyebrow,
  title,
  lead,
  seed,
  children,
  tone = "light",
}: {
  eyebrow?: React.ReactNode;
  title: string;
  lead?: string;
  seed: string;
  children?: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={`grain relative overflow-hidden border-b ${dark ? "border-sea-night bg-sea-night text-paper" : "border-line bg-sand"}`}>
      <RouteArt
        seed={seed}
        stops={10}
        variant={dark ? "adult" : "city"}
        showNumbers={false}
        band={[40, 260]}
        className="absolute inset-y-0 right-0 hidden h-full w-[55%] opacity-80 [mask-image:linear-gradient(to_right,transparent,black_45%)] md:block"
      />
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
