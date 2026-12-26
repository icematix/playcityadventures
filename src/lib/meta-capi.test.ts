import assert from "node:assert/strict";
import test from "node:test";
import {
  buildMetaCapiPayload,
  hashMetaEmail,
  metaCapiConfig,
  sendMetaCapiEvent,
  sha256Hex,
} from "./meta-capi";

test("SHA-256 hashing matches the Meta email normalisation", async () => {
  const hashed = await hashMetaEmail("  Test@Example.COM ");
  assert.equal(hashed, await sha256Hex("test@example.com"));
  assert.equal(hashed.length, 64);
  assert.match(hashed, /^[a-f0-9]+$/);
  // Known digest for "test@example.com"
  assert.equal(hashed, "973dfe463ec85785f5f95af5ba3906eedb2d931c24e69824a89ea65dba4e813b");
});

test("CAPI config no-ops without a token or pixel ID", () => {
  assert.equal(metaCapiConfig({}), null);
  assert.equal(metaCapiConfig({ META_CAPI_ACCESS_TOKEN: "tok" }), null);
  assert.equal(metaCapiConfig({ NEXT_PUBLIC_META_PIXEL_ID: "1234567890" }), null);
  assert.deepEqual(
    metaCapiConfig({
      META_PIXEL_ID: "1234567890",
      META_CAPI_ACCESS_TOKEN: "tok",
      META_CAPI_TEST_EVENT_CODE: "TEST123",
    }),
    { pixelId: "1234567890", accessToken: "tok", testEventCode: "TEST123" },
  );
  assert.equal(
    metaCapiConfig({ NEXT_PUBLIC_META_PIXEL_ID: "99999", META_CAPI_ACCESS_TOKEN: "tok" })?.pixelId,
    "99999",
  );
});

test("CAPI payload is omitted without marketing consent and hashes email when allowed", async () => {
  const denied = await buildMetaCapiPayload({
    eventName: "Lead",
    eventId: "lead_1",
    email: "Guest@Example.com",
    marketingConsent: false,
  });
  assert.equal(denied, null);

  const allowed = await buildMetaCapiPayload(
    {
      eventName: "Purchase",
      eventId: "purchase_CA-1001",
      email: "Guest@Example.com",
      marketingConsent: true,
      eventSourceUrl: "https://playcityadventures.com/en/orders/CA-1001",
      customData: { value: 19.95, currency: "EUR", content_ids: ["bruges-kids"], num_items: 1 },
    },
    "TEST99",
    1_700_000_000,
  );
  assert.ok(allowed);
  const data = (allowed.data as Record<string, unknown>[])[0];
  assert.equal(data.event_name, "Purchase");
  assert.equal(data.event_id, "purchase_CA-1001");
  assert.equal(data.event_time, 1_700_000_000);
  assert.equal(data.action_source, "website");
  assert.deepEqual((data.user_data as { em: string[] }).em, [await hashMetaEmail("guest@example.com")]);
  assert.equal(allowed.test_event_code, "TEST99");
});

test("sendMetaCapiEvent no-ops without consent or config and drains the response body", async () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = {
    META_PIXEL_ID: process.env.META_PIXEL_ID,
    NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
    META_CAPI_ACCESS_TOKEN: process.env.META_CAPI_ACCESS_TOKEN,
  };
  let fetches = 0;
  let drained = false;
  globalThis.fetch = (async () => {
    fetches += 1;
    return {
      ok: true,
      status: 200,
      text: async () => {
        drained = true;
        return "{\"events_received\":1}";
      },
      body: { cancel: async () => undefined },
    } as unknown as Response;
  }) as typeof fetch;

  try {
    delete process.env.META_PIXEL_ID;
    delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    delete process.env.META_CAPI_ACCESS_TOKEN;
    assert.equal(
      await sendMetaCapiEvent({
        eventName: "Lead",
        eventId: "lead_x",
        email: "a@b.co",
        marketingConsent: true,
      }),
      false,
    );
    assert.equal(fetches, 0);

    process.env.META_PIXEL_ID = "1234567890";
    process.env.META_CAPI_ACCESS_TOKEN = "secret-token";
    assert.equal(
      await sendMetaCapiEvent({
        eventName: "Lead",
        eventId: "lead_x",
        email: "a@b.co",
        marketingConsent: false,
      }),
      false,
    );
    assert.equal(fetches, 0);

    assert.equal(
      await sendMetaCapiEvent({
        eventName: "Lead",
        eventId: "lead_x",
        email: "a@b.co",
        marketingConsent: true,
      }),
      true,
    );
    assert.equal(fetches, 1);
    assert.equal(drained, true);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(originalEnv)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
