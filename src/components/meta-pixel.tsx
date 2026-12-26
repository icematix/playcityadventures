"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "@/i18n/navigation";
import { CONSENT_EVENT, hasMarketingConsent, readBrowserConsent } from "@/lib/cookie-consent";
import { loadMetaPixel, normalizePixelId, revokeMetaPixel, trackMetaEvent } from "@/lib/meta-pixel";

export function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();
  const id = normalizePixelId(pixelId);
  const lastPath = useRef<string>("");

  useEffect(() => {
    if (!id) return;

    const sync = () => {
      if (!hasMarketingConsent(readBrowserConsent())) {
        revokeMetaPixel();
        lastPath.current = "";
        return;
      }
      if (!loadMetaPixel(id)) return;
      if (lastPath.current === pathname) return;
      lastPath.current = pathname;
      trackMetaEvent(id, "PageView");
    };

    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, [id, pathname]);

  return null;
}

export function useMetaPixelId(): string {
  if (typeof document === "undefined") return "";
  return normalizePixelId(document.documentElement.dataset.metaPixelId);
}
