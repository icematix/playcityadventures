"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/cookie-consent";
import { trackGa4ViewItem, type Ga4Item } from "@/lib/ga4";
import { useGa4MeasurementId } from "./google-analytics";

export function GaViewItem({
  itemId,
  itemName,
  itemCategory,
  price,
}: {
  itemId: string;
  itemName: string;
  itemCategory: string;
  price: number;
}) {
  const measurementId = useGa4MeasurementId();

  useEffect(() => {
    const fire = () => {
      const items: Ga4Item[] = [
        {
          item_id: itemId,
          item_name: itemName,
          item_category: itemCategory,
          price,
          quantity: 1,
        },
      ];
      trackGa4ViewItem(measurementId, { currency: "EUR", value: price, items });
    };
    fire();
    window.addEventListener(CONSENT_EVENT, fire);
    return () => window.removeEventListener(CONSENT_EVENT, fire);
  }, [measurementId, itemId, itemName, itemCategory, price]);

  return null;
}
