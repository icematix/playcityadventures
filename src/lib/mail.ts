import { company, siteUrl } from "./company";
import { isLocale } from "./locales";
import { renderOrderMail, type OrderMailLine } from "./order-mail";
import { partnerLocale, renderPartnerReset, renderPartnerWelcome } from "./partner-mail";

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
  countryCode: string;
}): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return false;
  const locale = partnerLocale(input.countryCode);
  const seller = company();
  const message = renderPartnerWelcome({
    locale,
    venue: input.venue,
    email: input.to,
    password: input.password,
    code: input.code,
    guestLink: `${siteUrl()}/${locale}/p/${input.slug}`,
    portalLink: `${siteUrl()}/${locale}/partners`,
    termsLink: `${siteUrl()}/${locale}/legal/partners`,
    seller,
  });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from.includes("<") ? from : `City Adventures <${from}>`,
      to: [input.to],
      reply_to: seller.email || undefined,
      subject: message.subject,
      html: message.html,
      text: message.text,
    }),
  });
  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    console.error("partner_mail_rejected", { code: input.code, status: response.status, detail });
  }
  return response.ok;
}

export async function sendPartnerReset(input: { to: string; venue: string; locale: string; token: string }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return false;
  const seller = company();
  const message = renderPartnerReset({
    locale: input.locale,
    venue: input.venue,
    resetLink: `${siteUrl()}/${input.locale}/partners/reset?t=${encodeURIComponent(input.token)}`,
    seller,
  });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from.includes("<") ? from : `City Adventures <${from}>`,
      to: [input.to],
      reply_to: seller.email || undefined,
      subject: message.subject,
      html: message.html,
      text: message.text,
    }),
  });
  if (!response.ok) console.error("partner_reset_mail_rejected", { status: response.status });
  return response.ok;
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
      from: from.includes("<") ? from : `City Adventures <${from}>`,
      to: [to],
      subject: `Nieuwe partneraanvraag: ${input.venue}`,
      text: [
        `${input.venue} (${input.email}) vroeg een partnercode aan: ${input.code}.`,
        "",
        `Keur de aanvraag goed of laat ze liggen op ${siteUrl()}/nl/admin. Na goedkeuring krijgt de partner automatisch een welkomstmail met login.`,
      ].join("\n"),
    }),
  }).catch(() => undefined);
}
