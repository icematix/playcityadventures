import assert from "node:assert/strict";
import test from "node:test";
import { legalDocument } from "../content/legal";
import {
  GA4_CONSENT_DENIED,
  GA4_CONSENT_GRANTED,
  GA4_DEFAULT_MEASUREMENT_ID,
  GA4_GTAG_SRC,
  ga4PurchaseAlreadySent,
  ga4PurchaseStorageKey,
  loadGa4,
  markGa4PurchaseSent,
  normalizeGa4MeasurementId,
  resetGa4ForTests,
  resolveGa4MeasurementId,
  revokeGa4,
  shouldLoadGa4,
  trackGa4Event,
  trackGa4Purchase,
} from "./ga4";

type ScriptEl = {
  async: boolean;
  src: string;
  dataset: { pcaGa4?: string };
};

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key: string, value: string) {
      data[key] = value;
    },
    data,
  };
}

function installBrowser(consent: string | null) {
  const scripts: ScriptEl[] = [];
  const cookie = consent ? `pca_cookie_consent=${consent}` : "";
  const documentMock = {
    cookie,
    title: "Play City Adventures",
    head: {
      appendChild(el: ScriptEl) {
        scripts.push(el);
      },
    },
    querySelector(selector: string) {
      const match = selector.match(/^script\[data-pca-ga4="([^"]+)"\]$/);
      if (!match) return null;
      return scripts.find((script) => script.dataset.pcaGa4 === match[1]) ?? null;
    },
    createElement() {
      return { async: false, src: "", dataset: {} as { pcaGa4?: string } };
    },
    documentElement: { dataset: {} as Record<string, string> },
  };
  const windowMock = {
    dataLayer: undefined as unknown[] | undefined,
    gtag: undefined as ((...args: unknown[]) => void) | undefined,
    location: { href: "https://playcityadventures.com/nl", protocol: "https:" },
  };
  Object.defineProperty(globalThis, "document", { configurable: true, value: documentMock });
  Object.defineProperty(globalThis, "window", { configurable: true, value: windowMock });
  Object.defineProperty(globalThis, "location", { configurable: true, value: windowMock.location });
  resetGa4ForTests();
  return { scripts, documentMock, windowMock };
}

function uninstallBrowser() {
  resetGa4ForTests();
  Reflect.deleteProperty(globalThis, "document");
  Reflect.deleteProperty(globalThis, "window");
  Reflect.deleteProperty(globalThis, "location");
}

test("GA4 measurement IDs accept the live stream and reject junk", () => {
  assert.equal(normalizeGa4MeasurementId("G-XR3SZW1MYL"), "G-XR3SZW1MYL");
  assert.equal(normalizeGa4MeasurementId(" g-xr3szw1myl "), "G-XR3SZW1MYL");
  assert.equal(normalizeGa4MeasurementId("UA-123"), "");
  assert.equal(normalizeGa4MeasurementId(""), "");
  assert.equal(normalizeGa4MeasurementId(undefined), "");
  assert.equal(resolveGa4MeasurementId(undefined), GA4_DEFAULT_MEASUREMENT_ID);
  assert.equal(resolveGa4MeasurementId(""), GA4_DEFAULT_MEASUREMENT_ID);
  assert.equal(resolveGa4MeasurementId("not-an-id"), GA4_DEFAULT_MEASUREMENT_ID);
  assert.equal(resolveGa4MeasurementId("G-TESTSTREAM1"), "G-TESTSTREAM1");
});

test("GA4 loads only with a measurement ID and optional-cookie consent", () => {
  assert.equal(shouldLoadGa4(GA4_DEFAULT_MEASUREMENT_ID, "all"), true);
  assert.equal(shouldLoadGa4(GA4_DEFAULT_MEASUREMENT_ID, "necessary"), false);
  assert.equal(shouldLoadGa4(GA4_DEFAULT_MEASUREMENT_ID, null), false);
  assert.equal(shouldLoadGa4("", "all"), false);
  assert.equal(shouldLoadGa4("UA-1", "all"), false);
});

