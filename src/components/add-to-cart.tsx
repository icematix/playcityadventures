"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";

const locales = ["nl", "en", "fr", "de"] as const;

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
    <div className="rounded-3xl border border-line bg-foam p-5">
      <p className="text-sm font-medium">{t("fileLanguage")}</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {choices.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => {
              setFileLocale(code);
              setAdded(false);
            }}
            className={`rounded-xl border px-2 py-2 text-xs font-semibold uppercase tracking-wider ${
              fileLocale === code ? "border-sea bg-sea text-foam" : "border-line bg-paper"
            }`}
          >
            {code}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-ink/60">{t("fileNote")}</p>
      <Button
        className="mt-4 w-full"
        size="lg"
        onClick={() => {
          cart.add({ slug, fileLocale, qty: 1, name, priceGrossBeCents });
          setAdded(true);
        }}
      >
        {t("add")}
      </Button>
      {added ? (
        <p className="mt-3 text-sm">
          {t("inCart")}{" "}
          <Link href="/cart" className="underline decoration-brass underline-offset-4">
            {t("viewCart")}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
