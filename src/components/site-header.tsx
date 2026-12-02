"use client";

import { Menu, ShoppingBag, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";

const locales = ["nl", "en", "fr", "de"] as const;

function Mark() {
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="#203D32" />
      <circle cx="18" cy="18" r="11" fill="none" stroke="#E7BD79" strokeWidth="1.2" />
      <path d="M18 6.5 L20.2 16.2 L18 14.4 L15.8 16.2 Z" fill="#FAF9F5" />
      <path d="M18 29.5 L15.8 19.8 L18 21.6 L20.2 19.8 Z" fill="#E7BD79" />
      <circle cx="18" cy="18" r="1.6" fill="#FAF9F5" />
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
    ["/destinations", t("destinations")],
    ["/adventures?kind=kids", t("kids")],
    ["/adventures?kind=adult", t("adults")],
    ["/adventures?kind=bundle", t("families")],
    ["/indoor", t("indoor")],
    ["/how-it-works", t("how")],
    ["/partners", t("hosts")],
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Mark />
          <span className="leading-tight">
            <span className="block font-serif text-lg tracking-tight">City Adventures</span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-ink/55">SmartFormKit</span>
          </span>
        </Link>
        <nav className="hidden min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-[13px] lg:flex">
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
          <CurrencySwitch />
          <Button asChild variant="outline" size="sm">
            <Link href="/cart" aria-label={t("cart")}>
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{t("cart")}</span>
              <span className="tabular-nums">{count}</span>
            </Link>
          </Button>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line bg-paper px-4 py-4 lg:hidden">
          <CurrencySwitch className="mb-3 flex" />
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
              {t("myAdventures")}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function CurrencySwitch({ className = "hidden items-center sm:flex" }: { className?: string }) {
  const [current, setCurrent] = useState("EUR");
  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )ca_cur=([A-Z]{3})/);
    if (match?.[1] === "USD" || match?.[1] === "GBP" || match?.[1] === "EUR") setCurrent(match[1]);
  }, []);
  return (
    <div className={`${className} w-fit rounded-xl border border-line bg-foam p-0.5`} aria-label="Currency">
      {(["EUR", "USD", "GBP"] as const).map((code) => (
        <button
          key={code}
          type="button"
          className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${current === code ? "bg-ink text-foam" : "text-ink/60"}`}
          onClick={() => {
            document.cookie = `ca_cur=${code};path=/;max-age=31536000;samesite=lax`;
            setCurrent(code);
            window.location.reload();
          }}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
