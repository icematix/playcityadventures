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
 * One client per D1 binding for the life of the Worker isolate. Building a
 * PrismaClient costs several milliseconds of CPU, so it must not happen on
 * every query (React's cache() only memoises inside a page render, not in
 * route handlers).
 */
const d1Clients = new WeakMap<object, PrismaClient>();

export const getDb = cache(() => {
  const bindings = shopBindings();
  if (bindings?.DB) {
    let client = d1Clients.get(bindings.DB);
    if (!client) {
      client = new PrismaClient({ adapter: new PrismaD1(bindings.DB) });
      d1Clients.set(bindings.DB, client);
    }
    return client;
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
