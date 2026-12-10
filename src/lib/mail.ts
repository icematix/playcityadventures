import { company, siteUrl } from "./company";
import { isLocale } from "./locales";
import { renderOrderMail, type OrderMailLine } from "./order-mail";

export type OrderMail = {
  to: string;
  orderNumber: string;
  locale: string;
  token: string;
  grossCents: number;
  isTest: boolean;
  items: OrderMailLine[];
};

export async function sendOrderMail(mail: OrderMail): Promise<{ sent: boolean; reason?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    console.error("order_mail_not_configured", { hasKey: Boolean(key), hasFrom: Boolean(from) });
    return { sent: false, reason: "email_not_configured" };
  }

  const locale = isLocale(mail.locale) ? mail.locale : "en";
  const seller = company();
  const message = renderOrderMail({
    orderNumber: mail.orderNumber,
    locale,
    link: `${siteUrl()}/${locale}/orders/${mail.orderNumber}?t=${encodeURIComponent(mail.token)}`,
    lookupLink: `${siteUrl()}/${locale}/orders/lookup`,
    grossCents: mail.grossCents,
    isTest: mail.isTest,
    items: mail.items,
    seller,
  });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: from.includes("<") ? from : `City Adventures <${from}>`,
      to: [mail.to],
      reply_to: seller.email || undefined,
      subject: message.subject,
      html: message.html,
      text: message.text,
    }),
  });

  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    console.error("order_mail_rejected", { order: mail.orderNumber, status: response.status, detail });
    return { sent: false, reason: "email_provider_rejected" };
  }
  console.log("order_mail_sent", { order: mail.orderNumber });
  return { sent: true };
}

export async function sendPartnerWelcome(input: {
  to: string;
  venue: string;
  code: string;
  password: string;
  slug: string;
}): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return;
  const link = `${siteUrl()}/en/p/${input.slug}`;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: `City Adventures — ${input.venue}`,
      text: [
        `${input.venue} is live.`,
        ``,
        `Guest page: ${link}`,
        `Partner login: ${input.to}`,
        `Password: ${input.password}`,
        `Code: ${input.code}`,
        ``,
        `Commission is 30% of the net amount. Payouts are manual and never automatic.`,
        `Save this password. It is not shown again.`,
      ].join("\n"),
    }),
  });
}

export async function sendPartnerApplicationNotice(input: {
  venue: string;
  email: string;
  code: string;
}): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = company().email;
  if (!key || !from || !to) return;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Partner application ${input.code}`,
      text: `${input.venue} (${input.email}) applied. Code ${input.code}. Review it in the shop admin.`,
    }),
  }).catch(() => undefined);
}
