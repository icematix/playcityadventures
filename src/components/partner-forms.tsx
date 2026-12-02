"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function PartnerApplyForm() {
  const t = useTranslations("partners");
  const locale = useLocale();
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<{ code: string; password: string; slug: string } | null>(null);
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
        const body = await response.json();
        setPending(false);
        if (!response.ok) {
          setError(t("applyError"));
          return;
        }
        setDone({ code: body.code, password: body.password, slug: body.slug });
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
        <Field name="countryCode" label={t("country")} required maxLength={2} placeholder="BE" />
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
          <p>{t("sent", { code: done.code })}</p>
          <p className="mt-2">
            {t("password")}: <span className="font-medium">{done.password}</span>
          </p>
          <p>
            {t("guestLink")}: /{locale}/p/{done.slug}
          </p>
          <p className="text-ink/70">{t("savePassword")}</p>
        </div>
      ) : null}
      <Button type="submit" disabled={pending || Boolean(done)}>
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
          setError(t("badLogin"));
          return;
        }
        router.push("/partners/dashboard");
        router.refresh();
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="login-email">{t("email")}</Label>
        <Input id="login-email" name="email" type="email" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="login-password">{t("password")}</Label>
        <Input id="login-password" name="password" type="password" required minLength={8} />
      </div>
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      <Button type="submit" disabled={pending}>
        {t("enter")}
      </Button>
    </form>
  );
}
