"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";

const locales = ["nl", "en", "fr", "de", "es", "it"] as const;

export function AddToCart({
  slug,
  name,
  priceGrossBeCents,
  defaultLocale,
  fileLocales,
}: {
  slug: string;
  name: string;
  priceGrossBeCents: number;
  defaultLocale: string;
  fileLocales: string[];
}) {
  const t = useTranslations("product");
  const cart = useCart();
  const choices = (fileLocales.length ? fileLocales : ["en"]).filter((code) =>
    locales.includes(code as (typeof locales)[number]),
  );
  const [fileLocale, setFileLocale] = useState(
    choices.includes(defaultLocale) ? defaultLocale : choices[0],
  );
  const [added, setAdded] = useState(false);

  return (
    <div>
      <p className="text-sm font-semibold text-sea-night">{t("fileLanguage")}</p>
      <div className={`mt-2.5 grid gap-2 ${choices.length > 4 ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-4"}`}>
        {choices.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              setFileLocale(code);
              setAdded(false);
            }}
            aria-pressed={fileLocale === code}
            className={`min-h-11 rounded-xl border px-2 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
              fileLocale === code ? "border-sea bg-sea text-paper" : "border-line bg-paper hover:border-sea/40"
            }`}
          >
            {code}
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-xs leading-5 text-ink/65">{t("fileNote")}</p>
      <Button
        className="mt-5 h-14 w-full rounded-full text-base shadow-[var(--shadow-lift)]"
        size="lg"
        onClick={() => {
          cart.add({ slug, fileLocale, qty: 1, name, priceGrossBeCents });
          setAdded(true);
        }}
      >
        {added ? <Check className="h-5 w-5" aria-hidden /> : <ShoppingBag className="h-5 w-5" aria-hidden />}
        {added ? t("inCart") : t("add")}
      </Button>
      <p className="sr-only" aria-live="polite">
        {added ? t("inCart") : ""}
      </p>
      {added ? (
        <Link
          href="/cart"
          className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-sea text-sm font-semibold text-sea transition hover:bg-sea hover:text-paper"
        >
          {t("viewCart")}
        </Link>
      ) : null}
    </div>
  );
}
