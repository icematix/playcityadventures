"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AGE_GROUPS, GAME_LANGUAGE_META, GAME_LOCALES, isGameLocale, type AgeGroup } from "@/lib/locales";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";

export function AddToCart({
  slug,
  name,
  priceGrossBeCents,
  defaultLocale,
  fileLocales,
  ageSelectable = false,
}: {
  slug: string;
  name: string;
  priceGrossBeCents: number;
  defaultLocale: string;
  fileLocales: string[];
  ageSelectable?: boolean;
}) {
  const t = useTranslations("product");
  const cart = useCart();
  const choices = (fileLocales.length ? fileLocales : ["en"]).filter((code) =>
    GAME_LOCALES.includes(code as (typeof GAME_LOCALES)[number]),
  );
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("6-8");
  const [fileLocale, setFileLocale] = useState(
    choices.includes(defaultLocale) ? defaultLocale : choices[0],
  );
  const [added, setAdded] = useState(false);
  const useRichLanguageGrid = ageSelectable || choices.length > 6;

  return (
    <div>
      {ageSelectable ? (
        <div className="mb-5">
          <p className="text-sm font-semibold text-sea-night">{t("chooseAge")}</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5" role="group" aria-label={t("chooseAge")}>
            {AGE_GROUPS.map((band) => {
              const selected = ageGroup === band;
              return (
                <button
                  key={band}
                  type="button"
                  data-age-group={band}
                  onClick={() => {
                    setAgeGroup(band);
                    setAdded(false);
                  }}
                  aria-pressed={selected}
                  className={`min-h-14 rounded-xl border px-3 py-2.5 text-left transition ${
                    selected
                      ? "border-sea bg-sea text-paper shadow-sm"
                      : "border-line bg-paper text-sea-night hover:border-sea/40"
                  }`}
                >
                  <span className="block text-sm font-semibold">
                    {band === "6-8" ? t("age68") : t("age912")}
                  </span>
                  <span className={`mt-0.5 block text-[11px] ${selected ? "text-paper/80" : "text-ink/60"}`}>
                    {band === "6-8" ? t("age68Hint") : t("age912Hint")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="text-sm font-semibold text-sea-night">
        {useRichLanguageGrid ? t("chooseGameLanguage") : t("fileLanguage")}
      </p>
      {useRichLanguageGrid ? (
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label={t("chooseGameLanguage")}>
          {choices.map((code, index) => {
            const meta = isGameLocale(code) ? GAME_LANGUAGE_META[code] : null;
            const selected = fileLocale === code;
            const fullRow = choices.length % 2 === 1 && index === choices.length - 1;
            return (
              <button
                key={code}
                type="button"
                data-game-locale={code}
                onClick={() => {
                  setFileLocale(code);
                  setAdded(false);
                }}
                aria-pressed={selected}
                className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  fullRow ? "sm:col-span-2 " : ""
                }${
                  selected ? "border-sea bg-sea text-paper shadow-sm" : "border-line bg-paper text-sea-night hover:border-sea/40"
                }`}
              >
                {meta ? (
                  <span aria-hidden className="text-sm leading-none">
                    {meta.flag}
                  </span>
                ) : null}
                <span className="truncate">{meta ? meta.label : code.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      ) : (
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
      )}
      <p className="mt-2.5 text-xs leading-5 text-ink/65">
        {ageSelectable ? t("ageFormatNote") : t("fileNote")}
      </p>
      <Button
        className="mt-5 h-14 w-full rounded-full text-base shadow-[var(--shadow-lift)]"
        size="lg"
        onClick={() => {
          cart.add({
            slug,
            fileLocale,
            ...(ageSelectable ? { ageGroup } : {}),
            qty: 1,
            name,
            priceGrossBeCents,
          });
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
