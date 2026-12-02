"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";

export function CartView() {
  const t = useTranslations("cart");
  const locale = useLocale();
  const cart = useCart();

  if (!cart.ready) return <p className="text-sm text-ink/60">{t("loading")}</p>;
  if (cart.lines.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-foam px-6 py-16 text-center">
        <p className="font-serif text-3xl">{t("emptyTitle")}</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink/70">{t("empty")}</p>
        <Button asChild className="mt-6">
          <Link href="/adventures">{t("browse")}</Link>
        </Button>
      </div>
    );
  }

  const total = cart.lines.reduce((sum, line) => sum + line.priceGrossBeCents * line.qty, 0);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <ul className="divide-y divide-line rounded-3xl border border-line bg-foam">
        {cart.lines.map((line) => (
          <li key={line.slug} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="font-serif text-2xl leading-tight">{line.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/50">
                {t("files")} · {line.fileLocale.toUpperCase()}
              </p>
            </div>
            <label className="text-sm">
              <span className="mr-2 text-ink/60">{t("qty")}</span>
              <select
                className="h-10 rounded-xl border border-line bg-paper px-2"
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
            <button className="text-sm text-stamp underline-offset-4 hover:underline" onClick={() => cart.remove(line.slug)}>
              {t("remove")}
            </button>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-3xl border border-line bg-ink p-6 text-foam">
        <p className="text-xs uppercase tracking-[0.16em] text-brass">{t("estimate")}</p>
        <p className="mt-3 font-serif text-4xl">{formatMoney(total, locale)}</p>
        <p className="mt-2 text-sm text-foam/70">{t("note")}</p>
        <Button asChild variant="brass" size="lg" className="mt-6 w-full">
          <Link href="/checkout">{t("checkout")}</Link>
        </Button>
      </aside>
    </div>
  );
}
