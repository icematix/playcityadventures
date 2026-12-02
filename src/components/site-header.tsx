"use client";

import { Menu, ShoppingBag, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";

const locales = ["nl", "en", "fr", "de"] as const;

function Mark() {
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="#1a5c57" />
      <circle cx="18" cy="18" r="11" fill="none" stroke="#e6d7b4" strokeWidth="1.2" />
      <path d="M18 6.5 L20.2 16.2 L18 14.4 L15.8 16.2 Z" fill="#f3efe6" />
      <path d="M18 29.5 L15.8 19.8 L18 21.6 L20.2 19.8 Z" fill="#a68546" />
      <circle cx="18" cy="18" r="1.6" fill="#f3efe6" />
    </svg>
  );
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const links = [
    ["/adventures", t("adventures")],
    ["/how-it-works", t("how")],
    ["/partners", t("partners")],
    ["/about", t("about")],
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Mark />
          <span className="leading-tight">
            <span className="block font-serif text-lg tracking-tight">City Adventures</span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-ink/55">SmartFormKit</span>
          </span>
        </Link>
        <nav className="ml-6 hidden items-center gap-5 text-sm md:flex">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? "text-sea-deep" : "text-ink/75 hover:text-ink"}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center rounded-full border border-line bg-foam p-0.5 sm:flex" aria-label={t("language")}>
            {locales.map((code) => (
              <Link
                key={code}
                href={pathname}
                locale={code}
                className={`rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                  code === locale ? "bg-ink text-foam" : "text-ink/60 hover:text-ink"
                }`}
                hrefLang={code}
              >
                {code}
              </Link>
            ))}
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/cart" aria-label={t("cart")}>
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{t("cart")}</span>
              <span className="tabular-nums">{count}</span>
            </Link>
          </Button>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            aria-expanded={open}
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line px-4 py-4 md:hidden">
          <div className="mb-3 flex gap-2">
            {locales.map((code) => (
              <Link
                key={code}
                href={pathname}
                locale={code}
                onClick={() => setOpen(false)}
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                  code === locale ? "bg-ink text-foam" : "bg-foam text-ink"
                }`}
              >
                {code}
              </Link>
            ))}
          </div>
          <div className="grid gap-2 text-base">
            {links.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="py-1">
                {label}
              </Link>
            ))}
            <Link href="/orders/lookup" onClick={() => setOpen(false)} className="py-1">
              {t("orders")}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
