"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/cookie-consent";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { useMetaPixelId } from "./meta-pixel";

export function MetaViewContent({
  contentName,
  contentIds,
  contentType,
  value,
}: {
  contentName: string;
  contentIds: string[];
  contentType: "product" | "product_group";
  value?: number;
}) {
  const pixelId = useMetaPixelId();

  useEffect(() => {
    const fire = () => {
      const data: Record<string, unknown> = {
        content_name: contentName,
        content_ids: contentIds,
        content_type: contentType,
        currency: "EUR",
      };
      if (typeof value === "number") data.value = value;
      trackMetaEvent(pixelId, "ViewContent", data);
    };
    fire();
    window.addEventListener(CONSENT_EVENT, fire);
    return () => window.removeEventListener(CONSENT_EVENT, fire);
    // contentIds is a short list from the server; join so the effect stays stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pixelId, contentName, contentIds.join(","), contentType, value]);

  return null;
}
