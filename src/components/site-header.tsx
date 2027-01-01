"use client";

import { ChevronDown, Globe, Menu, ShoppingBag, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { blogAlternatePath } from "@/lib/blog-nav";
import { useCart } from "./cart-provider";

const locales = ["nl", "en", "fr", "de", "es", "it"] as const;
const currencies = ["EUR", "USD", "GBP"] as const;

export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="#203D32" />
      <circle cx="18" cy="18" r="11" fill="none" stroke="#E7BD79" strokeWidth="1.2" />
      <path d="M18 6.5 L20.2 16.2 L18 14.4 L15.8 16.2 Z" fill="#FAF9F5" />
      <path d="M18 29.5 L15.8 19.8 L18 21.6 L20.2 19.8 Z" fill="#E7BD79" />
      <circle cx="18" cy="18" r="1.6" fill="#FAF9F5" />
    </svg>
  );
}

function useCurrency() {
  const [current, setCurrent] = useState("EUR");
  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )ca_cur=([A-Z]{3})/);
    if (match?.[1] === "USD" || match?.[1] === "GBP" || match?.[1] === "EUR") setCurrent(match[1]);
  }, []);
  const choose = (code: string) => {
    document.cookie = `ca_cur=${code};path=/;max-age=31536000;samesite=lax`;
    setCurrent(code);
    window.location.reload();
  };
  return [current, choose] as const;
}

export function SiteHeader({ guides = null }: { guides?: { href: string; menu: string } | null }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currency, setCurrency] = useCurrency();
  const settingsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) settingsRef.current.open = false;
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const links = [
    ["/destinations", t("destinations")],
    ["/adventures?kind=kids", t("kids")],
    ["/adventures?kind=adult", t("adults")],
    ["/adventures?kind=bundle", t("families")],
    ["/how-it-works", t("how")],
    ...(guides ? [[guides.href, guides.menu] as const] : []),
    ["/blog", t("blog")],
  ] as const;

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "border-b border-line/80 bg-paper/85 shadow-[0_8px_30px_-20px_rgba(36,40,36,0.35)] backdrop-blur-xl" : "border-b border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-8 xl:gap-4">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5 sm:shrink-0 sm:gap-3" onClick={() => setOpen(false)}>
          <Mark className="h-10 w-10 shrink-0" />
          <span className="min-w-0 leading-none">
            <span className="block font-serif text-lg font-bold tracking-tight text-sea-night">City Adventures</span>
            <span className="mt-1 block truncate text-[10px] font-medium uppercase tracking-[0.1em] text-ink/65 sm:tracking-[0.22em] xl:tracking-[0.1em]">Self-guided city games</span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center xl:flex" aria-label="Main">
          {links.map(([href, label]) => {
            const path = href.split("?")[0];
            const active = pathname === path || (path === "/blog" && pathname.startsWith("/blog/")) || (path === "/destinations" && pathname.startsWith("/destinations")) || (path === guides?.href && pathname.startsWith(`${path}/`));
            return (
              <Link
                key={href}
                href={href}
                className={`whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium transition ${
                  active ? "bg-sea/8 text-sea" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link
            href="/partners"
            className="hidden whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium text-ink/65 transition hover:text-ink xl:inline-flex"
          >
            {t("hosts")}
          </Link>

          <details ref={settingsRef} className="relative hidden sm:block">
            <summary
              className="flex h-11 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white/70 px-3 text-xs font-semibold uppercase tracking-wider text-ink/75 transition hover:border-ink/20"
              aria-label={t("settings")}
            >
              <Globe className="h-4 w-4" aria-hidden />
              {locale} · {currency}
              <ChevronDown className="h-3.5 w-3.5 opacity-60" aria-hidden />
            </summary>
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-lift)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/65">{t("language")}</p>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {locales.map((code) => (
                  <Link
                    key={code}
                    href={blogAlternatePath(pathname, code)}
                    locale={code}
                    hrefLang={code}
                    className={`rounded-lg py-2 text-center text-xs font-semibold uppercase ${
                      code === locale ? "bg-sea text-paper" : "bg-foam/70 text-ink/70 hover:bg-foam"
                    }`}
                  >
                    {code}
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/65">{t("currency")}</p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {currencies.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`rounded-lg py-2 text-xs font-semibold ${
                      code === currency ? "bg-sea text-paper" : "bg-foam/70 text-ink/70 hover:bg-foam"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </details>

          <Link
            href="/cart"
            aria-label={`${t("cart")} (${count})`}
            className="relative inline-flex h-11 items-center gap-2 rounded-full bg-sea px-4 text-sm font-medium text-paper transition hover:bg-sea-deep"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">{t("cart")}</span>
            {/* Always there, so the button keeps its width when the cart count arrives in the browser. */}
            <span
              className={`grid h-5 min-w-5 place-items-center rounded-full bg-brass px-1 text-[11px] font-bold tabular-nums text-sea-night ${count > 0 ? "" : "invisible"}`}
              aria-hidden={count > 0 ? undefined : true}
            >
              {count > 0 ? count : 0}
            </span>
          </Link>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 xl:hidden"
            aria-expanded={open}
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper px-5 pb-6 pt-2 shadow-[var(--shadow-lift)] xl:hidden">
          <nav className="grid" aria-label="Mobile">
            {[...links, ["/partners", t("hosts")] as const, ["/orders/lookup", t("myAdventures")] as const].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3.5 font-serif text-lg font-semibold text-sea-night"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-wrap gap-2">
            {locales.map((code) => (
              <Link
                key={code}
                href={blogAlternatePath(pathname, code)}
                locale={code}
                onClick={() => setOpen(false)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase ${
                  code === locale ? "bg-sea text-paper" : "bg-foam text-ink"
                }`}
              >
                {code}
              </Link>
            ))}
            <span className="mx-1 w-px bg-line" />
            {currencies.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  code === currency ? "bg-sea text-paper" : "bg-foam text-ink"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
