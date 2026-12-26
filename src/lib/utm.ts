/** First-party UTM capture for checkout metadata and teaser leads. Functional attribution only. */

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

export const UTM_STORAGE_KEY = "pca_utm";
export const UTM_COOKIE = "pca_utm";
export const UTM_MAX_LENGTH = 100;

const STRIPE_UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

/** Keep printable campaign tokens; drop empty, oversized junk and control characters. */
export function sanitizeUtmValue(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .trim()
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .slice(0, UTM_MAX_LENGTH);
  if (!cleaned) return null;
  if (!/^[\w .+\-/%:@]+$/i.test(cleaned)) return null;
  return cleaned;
}

export function parseUtmFromSearch(search: string | URLSearchParams | null | undefined): UtmParams {
  const params = typeof search === "string" ? new URLSearchParams(search.startsWith("?") ? search.slice(1) : search) : search;
  if (!params) return {};
  const out: UtmParams = {};
  for (const key of UTM_KEYS) {
    const clean = sanitizeUtmValue(params.get(key));
    if (clean) out[key] = clean;
  }
  return out;
}

export function parseUtmRecord(input: unknown): UtmParams {
  if (!input || typeof input !== "object") return {};
  const source = input as Record<string, unknown>;
  const out: UtmParams = {};
  for (const key of UTM_KEYS) {
    const clean = sanitizeUtmValue(source[key]);
    if (clean) out[key] = clean;
  }
  return out;
}

export function hasUtm(utm: UtmParams): boolean {
  return UTM_KEYS.some((key) => Boolean(utm[key]));
}

export function serializeUtm(utm: UtmParams): string {
  const compact: UtmParams = {};
  for (const key of UTM_KEYS) {
    const clean = sanitizeUtmValue(utm[key]);
    if (clean) compact[key] = clean;
  }
  return JSON.stringify(compact);
}

export function deserializeUtm(raw: string | null | undefined): UtmParams {
  if (!raw) return {};
  try {
    return parseUtmRecord(JSON.parse(raw));
  } catch {
    return {};
  }
}

export function mergeUtm(existing: UtmParams, incoming: UtmParams): UtmParams {
  if (!hasUtm(incoming)) return parseUtmRecord(existing);
  return { ...parseUtmRecord(existing), ...incoming };
}

export function utmFromCookieHeader(cookieHeader: string | null | undefined): UtmParams {
  if (!cookieHeader) return {};
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq <= 0 || trimmed.slice(0, eq) !== UTM_COOKIE) continue;
    try {
      return deserializeUtm(decodeURIComponent(trimmed.slice(eq + 1)));
    } catch {
      return deserializeUtm(trimmed.slice(eq + 1));
    }
  }
  return {};
}

export function serializeUtmCookie(utm: UtmParams, secure = false): string {
  const parts = [`${UTM_COOKIE}=${encodeURIComponent(serializeUtm(utm))}`, "Path=/", "SameSite=Lax"];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function readStoredUtm(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const fromSession = deserializeUtm(sessionStorage.getItem(UTM_STORAGE_KEY));
    if (hasUtm(fromSession)) return fromSession;
  } catch {
    /* private mode */
  }
  return utmFromCookieHeader(typeof document === "undefined" ? "" : document.cookie);
}

export function storeUtm(utm: UtmParams): void {
  if (typeof window === "undefined" || !hasUtm(utm)) return;
  const clean = parseUtmRecord(utm);
  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, serializeUtm(clean));
  } catch {
    /* private mode */
  }
  if (typeof document !== "undefined") {
    const secure = location.protocol === "https:";
    document.cookie = serializeUtmCookie(clean, secure);
  }
}

/** Capture landing UTMs and keep the last non-empty set for this visit. */
export function captureUtmFromLocation(search = typeof window === "undefined" ? "" : window.location.search): UtmParams {
  const incoming = parseUtmFromSearch(search);
  const stored = mergeUtm(readStoredUtm(), incoming);
  if (hasUtm(stored)) storeUtm(stored);
  return stored;
}

/** Stripe metadata values for the four campaign keys, omitting empties. */
export function utmStripeMetadata(utm: UtmParams): Record<string, string> {
  const metadata: Record<string, string> = {};
  for (const key of STRIPE_UTM_KEYS) {
    const clean = sanitizeUtmValue(utm[key]);
    if (clean) metadata[key] = clean.slice(0, 500);
  }
  return metadata;
}

export function checkoutAttributionMetadata(input: {
  orderNumber: string;
  marketingConsent: boolean;
  utm?: UtmParams;
}): Record<string, string> {
  return {
    orderNumber: input.orderNumber.slice(0, 500),
    marketing_consent: input.marketingConsent ? "true" : "false",
    ...utmStripeMetadata(input.utm ?? {}),
  };
}
