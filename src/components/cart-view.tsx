"use client";

import { ArrowRight, Lock, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { productCovers, smallSrc } from "@/content/previews";
import { formatMoney } from "@/lib/money";
import { cartLineKey, useCart } from "./cart-provider";
import { ageGroupLabel, gameLocaleLabel } from "@/lib/locales";
import { RouteArt } from "./route-art";
import { Button } from "./ui/button";

export function CartView() {
  const t = useTranslations("cart");
  const locale = useLocale();
  const cart = useCart();
  const checkoutRef = useRef<HTMLAnchorElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const hasLines = cart.ready && cart.lines.length > 0;

  useEffect(() => {
    const node = checkoutRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting && entry.boundingClientRect.top > 0));
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasLines]);

  if (!cart.ready) return <p className="text-sm text-ink/65">{t("loading")}</p>;
  if (cart.lines.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-line bg-sand/60 px-6 py-20 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-sea shadow-[var(--shadow-card)]">
          <ShoppingBag className="h-7 w-7" aria-hidden />
        </span>
        <p className="mt-6 font-serif text-3xl font-semibold tracking-tight">{t("emptyTitle")}</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/65">{t("empty")}</p>
        <Button asChild size="lg" className="mt-8 rounded-full px-7">
          <Link href="/adventures">
            {t("browse")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>
    );
  }

  const total = cart.lines.reduce((sum, line) => sum + line.priceGrossBeCents * line.qty, 0);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <ul className="divide-y divide-line overflow-hidden rounded-[1.75rem] border border-line bg-white/70 shadow-[var(--shadow-card)]">
        {cart.lines.map((line) => {
          const kind = line.slug.endsWith("-kids") ? "kids" : line.slug.endsWith("-adult") ? "adult" : "bundle";
          const cover = productCovers(line.slug.replace(/-(kids|adult|bundle)$/, ""), kind, line.fileLocale)[0];
          return (
            <li key={cartLineKey(line.slug, line.ageGroup)} className="flex gap-3 p-3.5 sm:items-center sm:gap-4 sm:p-5">
              <Link
                href={`/adventures/${line.slug}`}
                className="relative block h-[4.5rem] w-[3.25rem] shrink-0 overflow-hidden rounded-lg border border-line bg-sand sm:h-24 sm:w-[4.25rem]"
              >
                {cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={smallSrc(cover.src)} alt="" width={360} height={509} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                ) : (
                  <RouteArt seed={line.slug} variant={kind} showNumbers={false} className="h-full w-full" />
                )}
              </Link>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 font-serif text-base font-semibold leading-snug sm:text-xl">{line.name}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-ink/65">
                  {t("files")} · {gameLocaleLabel(line.fileLocale)}{line.ageGroup ? ` · ${ageGroupLabel(line.ageGroup, locale) ?? line.ageGroup}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <p className="font-medium tabular-nums">{formatMoney(line.priceGrossBeCents * line.qty, locale)}</p>
                <div className="flex items-center gap-1">
                  <label className="flex items-center text-sm">
                    <span className="sr-only">{t("qty")}</span>
                    <select
                      className="h-11 rounded-xl border border-line bg-white px-2.5 text-base"
                      value={line.qty}
                      onChange={(event) => cart.setQty(line.slug, Number(event.target.value), line.ageGroup)}
                    >
                      {[1, 2, 3].map((qty) => (
                        <option key={qty} value={qty}>
                          × {qty}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink/65 transition hover:bg-stamp/10 hover:text-stamp"
                    onClick={() => cart.remove(line.slug, line.ageGroup)}
                    aria-label={t("remove")}
                    title={t("remove")}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <aside className="grain h-fit overflow-hidden rounded-[1.75rem] bg-sea-night p-6 text-paper sm:p-7 shadow-[var(--shadow-lift)] lg:sticky lg:top-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">{t("estimate")}</p>
        <p className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:mt-3 sm:text-5xl">{formatMoney(total, locale)}</p>
        <p className="mt-3 text-sm leading-6 text-paper/65">{t("note")}</p>
        <Button asChild variant="brass" size="lg" className="mt-5 h-14 sm:mt-7 w-full rounded-full text-base">
          <Link href="/checkout" ref={checkoutRef}>
            <Lock className="h-4 w-4" aria-hidden />
            {t("checkout")}
          </Link>
        </Button>
      </aside>
      {/* Phone: total and checkout stay at hand while the summary button is off screen. */}
      {offscreen ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-5 py-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
            <p className="font-serif text-xl font-semibold text-sea-night">{formatMoney(total, locale)}</p>
            <Link href="/checkout" className="inline-flex h-12 items-center gap-2 rounded-full bg-sea px-6 text-sm font-semibold text-paper">
              <Lock className="h-4 w-4" aria-hidden />
              {t("checkout")}
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
