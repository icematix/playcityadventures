import { cookies } from "next/headers";
import { readPayload, signPayload } from "./secrets";

const ADMIN = "ca_admin";
const PARTNER = "ca_partner";
const WEEK = 7 * 24 * 60 * 60 * 1000;

function cookieBase() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  };
}

export async function setAdminSession() {
  const jar = await cookies();
  jar.set(ADMIN, signPayload({ role: "admin" }, WEEK), cookieBase());
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(ADMIN);
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  const payload = readPayload(jar.get(ADMIN)?.value);
  return payload?.role === "admin";
}

export async function setPartnerSession(partnerId: string) {
  const jar = await cookies();
  jar.set(PARTNER, signPayload({ role: "partner", partnerId }, WEEK), cookieBase());
}

export async function clearPartnerSession() {
  const jar = await cookies();
  jar.delete(PARTNER);
}

export async function partnerIdFromSession(): Promise<string | null> {
  const jar = await cookies();
  const payload = readPayload(jar.get(PARTNER)?.value);
  if (payload?.role !== "partner") return null;
  return typeof payload.partnerId === "string" ? payload.partnerId : null;
}

export async function referralCode(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get("ca_ref")?.value;
  if (!value || !/^[A-Z0-9-]{3,24}$/.test(value)) return null;
  return value;
}

export async function referralSessionId(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get("ca_sid")?.value;
  if (!value || !/^c[a-z0-9]{8,}$/i.test(value)) return null;
  return value;
}
