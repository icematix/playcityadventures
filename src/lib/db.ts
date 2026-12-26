import { PrismaD1 } from "@prisma/adapter-d1";
import { PrismaClient } from "@prisma/client";
import { cache } from "react";
import { shopBindings } from "./cloudflare";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function sqliteClient() {
  const client =
    globalForPrisma.prisma ??
    new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
  return client;
}

/**
 * D1 `PrismaClient` instances stay on the request that created them. Cloudflare
 * Workers reuse an isolate across requests, and `bindings.DB` is the same object
 * every time, so a module-scope client would keep Prisma's lazy query promises
 * on an earlier request's I/O context. Later requests then hang until workerd
 * cancels them with 1101.
 *
 * `React.cache()` reuses one client inside a single Server Component render.
 * Route handlers that miss that cache open a fresh client per `getDb()` call.
 * SQLite in `next dev` and the unit tests still reuses one process-wide client.
 */
export const getDb = cache(() => {
  const bindings = shopBindings();
  if (bindings?.DB) {
    return new PrismaClient({ adapter: new PrismaD1(bindings.DB) });
  }
  return sqliteClient();
});

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getDb();
    const value = Reflect.get(client, prop, receiver) as unknown;
    return typeof value === "function" ? (value as (...args: unknown[]) => unknown).bind(client) : value;
  },
});
