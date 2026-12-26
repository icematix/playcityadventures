/**
 * Optional Meta Conversions API helper. Zero dependencies: Web Crypto SHA-256 and fetch.
 * No-ops when the access token or pixel ID is missing, or when marketing consent is false.
 * Never throws to the caller. Always drains the Graph API response body (Cloudflare Workers).
 */

export const META_CAPI_GRAPH_VERSION = "v21.0";

export type MetaCapiEventName = "Purchase" | "Lead";

export type MetaCapiCustomData = {
  value?: number;
  currency?: string;
  content_ids?: string[];
  content_name?: string;
  content_category?: string;
  content_type?: string;
  num_items?: number;
};

export type MetaCapiEventInput = {
  eventName: MetaCapiEventName;
  eventId: string;
  eventSourceUrl?: string;
  email?: string;
  marketingConsent: boolean;
  customData?: MetaCapiCustomData;
  clientIp?: string;
  userAgent?: string;
};

export type MetaCapiConfig = {
  pixelId: string;
  accessToken: string;
  testEventCode: string;
};

export function metaCapiConfig(env: Record<string, string | undefined> = process.env): MetaCapiConfig | null {
  const pixelId = (env.META_PIXEL_ID || env.NEXT_PUBLIC_META_PIXEL_ID || "").trim();
  const accessToken = (env.META_CAPI_ACCESS_TOKEN || "").trim();
  if (!pixelId || !accessToken) return null;
  return {
    pixelId,
    accessToken,
    testEventCode: (env.META_CAPI_TEST_EVENT_CODE || "").trim(),
  };
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Meta requires lowercase, trimmed email before hashing. */
export async function hashMetaEmail(email: string): Promise<string> {
  return sha256Hex(email.trim().toLowerCase());
}

export async function buildMetaCapiPayload(
  input: MetaCapiEventInput,
  testEventCode = "",
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<Record<string, unknown> | null> {
  if (!input.marketingConsent) return null;
  const userData: Record<string, unknown> = {};
  if (input.email?.trim()) userData.em = [await hashMetaEmail(input.email)];
  if (input.clientIp) userData.client_ip_address = input.clientIp;
  if (input.userAgent) userData.client_user_agent = input.userAgent.slice(0, 512);

  const event: Record<string, unknown> = {
    event_name: input.eventName,
    event_time: nowSeconds,
    event_id: input.eventId,
    action_source: "website",
    user_data: userData,
  };
  if (input.eventSourceUrl) event.event_source_url = input.eventSourceUrl;
  if (input.customData && Object.keys(input.customData).length > 0) event.custom_data = input.customData;

  const payload: Record<string, unknown> = { data: [event] };
  if (testEventCode) payload.test_event_code = testEventCode;
  return payload;
}

async function drain(response: Response): Promise<string> {
  try {
    return await response.text();
  } catch {
    try {
      await response.body?.cancel();
    } catch {
      /* already closed */
    }
    return "";
  }
}

export async function sendMetaCapiEvent(input: MetaCapiEventInput): Promise<boolean> {
  try {
    if (!input.marketingConsent) return false;
    const config = metaCapiConfig();
    if (!config) return false;
    const payload = await buildMetaCapiPayload(input, config.testEventCode);
    if (!payload) return false;

    const url = `https://graph.facebook.com/${META_CAPI_GRAPH_VERSION}/${encodeURIComponent(config.pixelId)}/events`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.accessToken}`,
      },
      body: JSON.stringify(payload),
    });
    const body = await drain(response);
    if (!response.ok) {
      console.error("meta_capi_failed", input.eventName, response.status, body.slice(0, 180));
      return false;
    }
    return true;
  } catch (error) {
    console.error("meta_capi_failed", input.eventName, error instanceof Error ? error.message : "error");
    return false;
  }
}

export async function sendMetaPurchase(input: {
  orderNumber: string;
  email: string;
  valueEur: number;
  contentIds: string[];
  numItems: number;
  marketingConsent: boolean;
  eventSourceUrl?: string;
}): Promise<boolean> {
  return sendMetaCapiEvent({
    eventName: "Purchase",
    eventId: `purchase_${input.orderNumber}`,
    email: input.email,
    marketingConsent: input.marketingConsent,
    eventSourceUrl: input.eventSourceUrl,
    customData: {
      value: input.valueEur,
      currency: "EUR",
      content_ids: input.contentIds,
      content_type: "product",
      num_items: input.numItems,
    },
  });
}

export async function sendMetaLead(input: {
  eventId: string;
  email: string;
  marketingConsent: boolean;
  eventSourceUrl?: string;
  clientIp?: string;
  userAgent?: string;
}): Promise<boolean> {
  return sendMetaCapiEvent({
    eventName: "Lead",
    eventId: input.eventId,
    email: input.email,
    marketingConsent: input.marketingConsent,
    eventSourceUrl: input.eventSourceUrl,
    clientIp: input.clientIp,
    userAgent: input.userAgent,
    customData: {
      content_name: "Bruges 3-Stop Free Teaser",
      content_category: "free-teaser",
    },
  });
}
