"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { hasMarketingConsent, readBrowserConsent } from "@/lib/cookie-consent";
import { Button } from "./ui/button";

export function SimulatePay({ orderNumber, nonce }: { orderNumber: string; nonce: string }) {
  const t = useTranslations("simulate");
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <form
      className="mt-5"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError("");
        const response = await fetch("/api/checkout/simulate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderNumber,
            nonce,
            marketingConsent: hasMarketingConsent(readBrowserConsent()),
          }),
        });
        const body = await response.json();
        if (!response.ok) {
          setError(t("failed"));
          setPending(false);
          return;
        }
        router.push(`/orders/${orderNumber}?t=${encodeURIComponent(body.token)}`);
      }}
    >
      <Button type="submit" variant="stamp" size="lg" className="h-14 w-full rounded-full text-base" disabled={pending}>
        {pending ? t("working") : t("button")}
      </Button>
      {error ? <p className="mt-3 text-sm text-stamp">{error}</p> : null}
    </form>
  );
}
