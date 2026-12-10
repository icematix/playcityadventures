"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { countryName, formatMoney } from "@/lib/money";
import { CHECKOUT_COUNTRIES } from "@/lib/vat";
import { useCart } from "./cart-provider";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

type Quote = {
  netCents: number;
  vatCents: number;
  grossCents: number;
  rateBps: number;
  treatment: "standard" | "reverse_charge" | "non_eu";
  vatFormatRecognised: boolean;
  vatNumber: string;
};

export function CheckoutForm({ cancelled, simulate }: { cancelled?: boolean; simulate?: boolean }) {
  const t = useTranslations("checkout");
  const locale = useLocale();
  const router = useRouter();
  const cart = useCart();
  const [email, setEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [countryCode, setCountryCode] = useState(locale === "de" ? "DE" : locale === "fr" ? "FR" : locale === "en" ? "BE" : "BE");
  const [companyName, setCompanyName] = useState("");
  const [vatNumber, setVatNumber] = useState("");
  const [consent, setConsent] = useState(false);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!cart.ready || cart.lines.length === 0) return;
    const handle = setTimeout(() => {
      void fetch("/api/checkout/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          countryCode,
          vatNumber,
          lines: cart.lines.map((line) => ({
            slug: line.slug,
            fileLocale: line.fileLocale,
            qty: line.qty,
          })),
        }),
      })
        .then((response) => response.json())
        .then((body) => {
          if (body.quote) setQuote(body.quote);
        })
        .catch(() => undefined);
    }, 250);
    return () => clearTimeout(handle);
  }, [cart.ready, cart.lines, countryCode, vatNumber, locale]);

  if (!cart.ready) return <p className="text-sm text-ink/60">{t("loading")}</p>;
  if (cart.lines.length === 0) return <p>{t("empty")}</p>;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          email,
          buyerName,
          countryCode,
          companyName,
          vatNumber,
          withdrawalConsent: consent,
          lines: cart.lines.map((line) => ({
            slug: line.slug,
            fileLocale: line.fileLocale,
            qty: line.qty,
          })),
        }),
      });
      const body = await response.json();
      if (!response.ok) {
        setError(t(`errors.${body.error || "generic"}` as "errors.generic"));
        setPending(false);
        return;
      }
      cart.clear();
      if (body.mode === "stripe" && body.url) {
        window.location.href = body.url;
        return;
      }
      router.push(`/checkout/simulate?order=${body.orderNumber}&n=${encodeURIComponent(body.paymentNonce)}`);
    } catch {
      setError(t("errors.generic"));
      setPending(false);
    }
  }

  const countries = [...CHECKOUT_COUNTRIES].sort((a, b) =>
    countryName(a, locale).localeCompare(countryName(b, locale)),
  );

  return (
    <form onSubmit={submit} className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-5 rounded-[1.75rem] border border-line bg-white/70 p-6 shadow-[var(--shadow-card)] sm:p-8">
        {cancelled ? <p className="rounded-xl bg-stamp/10 px-3 py-2 text-sm text-stamp">{t("cancelled")}</p> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">{t("name")}</Label>
            <Input id="name" required minLength={2} value={buyerName} onChange={(event) => setBuyerName(event.target.value)} autoComplete="name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t("email")}</Label>
            <Input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="country">{t("country")}</Label>
          <select
            id="country"
            className="h-12 w-full rounded-xl border border-line bg-white px-4 text-sm outline-none focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10"
            value={countryCode}
            onChange={(event) => setCountryCode(event.target.value)}
          >
            {countries.map((code) => (
              <option key={code} value={code}>
                {countryName(code, locale)}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="company">{t("company")}</Label>
            <Input id="company" value={companyName} onChange={(event) => setCompanyName(event.target.value)} autoComplete="organization" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vat">{t("vat")}</Label>
            <Input id="vat" value={vatNumber} onChange={(event) => setVatNumber(event.target.value)} autoComplete="off" spellCheck={false} />
          </div>
        </div>
        {quote && vatNumber && !quote.vatFormatRecognised && quote.treatment === "standard" ? (
          <p className="text-sm text-ink/70">{t("vatWarn")}</p>
        ) : null}
        <label className="flex items-start gap-3 text-sm leading-6">
          <Checkbox checked={consent} onCheckedChange={(value) => setConsent(value === true)} className="mt-0.5" />
          <span>{t("consent")}</span>
        </label>
        {error ? <p className="text-sm text-stamp">{error}</p> : null}
        <Button type="submit" size="lg" className="h-14 w-full rounded-full text-base shadow-[var(--shadow-lift)]" disabled={pending || !consent}>
          {pending ? t("sending") : quote ? t("pay", { amount: formatMoney(quote.grossCents, locale) }) : t("payPending")}
        </Button>
      </div>
      <aside className="h-fit rounded-[1.75rem] border border-line bg-sand p-6 sm:p-7 lg:sticky lg:top-24">
        <ul className="space-y-3 text-sm">
          {cart.lines.map((line) => (
            <li key={line.slug} className="flex justify-between gap-4">
              <span>
                {line.name}
                <span className="block text-xs uppercase tracking-wider text-ink/45">
                  {line.fileLocale} · × {line.qty}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {quote ? (
          <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt>{t("net")}</dt>
              <dd className="tabular-nums">{formatMoney(quote.netCents, locale)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>
                {t("vatLabel")}
                {quote.treatment === "standard" ? ` ${(quote.rateBps / 100).toLocaleString(locale)}%` : ""}
              </dt>
              <dd className="tabular-nums">{formatMoney(quote.vatCents, locale)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-serif text-2xl font-semibold">
              <dt>{t("total")}</dt>
              <dd className="tabular-nums">{formatMoney(quote.grossCents, locale)}</dd>
            </div>
          </dl>
        ) : null}
        <p className="mt-4 text-xs leading-5 text-ink/60">
          {quote?.treatment === "reverse_charge"
            ? t("reverse")
            : quote?.treatment === "non_eu"
              ? t("nonEu")
              : t("standardNote")}
        </p>
        {simulate ? <p className="mt-3 text-xs leading-5 text-ink/60">{t("modeNote")}</p> : null}
      </aside>
    </form>
  );
}
