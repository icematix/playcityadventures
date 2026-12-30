"use client";

import { useEffect, useState } from "react";
import { Building2, ChevronDown, Gift, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { countryName, formatMoney } from "@/lib/money";
import { CHECKOUT_COUNTRIES } from "@/lib/vat";
import { hasMarketingConsent, readBrowserConsent } from "@/lib/cookie-consent";
import { ga4ValueFromCents, trackGa4BeginCheckout } from "@/lib/ga4";
import { centsToEur, trackMetaEvent } from "@/lib/meta-pixel";
import { readStoredUtm } from "@/lib/utm";
import { cartLineKey, useCart } from "./cart-provider";
import { ageGroupLabel, gameLocaleLabel } from "@/lib/locales";
import { useGa4MeasurementId } from "./google-analytics";
import { useMetaPixelId } from "./meta-pixel";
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
  const pixelId = useMetaPixelId();
  const ga4Id = useGa4MeasurementId();
  const [email, setEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [countryCode, setCountryCode] = useState(locale === "de" ? "DE" : locale === "fr" ? "FR" : locale === "es" ? "ES" : locale === "it" ? "IT" : "BE");
  const [companyName, setCompanyName] = useState("");
  const [vatNumber, setVatNumber] = useState("");
  const [business, setBusiness] = useState(false);
  const [consent, setConsent] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [giftName, setGiftName] = useState("");
  const [giftEmail, setGiftEmail] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [giftSendOn, setGiftSendOn] = useState("");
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
          ...(line.ageGroup ? { ageGroup: line.ageGroup } : {}),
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

  if (!cart.ready) return <p className="text-sm text-ink/65">{t("loading")}</p>;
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
          marketingConsent: hasMarketingConsent(readBrowserConsent()),
          utm: readStoredUtm(),
          gift: isGift
            ? { recipientName: giftName, recipientEmail: giftEmail, message: giftMessage, sendOn: giftSendOn || undefined }
            : null,
          lines: cart.lines.map((line) => ({
            slug: line.slug,
            fileLocale: line.fileLocale,
          ...(line.ageGroup ? { ageGroup: line.ageGroup } : {}),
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
      const value = centsToEur(quote?.grossCents ?? cart.lines.reduce((sum, line) => sum + line.priceGrossBeCents * line.qty, 0));
      trackMetaEvent(
        pixelId,
        "InitiateCheckout",
        {
          value,
          currency: "EUR",
          num_items: cart.lines.reduce((sum, line) => sum + line.qty, 0),
          content_ids: cart.lines.map((line) => line.slug),
          content_type: "product",
        },
      );
      trackGa4BeginCheckout(ga4Id, {
        currency: "EUR",
        value,
        items: cart.lines.map((line) => ({
          item_id: line.slug,
          item_name: line.name,
          price: ga4ValueFromCents(line.priceGrossBeCents),
          quantity: line.qty,
        })),
      });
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

  const today = new Date();
  const localDay = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const minDay = localDay(today);
  const maxDay = localDay(new Date(today.getFullYear() + 1, today.getMonth(), today.getDate() - 1));

  const countries = [...CHECKOUT_COUNTRIES].sort((a, b) =>
    countryName(a, locale).localeCompare(countryName(b, locale)),
  );

  const summary = (
    <>
        <ul className="space-y-3 text-sm">
          {cart.lines.map((line) => (
            <li key={cartLineKey(line.slug, line.ageGroup)} className="flex justify-between gap-4">
              <span>
                {line.name}
                <span className="block text-xs tracking-wider text-ink/65">
                  {gameLocaleLabel(line.fileLocale)}
                  {line.ageGroup ? ` · ${ageGroupLabel(line.ageGroup, locale) ?? line.ageGroup}` : ""} · × {line.qty}
                </span>
              </span>
            </li>
          ))}
        </ul>
        {isGift && giftName.trim() ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-sea-night">
            <Gift className="h-3.5 w-3.5 text-brass-deep" aria-hidden />
            {t("giftSummary", { name: giftName.trim() })}
          </p>
        ) : null}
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
        <p className="mt-4 text-xs leading-5 text-ink/65">
          {quote?.treatment === "reverse_charge"
            ? t("reverse")
            : quote?.treatment === "non_eu"
              ? t("nonEu")
              : t("standardNote")}
        </p>
        {simulate ? <p className="mt-3 text-xs leading-5 text-ink/65">{t("modeNote")}</p> : null}
    </>
  );
  const count = cart.lines.reduce((sum, line) => sum + line.qty, 0);

  return (
    <form onSubmit={submit} className="grid items-start gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
      {/* Phone: the order comes first, folded to one line. */}
      <details className="group rounded-2xl border border-line bg-sand lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 text-sm font-semibold text-sea-night [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-brass-deep" aria-hidden />
            {t("summaryToggle", { count })}
          </span>
          <span className="inline-flex items-center gap-2 font-serif text-lg tabular-nums">
            {quote ? formatMoney(quote.grossCents, locale) : formatMoney(cart.lines.reduce((sum, line) => sum + line.priceGrossBeCents * line.qty, 0), locale)}
            <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
          </span>
        </summary>
        <div className="border-t border-line px-5 pb-5 pt-4">{summary}</div>
      </details>
      <div className="space-y-5 rounded-[1.75rem] border border-line bg-white/70 p-5 shadow-[var(--shadow-card)] sm:p-8">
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
            className="h-12 w-full rounded-xl border border-line bg-white px-4 text-base outline-none focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10"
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
        <details
          open={business}
          onToggle={(event) => setBusiness((event.currentTarget as HTMLDetailsElement).open)}
          className="group rounded-2xl border border-line bg-paper/70"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-sea-night sm:px-5 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-brass-deep" aria-hidden />
              {t("business")}
            </span>
            <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
          </summary>
          <div className="grid gap-4 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">
            <div className="space-y-2">
              <Label htmlFor="company">{t("company")}</Label>
              <Input id="company" value={companyName} onChange={(event) => setCompanyName(event.target.value)} autoComplete="organization" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vat">{t("vat")}</Label>
              <Input id="vat" value={vatNumber} onChange={(event) => setVatNumber(event.target.value)} autoComplete="off" spellCheck={false} />
            </div>
          </div>
        </details>
        <div className="rounded-2xl border border-line bg-paper/70 p-4 sm:p-5">
          <label className="-m-2 flex min-h-12 cursor-pointer items-center gap-3 rounded-xl p-2 text-sm font-semibold leading-6 text-sea-night">
            <Checkbox checked={isGift} onCheckedChange={(value) => setIsGift(value === true)} className="h-6 w-6" />
            <span className="inline-flex items-center gap-2">
              <Gift className="h-4 w-4 text-brass-deep" aria-hidden />
              {t("gift")}
            </span>
          </label>
          {isGift ? (
            <div className="mt-4 space-y-4">
              <p className="text-sm leading-6 text-ink/70">{t("giftLead")}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="giftName">{t("giftName")}</Label>
                  <Input id="giftName" required maxLength={120} value={giftName} onChange={(event) => setGiftName(event.target.value)} autoComplete="off" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="giftEmail">{t("giftEmail")}</Label>
                  <Input id="giftEmail" type="email" required maxLength={200} value={giftEmail} onChange={(event) => setGiftEmail(event.target.value)} autoComplete="off" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="giftMessage">{t("giftMessage")}</Label>
                <textarea
                  id="giftMessage"
                  rows={3}
                  maxLength={600}
                  value={giftMessage}
                  onChange={(event) => setGiftMessage(event.target.value)}
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none focus-visible:border-sea/40 focus-visible:ring-4 focus-visible:ring-sea/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="giftSendOn">{t("giftSendOn")}</Label>
                <Input id="giftSendOn" type="date" min={minDay} max={maxDay} value={giftSendOn} onChange={(event) => setGiftSendOn(event.target.value)} className="sm:max-w-56" aria-describedby="giftSendOnHint" />
                <p id="giftSendOnHint" className="text-xs leading-5 text-ink/65">{t("giftSendOnHint")}</p>
              </div>
            </div>
          ) : null}
        </div>
        <label className="-mx-2 flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5 text-sm leading-6">
          <Checkbox checked={consent} onCheckedChange={(value) => setConsent(value === true)} className="mt-0.5 h-6 w-6" />
          <span>{t("consent")}</span>
        </label>
        {error ? <p className="text-sm text-stamp">{error}</p> : null}
        <Button type="submit" size="lg" className="h-14 w-full rounded-full text-base shadow-[var(--shadow-lift)]" disabled={pending || !consent}>
          {pending ? t("sending") : quote ? t("pay", { amount: formatMoney(quote.grossCents, locale) }) : t("payPending")}
        </Button>
      </div>
      <aside className="hidden h-fit rounded-[1.75rem] border border-line bg-sand p-7 lg:sticky lg:top-24 lg:block">
        {summary}
      </aside>
    </form>
  );
}
