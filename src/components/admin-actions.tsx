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

export function PartnerActions({ id, status, tracking = false }: { id: string; status: string; tracking?: boolean }) {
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
            {tracking ? null : (
              <button disabled={busy} className={`${button} border border-line hover:bg-sand`} onClick={() => run("reset", "resetConfirm")}>
                {t("resetLogin")}
              </button>
            )}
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
        <span className="text-ink/65">€</span>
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

const field = "h-10 w-full rounded-xl border border-line px-3 text-sm";

export function PayoutDetails({
  id,
  payoutName,
  iban,
  bic,
  vatNumber,
}: {
  id: string;
  payoutName: string;
  iban: string;
  bic: string;
  vatNumber: string;
}) {
  const t = useTranslations("admin.actions");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  return (
    <form
      className="space-y-3 text-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setBusy(true);
        const { ok, data } = await post(`/api/admin/partners/${id}`, {
          action: "payout",
          payoutName: String(form.get("payoutName") ?? ""),
          iban: String(form.get("iban") ?? ""),
          bic: String(form.get("bic") ?? ""),
          vatNumber: String(form.get("vatNumber") ?? ""),
        });
        setBusy(false);
        const reason = String(data.error ?? "");
        setMessage(
          ok
            ? { ok: true, text: t("saved") }
            : { ok: false, text: reason === "iban" ? t("ibanInvalid") : reason === "bic" ? t("bicInvalid") : t("failed", { reason }) },
        );
        if (ok) router.refresh();
      }}
    >
      <label className="block">
        <span className="text-ink/65">{t("payoutName")}</span>
        <input name="payoutName" defaultValue={payoutName} maxLength={120} className={field} autoComplete="off" />
      </label>
      <label className="block">
        <span className="text-ink/65">{t("iban")}</span>
        <input name="iban" defaultValue={iban.replace(/(.{4})(?=.)/g, "$1 ")} maxLength={50} className={`${field} font-mono uppercase`} autoComplete="off" spellCheck={false} placeholder="BE.. .... .... ...." />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="text-ink/65">{t("bic")}</span>
          <input name="bic" defaultValue={bic} maxLength={20} className={`${field} font-mono uppercase`} autoComplete="off" spellCheck={false} />
        </label>
        <label className="block">
          <span className="text-ink/65">{t("vatNumber")}</span>
          <input name="vatNumber" defaultValue={vatNumber} maxLength={30} className={`${field} uppercase`} autoComplete="off" spellCheck={false} />
        </label>
      </div>
      <button disabled={busy} className={`${button} bg-sea-night text-foam`}>
        {t("savePayout")}
      </button>
      {message ? <p className={`text-xs ${message.ok ? "text-sea-deep" : "text-stamp"}`}>{message.text}</p> : null}
    </form>
  );
}

/** Records a bank transfer the admin made: amount, date, reference. Nothing is sent to a bank. */
export function MarkPaid({ id, amountCents, today, hasIban }: { id: string; amountCents: number; today: string; hasIban: boolean }) {
  const t = useTranslations("admin.actions");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="flex flex-wrap items-end justify-end gap-2 text-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const euros = Number(String(form.get("amount")).replace(",", "."));
        const paidCents = Math.round(euros * 100);
        if (!Number.isFinite(euros) || paidCents < 1) {
          setError(t("paidInvalid"));
          return;
        }
        if (!window.confirm(t("paidConfirm", { amount: euros.toFixed(2) }))) return;
        setBusy(true);
        const { ok, data } = await post(`/api/admin/settlements/${id}`, {
          action: "paid",
          paidCents,
          paidOn: String(form.get("paidOn")),
          reference: String(form.get("reference") ?? ""),
        });
        setBusy(false);
        setError(ok ? "" : t("failed", { reason: String(data.error ?? "") }));
        if (ok) router.refresh();
      }}
    >
      <label className="block">
        <span className="block text-xs text-ink/65">{t("paidAmount")}</span>
        <input name="amount" inputMode="decimal" defaultValue={(amountCents / 100).toFixed(2)} className="h-9 w-24 rounded-lg border border-line px-2 text-right tabular-nums" />
      </label>
      <label className="block">
        <span className="block text-xs text-ink/65">{t("paidOn")}</span>
        <input name="paidOn" type="date" defaultValue={today} max={today} required className="h-9 rounded-lg border border-line px-2" />
      </label>
      <label className="block">
        <span className="block text-xs text-ink/65">{t("reference")}</span>
        <input name="reference" maxLength={140} className="h-9 w-40 rounded-lg border border-line px-2" />
      </label>
      <button disabled={busy} className="h-9 rounded-full bg-sea-night px-4 text-xs font-medium text-foam disabled:opacity-50">
        {t("markPaid")}
      </button>
      {!hasIban ? <p className="w-full text-right text-xs text-stamp">{t("noIban")}</p> : null}
      {error ? <p className="w-full text-right text-xs text-stamp">{error}</p> : null}
    </form>
  );
}

export function MarkUnpaid({ id }: { id: string }) {
  const t = useTranslations("admin.actions");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      className="text-xs text-ink/65 underline underline-offset-4 hover:text-stamp disabled:opacity-50"
      onClick={async () => {
        if (!window.confirm(t("unpaidConfirm"))) return;
        setBusy(true);
        const { ok } = await post(`/api/admin/settlements/${id}`, { action: "unpaid" });
        setBusy(false);
        if (ok) router.refresh();
      }}
    >
      {t("markUnpaid")}
    </button>
  );
}