test("gtag.js is not requested when consent is missing or necessary", () => {
  for (const consent of [null, "necessary"] as const) {
    const { scripts } = installBrowser(consent);
    try {
      assert.equal(loadGa4(GA4_DEFAULT_MEASUREMENT_ID), false);
      assert.equal(scripts.length, 0);
      assert.equal(trackGa4Event(GA4_DEFAULT_MEASUREMENT_ID, "page_view"), false);
    } finally {
      uninstallBrowser();
    }
  }
});

test("consent all loads gtag.js, grants Consent Mode v2, and can later deny", () => {
  const { scripts, windowMock } = installBrowser("all");
  try {
    assert.equal(loadGa4(GA4_DEFAULT_MEASUREMENT_ID), true);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0]?.src, `${GA4_GTAG_SRC}?id=${GA4_DEFAULT_MEASUREMENT_ID}`);
    assert.equal(typeof windowMock.gtag, "function");
    const queued = (windowMock.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
    assert.deepEqual(queued[0], ["consent", "default", { ...GA4_CONSENT_GRANTED }]);
    assert.equal(queued.some((entry) => entry[0] === "config" && entry[1] === GA4_DEFAULT_MEASUREMENT_ID), true);
    const config = queued.find((entry) => entry[0] === "config");
    assert.deepEqual(config?.[2], { send_page_view: false });

    revokeGa4(GA4_DEFAULT_MEASUREMENT_ID);
    const afterRevoke = (windowMock.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));
    assert.deepEqual(afterRevoke.at(-1), ["consent", "update", { ...GA4_CONSENT_DENIED }]);
    assert.equal((windowMock as unknown as Record<string, unknown>)[`ga-disable-${GA4_DEFAULT_MEASUREMENT_ID}`], true);

    const doc = (globalThis as unknown as { document: { cookie: string } }).document;
    doc.cookie = "pca_cookie_consent=necessary";
    assert.equal(trackGa4Event(GA4_DEFAULT_MEASUREMENT_ID, "view_item", { currency: "EUR" }), false);
  } finally {
    uninstallBrowser();
  }
});

test("purchase events dedupe per transaction_id in session storage", () => {
  const storage = memoryStorage();
  assert.equal(ga4PurchaseStorageKey("CA-1001"), "pca_ga4_purchase_CA-1001");
  assert.equal(ga4PurchaseAlreadySent("CA-1001", storage), false);
  markGa4PurchaseSent("CA-1001", storage);
  assert.equal(ga4PurchaseAlreadySent("CA-1001", storage), true);
  assert.equal(ga4PurchaseAlreadySent("CA-1002", storage), false);

  const { windowMock } = installBrowser("all");
  const session = memoryStorage();
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: session });
  try {
    assert.equal(
      trackGa4Purchase(GA4_DEFAULT_MEASUREMENT_ID, {
        transactionId: "CA-2002",
        value: 19.95,
        currency: "EUR",
        items: [{ item_id: "bruges-kids", item_name: "Bruges Kids", price: 9.95, quantity: 1 }],
      }),
      true,
    );
    const first = (windowMock.dataLayer ?? []).filter((entry) => Array.from(entry as ArrayLike<unknown>)[1] === "purchase");
    assert.equal(first.length, 1);
    assert.equal(
      trackGa4Purchase(GA4_DEFAULT_MEASUREMENT_ID, {
        transactionId: "CA-2002",
        value: 19.95,
        currency: "EUR",
      }),
      false,
    );
    const second = (windowMock.dataLayer ?? []).filter((entry) => Array.from(entry as ArrayLike<unknown>)[1] === "purchase");
    assert.equal(second.length, 1);
  } finally {
    Reflect.deleteProperty(globalThis, "sessionStorage");
    uninstallBrowser();
  }
});

test("cookie policy lists Google Analytics 4 cookies in all four languages", () => {
  for (const locale of ["nl", "en", "fr", "de"] as const) {
    const doc = legalDocument("cookies", locale);
    assert.ok(doc);
    const text = doc!.paragraphs.join("\n");
    assert.match(text, /Google Analytics 4/);
    assert.match(text, /_ga/);
    assert.match(text, /_ga_\*/);
    assert.match(text, /Meta/);
  }
});
