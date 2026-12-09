"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function LookupForm({ defaultNumber = "" }: { defaultNumber?: string }) {
  const t = useTranslations("order");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState(defaultNumber);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <form
      className="mt-5 space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const response = await fetch("/api/orders/lookup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, orderNumber }),
        });
        const body = await response.json();
        if (!response.ok) {
          setError(t("lookupFailed"));
          setPending(false);
          return;
        }
        router.push(`/orders/${body.orderNumber}?t=${encodeURIComponent(body.token)}`);
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="lookup-email">{t("email")}</Label>
        <Input id="lookup-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="lookup-number">{t("number")}</Label>
        <Input id="lookup-number" required value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} />
      </div>
      {error ? <p className="text-sm text-stamp">{error}</p> : null}
      <Button type="submit" size="lg" className="h-12 w-full rounded-full" disabled={pending}>
        {pending ? t("working") : t("lookupButton")}
      </Button>
    </form>
  );
}
