"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/cookie-consent";
import { purchaseEventId, trackMetaEvent } from "@/lib/meta-pixel";
import { useMetaPixelId } from "./meta-pixel";

export function MetaPurchase({
  orderNumber,
  value,
  contentIds,
  numItems,
}: {
  orderNumber: string;
  value: number;
  contentIds: string[];
  numItems: number;
}) {
  const pixelId = useMetaPixelId();

  useEffect(() => {
    const fire = () => {
      const key = `pca_purchase_${orderNumber}`;
      try {
        if (sessionStorage.getItem(key) === "1") return;
      } catch {
        /* private mode: still try to fire once this mount */
      }
      const sent = trackMetaEvent(
        pixelId,
        "Purchase",
        {
          value,
          currency: "EUR",
          content_ids: contentIds,
          num_items: numItems,
          content_type: "product",
        },
        purchaseEventId(orderNumber),
      );
      if (!sent) return;
      try {
        sessionStorage.setItem(key, "1");
      } catch {
        /* ignore */
      }
    };
    fire();
    window.addEventListener(CONSENT_EVENT, fire);
    return () => window.removeEventListener(CONSENT_EVENT, fire);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pixelId, orderNumber, value, contentIds.join(","), numItems]);

  return null;
}
