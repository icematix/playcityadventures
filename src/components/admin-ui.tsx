import { Link } from "@/i18n/navigation";

export function Kpi({ label, value, note, href }: { label: string; value: string; note?: string; href?: string }) {
  const body = (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">{label}</p>
      <p className="mt-2 font-serif text-3xl tabular-nums text-sea-night">{value}</p>
      {note ? <p className="mt-1 text-xs text-ink/65">{note}</p> : null}
    </>
  );
  const cls = "block rounded-3xl border border-line bg-white px-5 py-4";
  return href ? (
    <Link href={href} className={`${cls} transition hover:border-brass`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Panel({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-2xl">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink/65">{children}</p>;
}

export function StatusPill({ tone, children }: { tone: "good" | "warn" | "bad" | "muted"; children: React.ReactNode }) {
  const map = {
    good: "bg-sea/10 text-sea-deep",
    warn: "bg-brass/25 text-ink",
    bad: "bg-stamp/15 text-stamp",
    muted: "bg-ink/5 text-ink/65",
  } as const;
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${map[tone]}`}>{children}</span>;
}

/** Share bars: one hue, value labels in text ink, each row named. */
export function ShareList({ rows }: { rows: { label: string; value: string; share: number }[] }) {
  return (
    <ul className="space-y-2.5 text-sm">
      {rows.map((row) => (
        <li key={row.label}>
          <div className="flex justify-between gap-3">
            <span className="truncate">{row.label}</span>
            <span className="tabular-nums text-ink/75">{row.value}</span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-sand">
            <div className="h-1.5 rounded-full bg-sea" style={{ width: `${Math.max(2, Math.round(row.share * 100))}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function OrderStatus({
  status,
  refunded,
  t,
}: {
  status: string;
  refunded: number;
  t: (key: string) => string;
}) {
  if (status === "paid" && refunded > 0) return <StatusPill tone="bad">{t("status.refunded")}</StatusPill>;
  if (status === "paid") return <StatusPill tone="good">{t("status.paid")}</StatusPill>;
  if (status === "pending") return <StatusPill tone="muted">{t("status.pending")}</StatusPill>;
  return <StatusPill tone="muted">{status}</StatusPill>;
}

export function partnerTone(status: string): "good" | "warn" | "bad" | "muted" {
  return status === "active" ? "good" : status === "pending" ? "warn" : status === "suspended" ? "bad" : "muted";
}
