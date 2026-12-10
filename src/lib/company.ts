export type CompanyProfile = {
  legalName: string;
  address: string;
  enterpriseNumber: string;
  vatNumber: string;
  email: string;
};

export function company(): CompanyProfile {
  return {
    legalName: process.env.COMPANY_LEGAL_NAME?.trim() || "The Botanist BV",
    address: process.env.COMPANY_ADDRESS?.trim() || "Lippenslaan 278, 8300 Knokke-Heist, Belgium",
    enterpriseNumber: process.env.COMPANY_ENTERPRISE_NUMBER?.trim() || "0690.980.290",
    vatNumber: process.env.COMPANY_VAT_NUMBER?.trim() || "BE 0690.980.290",
    email: process.env.COMPANY_EMAIL?.trim() || "info@playcityadventures.com",
  };
}

export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://127.0.0.1:4317";
  return raw.replace(/\/$/, "");
}

export function paymentsMode(): "simulate" | "stripe" {
  return process.env.PAYMENTS_MODE === "stripe" ? "stripe" : "simulate";
}

export function stripeIsTestKey(): boolean {
  const key = process.env.STRIPE_SECRET_KEY || "";
  return key.startsWith("sk_test_");
}

export type Readiness = {
  id: string;
  ok: boolean;
};

export function readiness(): Readiness[] {
  return [
    { id: "payments", ok: paymentsMode() === "stripe" && Boolean(process.env.STRIPE_SECRET_KEY) },
    { id: "webhook", ok: Boolean(process.env.STRIPE_WEBHOOK_SECRET) },
    { id: "email", ok: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM) },
    { id: "vat", ok: Boolean(process.env.COMPANY_VAT_NUMBER && process.env.COMPANY_ENTERPRISE_NUMBER) },
    { id: "address", ok: Boolean(process.env.COMPANY_ADDRESS && process.env.COMPANY_EMAIL) },
    { id: "secret", ok: Boolean(process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 32) },
    { id: "admin", ok: Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 12) },
    { id: "index", ok: process.env.SITE_INDEXABLE === "true" },
  ];
}
