import Link from "next/link";
import type { ReactNode } from "react";
import { Price } from "@/components/price";
import { shopLocale, type GuideLocale } from "../locales";
import { paragraphs, parseInline } from "../text";

/** What the text needs to know to turn a link or price mark into something on the page. */
export type TextContext = {
  locale: GuideLocale;
  /** Published guides in this language: page key to path. */
  guides: ReadonlyMap<string, string>;
  prices: ReadonlyMap<string, number>;
};

/** The address behind a link mark, or null when it leads to a guide that is not online yet. */
export function linkHref(to: string, ctx: TextContext): string | null {
  if (to.startsWith("guide:")) return ctx.guides.get(to.slice(6)) ?? null;
  if (to.startsWith("/")) return `/${shopLocale(ctx.locale)}${to === "/" ? "" : to}`;
  return to;
}

export function Inline({ text, ctx }: { text: string; ctx: TextContext }) {
  const nodes: ReactNode[] = parseInline(text).map((part, i) => {
    if (part.kind === "bold") return <strong key={i} className="font-semibold text-ink">{part.text}</strong>;
    if (part.kind === "italic") return <em key={i}>{part.text}</em>;
    if (part.kind === "price") {
      const cents = ctx.prices.get(part.slug);
      return cents === undefined ? null : <Price key={i} cents={cents} />;
    }
    if (part.kind === "link") {
      const href = linkHref(part.to, ctx);
      if (!href) return part.text;
      const className = "font-medium text-sea underline decoration-brass decoration-2 underline-offset-4 hover:decoration-sea";
      const product = /^\/adventures\/([a-z0-9-]+)$/.exec(part.to)?.[1];
      if (/^https:/.test(href)) return <a key={i} href={href} target="_blank" rel="noopener" className={className}>{part.text}</a>;
      if (href.startsWith("#")) return <a key={i} href={href} className={className}>{part.text}</a>;
      return <Link key={i} href={href} prefetch={false} className={className} data-guide-product={product}>{part.text}</Link>;
    }
    return part.text;
  });
  return <>{nodes}</>;
}

export function Paragraphs({ text, ctx, className = "" }: { text: string; ctx: TextContext; className?: string }) {
  return (
    <div className={`space-y-4 text-[1.0625rem] leading-[1.75] text-ink/85 sm:text-lg sm:leading-[1.75] ${className}`}>
      {paragraphs(text).map((part, i) => (
        <p key={i}>
          <Inline text={part} ctx={ctx} />
        </p>
      ))}
    </div>
  );
}
