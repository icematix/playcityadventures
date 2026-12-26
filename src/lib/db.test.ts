import assert from "node:assert/strict";
import test from "node:test";
import { getDb } from "./db";

const CLOUDFLARE_CONTEXT = Symbol.for("__cloudflare-context__");

type CloudflareGlobal = typeof globalThis & {
  [CLOUDFLARE_CONTEXT]?: { env: { DB: object }; cf: object; ctx: { waitUntil(): void; passThroughOnException(): void } };
};

function fakeD1() {
  return {
    prepare() {
      return {
        bind() {
          return this;
        },
        first: async () => null,
        all: async () => ({ results: [], success: true }),
        run: async () => ({ success: true }),
        raw: async () => [],
      };
    },
    batch: async () => [],
    exec: async () => ({ count: 0, duration: 0 }),
    dump: async () => new ArrayBuffer(0),
  };
}

function withD1Context<T>(db: object, run: () => T): T {
  const global = globalThis as CloudflareGlobal;
  const previous = global[CLOUDFLARE_CONTEXT];
  global[CLOUDFLARE_CONTEXT] = {
    env: { DB: db },
    cf: {},
    ctx: { waitUntil() {}, passThroughOnException() {} },
  };
  try {
    return run();
  } finally {
    if (previous === undefined) delete global[CLOUDFLARE_CONTEXT];
    else global[CLOUDFLARE_CONTEXT] = previous;
  }
}

test("D1 Prisma clients are not reused across separate request contexts", async () => {
  const db = fakeD1();
  // Workers reuse the same D1 binding object for every request on an isolate.
  const first = withD1Context(db, () => getDb());
  const second = withD1Context(db, () => getDb());
  assert.notEqual(first, second);
  await first.$disconnect();
  await second.$disconnect();
});

test("SQLite keeps one process-wide client for local dev and unit tests", () => {
  const global = globalThis as CloudflareGlobal;
  delete global[CLOUDFLARE_CONTEXT];
  assert.equal(getDb(), getDb());
});
