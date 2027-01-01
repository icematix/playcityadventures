"use client";

import { Check, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Price } from "@/components/price";

export type CartGame = { slug: string; name: string; priceCents: number; fileLocale: string; chooseAge: boolean };

export function AddGame({ game, cartHref, gameHref, labels, className = "" }: { game: CartGame; cartHref: string; gameHref: string; labels: { add: string; cart: string; view: string }; className?: string }) {
  const cart = useCart();
  const inCart = cart.ready && cart.lines.some((line) => line.slug === game.slug);
  const base = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition ${className}`;
  if (inCart) {
    return (
      <Link href={cartHref} prefetch={false} className={`${base} bg-paper text-sea-night ring-1 ring-sea/30 hover:bg-foam`}>
        <Check className="h-4 w-4" aria-hidden />
        {labels.cart}
      </Link>
    );
  }
  // The buyer picks an age level on the game page; the order needs it.
  if (game.chooseAge) {
    return (
      <Link href={gameHref} prefetch={false} data-guide-product={game.slug} className={`${base} bg-brass text-sea-night hover:bg-[#f0cd92]`}>
        {labels.view}
      </Link>
    );
  }
  return (
    <button
      type="button"
      data-guide-product={game.slug}
      onClick={() => cart.add({ slug: game.slug, fileLocale: game.fileLocale, qty: 1, name: game.name, priceGrossBeCents: game.priceCents })}
      className={`${base} bg-brass text-sea-night hover:bg-[#f0cd92]`}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden />
      {labels.add}
    </button>
  );
}

/** Phones only: a slim bar that shows up once the opening has scrolled away, and leaves near the games and the footer. */
export function StickyGame({ game, gameHref, cartHref, labels }: { game: CartGame; gameHref: string; cartHref: string; labels: { view: string; cart: string } }) {
  const [visible, setVisible] = useState(false);
  const cart = useCart();
  const inCart = cart.ready && cart.lines.some((line) => line.slug === game.slug);
  useEffect(() => {
    const hidden = new Set<Element>();
    let past = false;
    const update = () => setVisible(past && hidden.size === 0);
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if ((entry.target as HTMLElement).dataset.guideHero !== undefined) past = !entry.isIntersecting;
        else if (entry.isIntersecting) hidden.add(entry.target);
        else hidden.delete(entry.target);
      }
      update();
    });
    document.querySelectorAll("[data-guide-hero],[data-guide-game],footer").forEach((node) => watcher.observe(node));
    return () => watcher.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur transition-transform duration-300 lg:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}
      inert={!visible}
    >
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <p className="min-w-0 text-sm leading-tight">
          <span className="block truncate font-semibold text-sea-night">{game.name}</span>
          <span className="text-ink/70">
            <Price cents={game.priceCents} />
          </span>
        </p>
        <Link
          href={inCart ? cartHref : gameHref}
          prefetch={false}
          data-guide-product={inCart ? undefined : game.slug}
          className="inline-flex h-11 shrink-0 items-center rounded-full bg-sea px-5 text-sm font-semibold text-paper"
        >
          {inCart ? labels.cart : labels.view}
        </Link>
      </div>
    </div>
  );
}
