"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { useCart } from "@/components/cart-provider";
import { useGa4MeasurementId } from "@/components/google-analytics";
import { CONSENT_EVENT, hasMarketingConsent, readBrowserConsent } from "@/lib/cookie-consent";
import { trackGa4Event } from "@/lib/ga4";
import { credits, JOURNEY_KEY, leadingTouch, readJourney, trafficChannel, withClick, withView, type GuideEvent, type Journey, type TrafficChannel } from "../journey";

const CHANNEL_KEY = "pca_guide_channel";
const consented = () => hasMarketingConsent(readBrowserConsent());

function load(): Journey {
  try {
    return readJourney(localStorage.getItem(JOURNEY_KEY), Date.now());
  } catch {
    return { touches: [], sent: [] };
  }
}
function store(journey: Journey) {
  try {
    localStorage.setItem(JOURNEY_KEY, JSON.stringify(journey));
  } catch {
    /* private mode */
  }
}

/** The channel of this visit: worked out on the first page, remembered for the tab. */
function visitChannel(): TrafficChannel {
  let kept: string | null = null;
  try {
    kept = sessionStorage.getItem(CHANNEL_KEY);
  } catch {
    /* private mode */
  }
  if (kept) return kept as TrafficChannel;
  const query = new URLSearchParams(window.location.search);
  let referrerHost = "";
  try {
    referrerHost = document.referrer ? new URL(document.referrer).hostname : "";
  } catch {
    /* unreadable referrer */
  }
  if (referrerHost === window.location.hostname) referrerHost = "";
  const channel = trafficChannel({
    referrerHost,
    medium: query.get("utm_medium") ?? undefined,
    source: query.get("utm_source") ?? undefined,
    partner: query.has("ref"),
    clickId: ["gclid", "fbclid", "msclkid", "gbraid", "wbraid", "ttclid"].some((name) => query.has(name) && !(name === "fbclid" && !query.has("utm_medium"))),
  });
  try {
    sessionStorage.setItem(CHANNEL_KEY, channel);
  } catch {
    /* private mode */
  }
  return channel;
}

function send(body: Record<string, unknown>) {
  void fetch("/api/seo-track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true }).catch(() => undefined);
}

function useReport() {
  const measurementId = useGa4MeasurementId();
  return useCallback(
    (event: GuideEvent, guide: string, locale: string, channel: TrafficChannel, extra: Record<string, unknown> = {}) => {
      if (!consented()) return;
      trackGa4Event(measurementId, event, { guide, guide_language: locale, guide_channel: channel, ...extra });
      send({ event, guide, locale, channel });
    },
    [measurementId],
  );
}

/** On a guide: the view, how far it was read, and clicks on games and the free trial. */
export function GuideTracker({ guide, locale }: { guide: string; locale: string }) {
  const report = useReport();
  useEffect(() => {
    let viewed = false;
    const depths = new Set<number>();
    const view = () => {
      if (viewed || !consented()) return;
      viewed = true;
      const channel = visitChannel();
      store(withView(load(), { guide, locale, channel }, Date.now()));
      report("guide_view", guide, locale, channel);
    };
    const onScroll = () => {
      if (!viewed) return;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const depth = height > 0 ? (window.scrollY / height) * 100 : 100;
      for (const mark of [50, 90]) {
        if (depth < mark || depths.has(mark)) continue;
        depths.add(mark);
        // One counted event per visit; the percentage goes to Google Analytics.
        if (mark === 50) report("guide_scroll", guide, locale, visitChannel(), { percent_scrolled: 50 });
      }
      if (depths.has(90)) window.removeEventListener("scroll", onScroll);
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-guide-product],[data-guide-trial]") : null;
      if (!target || !consented()) return;
      view();
      const product = target.dataset.guideProduct;
      store(withClick(load(), guide, locale, Date.now()));
      if (product) report("guide_product_click", guide, locale, visitChannel(), { item_id: product });
      else report("guide_free_trial_click", guide, locale, visitChannel());
    };
    view();
    window.addEventListener(CONSENT_EVENT, view);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(CONSENT_EVENT, view);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
    };
  }, [guide, locale, report]);
  return null;
}

/**
 * In the site layout, on every page: follows a reader of a guide to the cart, the checkout and the
 * order page. It only watches; the cart and the checkout themselves are untouched.
 */
export function GuideJourney() {
  const pathname = usePathname();
  const { lines, ready } = useCart();
  const report = useReport();
  const known = useRef<Set<string> | null>(null);

  useEffect(() => {
    const onConsent = () => {
      if (consented()) {
        visitChannel();
        return;
      }
      try {
        localStorage.removeItem(JOURNEY_KEY);
        sessionStorage.removeItem(CHANNEL_KEY);
      } catch {
        /* private mode */
      }
    };
    if (consented()) visitChannel();
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const now = new Set(lines.map((line) => line.slug));
    const before = known.current;
    known.current = now;
    if (!before || !consented()) return;
    const added = [...now].filter((slug) => !before.has(slug));
    if (added.length === 0) return;
    const journey = load();
    const touch = leadingTouch(journey) ?? journey.touches.at(-1);
    if (touch) report("guide_add_to_cart", touch.guide, touch.locale, touch.channel, { item_id: added[0] });
  }, [lines, ready, report]);

  useEffect(() => {
    if (!consented()) return;
    const journey = load();
    if (journey.touches.length === 0) return;
    const touch = leadingTouch(journey) ?? journey.touches[journey.touches.length - 1];
    const once = (mark: string) => {
      if (journey.sent.includes(mark)) return false;
      store({ ...journey, sent: [...journey.sent, mark] });
      return true;
    };
    if (/^\/[a-z]{2}\/checkout\/?$/.test(pathname)) {
      const hour = Math.floor(Date.now() / 3_600_000);
      if (once(`checkout:${hour}`)) report("guide_checkout_started", touch.guide, touch.locale, touch.channel);
      return;
    }
    const order = /^\/[a-z]{2}\/orders\/([A-Za-z0-9-]+)\/?$/.exec(pathname)?.[1];
    const token = new URLSearchParams(window.location.search).get("t");
    if (!order || order === "lookup" || !token || journey.sent.includes(`order:${order}`)) return;
    // A payment can be confirmed a few seconds after the buyer returns, so an early refusal is tried again.
    let tries = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const attempt = async () => {
      tries += 1;
      const response = await fetch("/api/seo-track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "guide_purchase", order, token, credits: credits(journey) }),
      }).catch(() => null);
      const result = response?.ok ? ((await response.json().catch(() => null)) as { result?: string } | null)?.result : undefined;
      if (result === "stored" || result === "known") {
        // No amount here: Google Analytics already gets it once, from the shop's own purchase event.
        if (once(`order:${order}`) && result === "stored") {
          trackGa4Event(document.documentElement.dataset.ga4MeasurementId ?? "", "guide_purchase", { guide: touch.guide, guide_language: touch.locale, guide_channel: touch.channel, order_id: order });
        }
      } else if (tries < 3) timer = setTimeout(attempt, 6000);
    };
    void attempt();
    return () => clearTimeout(timer);
  }, [pathname, report]);

  return null;
}
