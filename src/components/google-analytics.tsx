"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { CONSENT_EVENT, hasMarketingConsent, readBrowserConsent } from "@/lib/cookie-consent";
import {
  loadGa4,
  normalizeGa4MeasurementId,
  revokeGa4,
  trackGa4PageView,
} from "@/lib/ga4";

function GoogleAnalyticsTracker({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const id = normalizeGa4MeasurementId(measurementId);
  const lastHit = useRef("");

  useEffect(() => {
    if (!id) return;

    const sync = () => {
      if (!hasMarketingConsent(readBrowserConsent())) {
        revokeGa4(id);
        lastHit.current = "";
        return;
      }
      if (!loadGa4(id)) return;
      const search = searchParams?.toString() ?? "";
      const pagePath = search ? `${pathname}?${search}` : pathname;
      if (lastHit.current === pagePath) return;
      lastHit.current = pagePath;
      trackGa4PageView(id, pagePath);
    };

    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, [id, pathname, searchParams]);

  return null;
}

export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  return (
    <Suspense fallback={null}>
      <GoogleAnalyticsTracker measurementId={measurementId} />
    </Suspense>
  );
}

export function useGa4MeasurementId(): string {
  if (typeof document === "undefined") return "";
  return normalizeGa4MeasurementId(document.documentElement.dataset.ga4MeasurementId);
}
