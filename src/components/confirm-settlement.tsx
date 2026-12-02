"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";

export function ConfirmSettlement({
  partnerId,
  year,
  month,
  amountLabel,
  needsOverride,
  confirmLabel,
  overrideLabel,
  doneLabel,
}: {
  partnerId: string;
  year: number;
  month: number;
  amountLabel: string;
  needsOverride: boolean;
  confirmLabel: string;
  overrideLabel: string;
  doneLabel: string;
}) {
  const router = useRouter();
  const [override, setOverride] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="flex flex-col items-end gap-2"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        const response = await fetch("/api/admin/settlements", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            partnerId,
            year,
            month,
            belowThreshold: needsOverride && override,
            note: "Manual settlement confirmed in admin. Automatic payouts are off.",
          }),
        });
        const body = await response.json();
        if (!response.ok) {
          setError(body.error ?? "error");
          return;
        }
        setDone(true);
        router.refresh();
      }}
    >
      {needsOverride ? (
        <label className="flex items-center gap-2 text-xs">
          <input type="checkbox" checked={override} onChange={(event) => setOverride(event.target.checked)} />
          {overrideLabel}
        </label>
      ) : null}
      <Button type="submit" size="sm" disabled={done || (needsOverride && !override)}>
        {done ? doneLabel : `${confirmLabel} ${amountLabel}`}
      </Button>
      {error ? <p className="text-xs text-stamp">{error}</p> : null}
    </form>
  );
}
