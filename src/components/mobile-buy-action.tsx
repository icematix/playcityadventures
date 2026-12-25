"use client";

import { ShoppingBag } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useCart } from "./cart-provider";

/** The button in the phone buy bar: jumps to the buy box, or goes to the cart once this game is in it. */
export function MobileBuyAction({ slug, addLabel, cartLabel }: { slug: string; addLabel: string; cartLabel: string }) {
  const cart = useCart();
  const inCart = cart.ready && cart.lines.some((line) => line.slug === slug);
  const className = "inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-6 text-sm font-semibold";
  if (inCart) {
    return (
      <Link href="/cart" className={`${className} bg-sea-night text-paper`}>
        <ShoppingBag className="h-4 w-4" aria-hidden />
        {cartLabel}
        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brass px-1 text-[11px] text-sea-night">{cart.count}</span>
      </Link>
    );
  }
  return (
    <a href="#buy" className={`${className} bg-sea text-paper`}>
      {addLabel}
    </a>
  );
}
