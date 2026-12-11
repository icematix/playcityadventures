"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { countryName } from "@/lib/money";
import { CHECKOUT_COUNTRIES } from "@/lib/vat";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function PartnerApplyForm() {
  const t = useTranslations("partners");
  const locale = useLocale();
  const countries = [...CHECKOUT_COUNTRIES].sort((a, b) => countryName(a, locale).localeCompare(countryName(b, locale)));
  const defaultCountry = locale === "de" ? "DE" : locale === "fr" ? "FR" : "BE";
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/partners/apply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(form.entries())),
        });
        setPending(false);
        if (!response.ok) {
          setError(t("applyError"));
          return;
        }
        setDone(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label={t("venue")} required />
        <div className="space-y-2">
          <Label htmlFor="kind">{t("kind")}</Label>
          <select id="kind" name="kind" className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm" defaultValue="hotel">
            <option value="hotel">{t("kindHotel")}</option>
            <option value="bnb">{t("kindBnb")}</option>
            <option value="tourism">{t("kindTourism")}</option>
            <option value="other">{t("kindOther")}</option>
          </select>
        </div>
        <Field name="city" label={t("city")} required />
        <div className="space-y-2">
          <Label htmlFor="countryCode">{t("country")}</Label>
          <select id="countryCode" name="countryCode" required autoComplete="country" className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-sm" defaultValue={defaultCountry}>
            {countries.map((code) => (
              <option key={code} value={code}>
                {countryName(code, locale)}
              </option>
            ))}
          </select>
        </div>
        <Field name="contactName" label={t("contact")} required />
        <Field name="email" label={t("email")} type="email" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="note">{t("message")}</Label>
        <textarea id="note" name="note" rows={4} className="w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm" maxLength={1000} />
      </div>
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      {done ? (
        <div className="rounded-2xl bg-sea/10 px-3 py-3 text-sm leading-6">
          <p>{t("sent")}</p>
        </div>
      ) : null}
      <Button type="submit" disabled={pending || done}>
        {pending ? t("sending") : t("send")}
      </Button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  maxLength,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} required={required} maxLength={maxLength} placeholder={placeholder} />
    </div>
  );
}

export function PartnerLoginForm() {
  const t = useTranslations("partners");
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [forgot, setForgot] = useState(false);

  if (forgot) return <PartnerForgotForm onBack={() => setForgot(false)} />;

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/partners/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
        });
        setPending(false);
        if (!response.ok) {
          setError(response.status === 429 ? t("loginRate") : t("badLogin"));
          return;
        }
        router.push("/partners/dashboard");
        router.refresh();
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="login-email">{t("email")}</Label>
        <Input id="login-email" name="email" type="email" autoComplete="username" autoCapitalize="none" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="login-password">{t("password")}</Label>
        <Input id="login-password" name="password" type="password" autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false} required minLength={8} />
      </div>
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>
          {t("enter")}
        </Button>
        <button type="button" className="text-sm font-medium text-ink/70 underline underline-offset-4 hover:text-ink" onClick={() => setForgot(true)}>
          {t("forgotLink")}
        </button>
      </div>
    </form>
  );
}

function PartnerForgotForm({ onBack }: { onBack: () => void }) {
  const t = useTranslations("partners");
  const locale = useLocale();
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/partners/forgot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.get("email"), locale }),
        }).catch(() => null);
        setPending(false);
        if (response?.status === 429) {
          setError(t("loginRate"));
          return;
        }
        setSent(true);
      }}
    >
      <h3 className="font-serif text-xl font-semibold">{t("forgotTitle")}</h3>
      {sent ? (
        <p className="rounded-2xl bg-sea/10 p-4 text-sm leading-6" role="status">{t("forgotSent")}</p>
      ) : (
        <>
          <p className="text-sm leading-6 text-ink/70">{t("forgotLead")}</p>
          <div className="space-y-2">
            <Label htmlFor="forgot-email">{t("email")}</Label>
            <Input id="forgot-email" name="email" type="email" autoComplete="username" autoCapitalize="none" required />
          </div>
        </>
      )}
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      <div className="flex flex-wrap items-center gap-4">
        {sent ? null : (
          <Button type="submit" disabled={pending}>
            {t("forgotButton")}
          </Button>
        )}
        <button type="button" className="text-sm font-medium text-ink/70 underline underline-offset-4 hover:text-ink" onClick={onBack}>
          {t("forgotBack")}
        </button>
      </div>
    </form>
  );
}

export function PartnerResetForm({ token }: { token: string }) {
  const t = useTranslations("partners");
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const password = String(form.get("password") ?? "");
        if (password !== String(form.get("repeat") ?? "")) {
          setError(t("resetMismatch"));
          return;
        }
        setPending(true);
        setError("");
        const response = await fetch("/api/partners/reset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, password }),
        }).catch(() => null);
        setPending(false);
        if (!response?.ok) {
          setError(response?.status === 429 ? t("loginRate") : response?.status === 410 || response?.status === 400 ? t("resetExpired") : t("resetFailed"));
          return;
        }
        router.push("/partners/dashboard");
        router.refresh();
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="reset-password">{t("newPassword")}</Label>
        <Input id="reset-password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={200} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reset-repeat">{t("repeatPassword")}</Label>
        <Input id="reset-repeat" name="repeat" type="password" autoComplete="new-password" required minLength={10} maxLength={200} />
      </div>
      {error ? <p className="text-sm text-stamp" role="alert">{error}</p> : null}
      <Button type="submit" disabled={pending}>
        {t("resetButton")}
      </Button>
    </form>
  );
}
