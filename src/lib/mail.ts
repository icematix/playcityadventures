import { company, siteUrl } from "./company";

export type OrderMail = {
  to: string;
  orderNumber: string;
  locale: string;
  token: string;
  grossCents: number;
};

export async function sendOrderMail(mail: OrderMail): Promise<{ sent: boolean; reason?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { sent: false, reason: "email_not_configured" };

  const link = `${siteUrl()}/${mail.locale}/orders/${mail.orderNumber}?t=${encodeURIComponent(mail.token)}`;
  const seller = company();
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [mail.to],
      subject: `City Adventures ${mail.orderNumber}`,
      text: [
        `City Adventures — ${mail.orderNumber}`,
        ``,
        `Your download is ready:`,
        link,
        ``,
        `The link works for 7 days. You can also look the order up with your email address and order number.`,
        ``,
        seller.legalName,
        seller.address,
        seller.email,
      ]
        .filter((line) => line !== undefined)
        .join("\n"),
    }),
  });

  if (!response.ok) {
    return { sent: false, reason: "email_provider_rejected" };
  }
  return { sent: true };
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
