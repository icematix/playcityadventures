"use client";

import { ArrowRight, Lock, ShoppingBag, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { useCart } from "./cart-provider";
import { RouteArt } from "./route-art";
import { Button } from "./ui/button";

export function CartView() {
  const t = useTranslations("cart");
  const locale = useLocale();
  const cart = useCart();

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
        {cart.lines.map((line) => (
          <li key={line.slug} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <Link href={`/adventures/${line.slug}`} className="block h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-line">
              <RouteArt
                seed={line.slug}
                variant={line.slug.endsWith("-kids") ? "kids" : line.slug.endsWith("-adult") ? "adult" : "bundle"}
                showNumbers={false}
                className="h-full w-full"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="font-serif text-xl font-semibold leading-tight">{line.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/65">
                {t("files")} · {line.fileLocale.toUpperCase()}
              </p>
            </div>
            <label className="text-sm">
              <span className="mr-2 text-ink/65">{t("qty")}</span>
              <select
                className="h-10 rounded-xl border border-line bg-white px-3"
                value={line.qty}
                onChange={(event) => cart.setQty(line.slug, Number(event.target.value))}
              >
                {[1, 2, 3].map((qty) => (
                  <option key={qty} value={qty}>
                    {qty}
                  </option>
                ))}
              </select>
            </label>
            <p className="w-28 text-right font-medium tabular-nums">
              {formatMoney(line.priceGrossBeCents * line.qty, locale)}
            </p>
            <button
              className="inline-flex h-10 w-10 items-center justify-center self-end rounded-full text-ink/65 transition hover:bg-stamp/10 hover:text-stamp sm:self-auto"
              onClick={() => cart.remove(line.slug)}
              aria-label={t("remove")}
              title={t("remove")}
            >
              <Trash2 className="h-4 w-4" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <aside className="grain h-fit overflow-hidden rounded-[1.75rem] bg-sea-night p-7 text-paper shadow-[var(--shadow-lift)] lg:sticky lg:top-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">{t("estimate")}</p>
        <p className="mt-3 font-serif text-5xl font-semibold tracking-tight">{formatMoney(total, locale)}</p>
        <p className="mt-3 text-sm leading-6 text-paper/65">{t("note")}</p>
        <Button asChild variant="brass" size="lg" className="mt-7 h-14 w-full rounded-full text-base">
          <Link href="/checkout">
            <Lock className="h-4 w-4" aria-hidden />
            {t("checkout")}
          </Link>
        </Button>
      </aside>
    </div>
  );
}
