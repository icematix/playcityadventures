"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/cookie-consent";
import { trackGa4Purchase, type Ga4Item } from "@/lib/ga4";
import { useGa4MeasurementId } from "./google-analytics";

export function GaPurchase({
  transactionId,
  value,
  items,
}: {
  transactionId: string;
  value: number;
  items?: Ga4Item[];
}) {
  const measurementId = useGa4MeasurementId();
  const itemsKey = items?.map((item) => `${item.item_id}:${item.quantity}:${item.price ?? ""}`).join(",") ?? "";

  useEffect(() => {
    const fire = () => {
      trackGa4Purchase(measurementId, {
        transactionId,
        value,
        currency: "EUR",
        items,
      });
    };
    fire();
    window.addEventListener(CONSENT_EVENT, fire);
    return () => window.removeEventListener(CONSENT_EVENT, fire);
    // items is a short list from the server; itemsKey keeps the effect stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measurementId, transactionId, value, itemsKey]);

  return null;
}
