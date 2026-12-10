"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

const button =
  "inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium transition disabled:opacity-50";

async function post(url: string, body?: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, data: data as Record<string, unknown> };
}

export function ResendMail({ number }: { number: string }) {
  const t = useTranslations("admin.actions");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");
  return (
    <div>
      <button
        type="button"
        disabled={state === "busy"}
        className={`${button} bg-sea-night text-foam`}
        onClick={async () => {
          if (!window.confirm(t("resendConfirm"))) return;
          setState("busy");
          const { ok, data } = await post(`/api/admin/orders/${number}/resend`);
          setState(ok ? "done" : "error");
          setError(String(data.error ?? ""));
        }}
      >
        {t("resend")}
      </button>
      {state === "done" ? <p className="mt-2 text-xs text-sea-deep">{t("resendDone")}</p> : null}
      {state === "error" ? <p className="mt-2 text-xs text-stamp">{t("failed", { reason: error })}</p> : null}
    </div>
  );
}

export function RefundForm({ number, maxCents }: { number: string; maxCents: number }) {
  const t = useTranslations("admin.actions");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="space-y-3"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const euros = Number(String(form.get("amount")).replace(",", "."));
        const amountCents = Math.round(euros * 100);
        if (!Number.isFinite(euros) || amountCents < 1 || amountCents > maxCents) {
          setError(t("refundInvalid"));
          return;
        }
        if (!window.confirm(t("refundConfirm", { amount: euros.toFixed(2) }))) return;
        setBusy(true);
        const { ok, data } = await post(`/api/admin/orders/${number}/refund`, {
          amountCents,
          reason: String(form.get("reason") ?? ""),
        });
        setBusy(false);
        if (!ok) {
          setError(t("failed", { reason: String(data.error ?? "") }));
          return;
        }
        router.refresh();
      }}
    >
      <p className="text-xs text-ink/65">{t("refundLead")}</p>
      <div className="flex flex-wrap gap-2">
        <input
          name="amount"
          inputMode="decimal"
          defaultValue={(maxCents / 100).toFixed(2)}
          className="h-10 w-28 rounded-xl border border-line px-3 text-sm tabular-nums"
          aria-label={t("refundAmount")}
        />
        <input name="reason" maxLength={240} placeholder={t("refundReason")} className="h-10 min-w-0 flex-1 rounded-xl border border-line px-3 text-sm" />
        <button disabled={busy} className={`${button} border border-stamp text-stamp hover:bg-stamp hover:text-white`}>
          {t("refund")}
        </button>
      </div>
      {error ? <p className="text-xs text-stamp">{error}</p> : null}
    </form>
  );
}

export function PartnerActions({ id, status }: { id: string; status: string }) {
  const t = useTranslations("admin.actions");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const run = async (action: string, confirmKey: string) => {
    if (!window.confirm(t(confirmKey))) return;
    setBusy(true);
    const { ok, data } = await post(`/api/admin/partners/${id}`, { action });
    setBusy(false);
    if (!ok) {
      setMessage(t("failed", { reason: String(data.error ?? "") }));
      return;
    }
    if (data.password) {
      setMessage(`${data.mailed ? t("loginMailed") : t("loginNotMailed")} ${t("oneTimePassword", { password: String(data.password) })}`);
    } else {
      setMessage(t("saved"));
    }
    router.refresh();
  };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {status === "pending" ? (
          <button disabled={busy} className={`${button} bg-sea-night text-foam`} onClick={() => run("approve", "approveConfirm")}>
            {t("approve")}
          </button>
        ) : null}
        {status === "active" ? (
          <>
            <button disabled={busy} className={`${button} border border-line hover:bg-sand`} onClick={() => run("reset", "resetConfirm")}>
              {t("resetLogin")}
            </button>
            <button disabled={busy} className={`${button} border border-stamp text-stamp hover:bg-stamp hover:text-white`} onClick={() => run("suspend", "suspendConfirm")}>
              {t("suspend")}
            </button>
          </>
        ) : null}
        {status === "suspended" ? (
          <button disabled={busy} className={`${button} border border-line hover:bg-sand`} onClick={() => run("activate", "activateConfirm")}>
            {t("reactivate")}
          </button>
        ) : null}
        {status === "pending" ? (
          <button disabled={busy} className={`${button} border border-stamp text-stamp hover:bg-stamp hover:text-white`} onClick={() => run("reject", "rejectConfirm")}>
            {t("reject")}
          </button>
        ) : null}
      </div>
      {message ? <p className="text-xs text-ink/75">{message}</p> : null}
    </div>
  );
}

export function PartnerNote({ id, note }: { id: string; note: string }) {
  const t = useTranslations("admin.actions");
  const [state, setState] = useState("");
  return (
    <form
      className="space-y-2"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const { ok } = await post(`/api/admin/partners/${id}`, { action: "note", note: String(form.get("note") ?? "") });
        setState(ok ? t("saved") : t("failed", { reason: "" }));
      }}
    >
      <textarea name="note" defaultValue={note} maxLength={1000} rows={3} className="w-full rounded-2xl border border-line p-3 text-sm" placeholder={t("notePlaceholder")} />
      <div className="flex items-center gap-3">
        <button className={`${button} border border-line hover:bg-sand`}>{t("saveNote")}</button>
        {state ? <span className="text-xs text-ink/65">{state}</span> : null}
      </div>
    </form>
  );
}

export function ProductControls({ id, published, priceCents }: { id: string; published: boolean; priceCents: number }) {
  const t = useTranslations("admin.actions");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const save = async (body: Record<string, unknown>, confirmText?: string) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    const { ok, data } = await post(`/api/admin/products/${id}`, body);
    setBusy(false);
    setError(ok ? "" : t("failed", { reason: String(data.error ?? "") }));
    if (ok) router.refresh();
  };
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <form
        className="flex items-center gap-1"
        onSubmit={(event) => {
          event.preventDefault();
          const value = Number(String(new FormData(event.currentTarget).get("price")).replace(",", "."));
          const cents = Math.round(value * 100);
          if (!Number.isFinite(value) || cents < 100 || cents > 100000) {
            setError(t("priceInvalid"));
            return;
          }
          if (cents === priceCents) return;
          void save({ priceGrossBeCents: cents }, t("priceConfirm", { price: value.toFixed(2) }));
        }}
      >
        <span className="text-ink/50">€</span>
        <input
          name="price"
          inputMode="decimal"
          defaultValue={(priceCents / 100).toFixed(2)}
          className="h-9 w-20 rounded-lg border border-line px-2 text-right text-sm tabular-nums"
          aria-label={t("price")}
        />
        <button disabled={busy} className="h-9 rounded-lg border border-line px-2 text-xs hover:bg-sand">
          {t("save")}
        </button>
      </form>
      <button
        disabled={busy}
        onClick={() => save({ published: !published }, published ? t("hideConfirm") : undefined)}
        className={`h-9 rounded-full px-3 text-xs font-medium ${published ? "bg-sea/10 text-sea-deep" : "bg-stamp/15 text-stamp"}`}
      >
        {published ? t("online") : t("hidden")}
      </button>
      {error ? <p className="w-full text-right text-xs text-stamp">{error}</p> : null}
    </div>
  );
}
