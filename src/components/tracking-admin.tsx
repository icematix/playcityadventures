"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { CopyButton } from "@/components/copy-button";
import { Link, useRouter } from "@/i18n/navigation";
import { LOCALES } from "@/lib/locales";
import { TRACKING_CHANNELS, buildTrackingUrl, trackingChannelOf } from "@/lib/tracking";

const field = "h-10 w-full rounded-xl border border-line px-3 text-sm";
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

export type TrackingTarget = { path: string; label: string };

export function TrackingLinkForm() {
  const t = useTranslations("admin.tracking");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<{ id: string; code: string } | null>(null);

  return (
    <form
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const formEl = event.currentTarget;
        const form = new FormData(formEl);
        setBusy(true);
        setError("");
        const { ok, data } = await post("/api/admin/partners/tracking", {
          name: String(form.get("name") ?? ""),
          code: String(form.get("code") ?? ""),
          channel: String(form.get("channel") ?? "other"),
        });
        setBusy(false);
        if (!ok) {
          const reason = String(data.error ?? "");
          setError(reason === "code_taken" ? t("codeTaken") : reason === "bad_code" ? t("badCode") : t("failed"));
          return;
        }
        setCreated({ id: String(data.id), code: String(data.code) });
        formEl.reset();
        router.refresh();
      }}
    >
      <label className="block text-sm sm:col-span-2">
        <span className="text-ink/65">{t("name")}</span>
        <input name="name" required minLength={2} maxLength={120} placeholder={t("namePlaceholder")} className={field} />
      </label>
      <label className="block text-sm">
        <span className="text-ink/65">{t("code")}</span>
        <input name="code" maxLength={24} placeholder={t("codePlaceholder")} className={`${field} font-mono uppercase`} autoComplete="off" spellCheck={false} />
      </label>
      <label className="block text-sm">
        <span className="text-ink/65">{t("channel")}</span>
        <select name="channel" defaultValue="facebook" className={field}>
          {TRACKING_CHANNELS.map((channel) => (
            <option key={channel} value={channel}>
              {t(`channels.${channel}`)}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-4">
        <button disabled={busy} className={`${button} bg-sea-night text-foam`}>
          {t("create")}
        </button>
        <p className="text-xs text-ink/65">{t("createLead")}</p>
      </div>
      {error ? <p className="text-xs text-stamp sm:col-span-2 lg:col-span-4">{error}</p> : null}
      {created ? (
        <p className="text-sm text-sea-deep sm:col-span-2 lg:col-span-4">
          {t("created", { code: created.code })}{" "}
          <Link href={`/admin/partners/${created.id}`} className="underline decoration-brass underline-offset-4">
            {t("open")}
          </Link>
        </p>
      ) : null}
    </form>
  );
}

export function TrackingLinkBuilder({
  code,
  kind,
  commissionBps,
  targets,
  defaultLocale,
}: {
  code: string;
  kind: string;
  commissionBps: number;
  targets: TrackingTarget[];
  defaultLocale: string;
}) {
  const t = useTranslations("admin.tracking");
  const channel = trackingChannelOf({ kind, commissionBps });
  const [locale, setLocale] = useState(LOCALES.includes(defaultLocale as (typeof LOCALES)[number]) ? defaultLocale : "nl");
  const [path, setPath] = useState("/");
  const [custom, setCustom] = useState("");
  const url = useMemo(() => {
    try {
      return buildTrackingUrl({ locale, path: path === "custom" ? custom : path, code, channel });
    } catch {
      return "";
    }
  }, [locale, path, custom, code, channel]);

  return (
    <div className="space-y-3 text-sm">
      <p className="text-ink/65">{t("builderLead")}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-ink/65">{t("language")}</span>
          <select value={locale} onChange={(event) => setLocale(event.target.value)} className={field}>
            {LOCALES.map((item) => (
              <option key={item} value={item}>
                {item.toUpperCase()}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-ink/65">{t("target")}</span>
          <select value={path} onChange={(event) => setPath(event.target.value)} className={field}>
            <option value="/">{t("homepage")}</option>
            {targets.map((target) => (
              <option key={target.path} value={target.path}>
                {target.label}
              </option>
            ))}
            <option value="custom">{t("customPath")}</option>
          </select>
        </label>
      </div>
      {path === "custom" ? (
        <label className="block">
          <span className="text-ink/65">{t("customPath")}</span>
          <input value={custom} onChange={(event) => setCustom(event.target.value)} placeholder="/adventures/bruges-kids" className={field} />
        </label>
      ) : null}
      <p className="break-all rounded-2xl border border-line bg-paper px-3 py-2 font-mono text-xs">{url}</p>
      {url ? <CopyButton value={url} label={t("copy")} copiedLabel={t("copied")} /> : null}
    </div>
  );
}

export function QuickCopyLink({ code, kind, commissionBps, locale }: { code: string; kind: string; commissionBps: number; locale: string }) {
  const t = useTranslations("admin.tracking");
  const url = buildTrackingUrl({
    locale,
    path: "/",
    code,
    channel: trackingChannelOf({ kind, commissionBps }),
  });
  return <CopyButton value={url} label={t("copyShort")} copiedLabel={t("copied")} />;
}

export function CommissionRate({ id, commissionBps }: { id: string; commissionBps: number }) {
  const t = useTranslations("admin.tracking");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <form
      className="space-y-2 text-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        const raw = String(new FormData(event.currentTarget).get("rate") ?? "").replace(",", ".");
        const percent = Number(raw);
        if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
          setMessage(t("rateInvalid"));
          return;
        }
        setBusy(true);
        const { ok } = await post(`/api/admin/partners/${id}`, {
          action: "commission",
          commissionBps: Math.round(percent * 100),
        });
        setBusy(false);
        setMessage(ok ? t("saved") : t("failed"));
        if (ok) router.refresh();
      }}
    >
      <p className="text-ink/65">{t("rateLead")}</p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          name="rate"
          inputMode="decimal"
          defaultValue={(commissionBps / 100).toString()}
          className="h-10 w-24 rounded-xl border border-line px-3 text-sm tabular-nums"
          aria-label={t("rate")}
        />
        <span>%</span>
        <button disabled={busy} className={`${button} border border-line hover:bg-sand`}>
          {t("saveRate")}
        </button>
      </div>
      {message ? <p className="text-xs text-ink/65">{message}</p> : null}
    </form>
  );
}
