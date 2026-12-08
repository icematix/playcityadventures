"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function AdminLogin() {
  const t = useTranslations("admin");
  const router = useRouter();
  const [error, setError] = useState("");

  return (
    <form
      className="mx-auto max-w-sm space-y-4 px-4 py-16"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const response = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: form.get("password") }),
        });
        if (!response.ok) {
          setError(t("badLogin"));
          return;
        }
        router.refresh();
      }}
    >
      <h1 className="font-serif text-4xl">{t("title")}</h1>
      <p className="text-sm text-ink/70">{t("lead")}</p>
      <div className="space-y-2">
        <Label htmlFor="admin-password">{t("password")}</Label>
        <Input id="admin-password" name="password" type="password" required />
      </div>
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      <Button type="submit">{t("enter")}</Button>
    </form>
  );
}

export function GuestCodeEditor({
  id,
  code,
  percent,
  active,
  uses,
  orders,
  gross,
  net,
  commission,
}: {
  id: string;
  code: string;
  percent: number;
  active: boolean;
  uses: number;
  orders: number;
  gross: string;
  net: string;
  commission: string;
}) {
  const t = useTranslations("admin");
  const router = useRouter();
  const [value, setValue] = useState(code);
  const [rate, setRate] = useState(String(percent));
  const [message, setMessage] = useState("");

  async function send(action: "save" | "deactivate" | "regenerate") {
    setMessage("");
    const response = await fetch(`/api/admin/partners/${id}/guest-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, code: value, percent: Number(rate) }),
    });
    const body = await response.json();
    if (!response.ok) {
      setMessage(body.error === "code_taken" ? t("codeTaken") : t("badLogin"));
      return;
    }
    setMessage(t("codeSaved"));
    router.refresh();
  }

  return (
    <div className="mt-2 space-y-2 text-xs">
      <p>
        {code} · {percent}% · {active ? t("codeOn") : t("codeOff")}
      </p>
      <p>
        {t("guestUses", { count: uses })} · {t("guestOrders", { count: orders })} · {gross} · {net} · {commission}
      </p>
      <div className="flex flex-wrap gap-2">
        <Input value={value} onChange={(event) => setValue(event.target.value)} className="h-9 max-w-56" />
        <Input value={rate} onChange={(event) => setRate(event.target.value)} className="h-9 w-16" inputMode="numeric" />
        <button type="button" className="underline decoration-brass underline-offset-4" onClick={() => send("save")}>
          {t("saveCode")}
        </button>
        <button type="button" className="underline decoration-brass underline-offset-4" onClick={() => send("deactivate")}>
          {t("deactivateCode")}
        </button>
        <button type="button" className="underline decoration-brass underline-offset-4" onClick={() => send("regenerate")}>
          {t("regenerateCode")}
        </button>
      </div>
      {message ? <p>{message}</p> : null}
    </div>
  );
}

export function CommissionEditor({
  id,
  enabled,
  percent,
}: {
  id: string;
  enabled: boolean;
  percent: number;
}) {
  const t = useTranslations("admin");
  const router = useRouter();
  const [on, setOn] = useState(enabled && percent > 0);
  const [rate, setRate] = useState(String(percent));
  const [message, setMessage] = useState("");

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
      <span>{t("commissionLabel")}</span>
      <Input value={rate} onChange={(event) => setRate(event.target.value)} className="h-9 w-16" inputMode="numeric" />
      <span>%</span>
      <label className="flex items-center gap-1">
        <input type="checkbox" checked={on} onChange={(event) => setOn(event.target.checked)} />
        {on && Number(rate) > 0 ? t("codeOn") : t("commissionOff")}
      </label>
      <button
        type="button"
        className="underline decoration-brass underline-offset-4"
        onClick={async () => {
          const percentValue = Math.min(100, Math.max(0, Math.round(Number(rate) || 0)));
          const response = await fetch(`/api/admin/partners/${id}/commission`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ enabled: on && percentValue > 0, percent: percentValue }),
          });
          setMessage(response.ok ? t("codeSaved") : t("badLogin"));
          if (response.ok) router.refresh();
        }}
      >
        {t("saveCode")}
      </button>
      {message ? <span>{message}</span> : null}
    </div>
  );
}

export function ApprovePartner({ id }: { id: string }) {
  const t = useTranslations("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <div>
      <button
        className="text-sm underline decoration-brass underline-offset-4"
        onClick={async () => {
          const response = await fetch(`/api/admin/partners/${id}/approve`, { method: "POST" });
          const body = await response.json();
          if (!response.ok) {
            setError(t("badLogin"));
            return;
          }
          setPassword(body.password);
        }}
      >
        {t("approve")}
      </button>
      {password ? <p className="mt-1 text-xs">{t("approved", { password })}</p> : null}
      {error ? <p className="text-xs text-stamp">{error}</p> : null}
    </div>
  );
}
