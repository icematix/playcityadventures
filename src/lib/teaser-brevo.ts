import type { TeaserMail } from "./teaser-mail";

const BREVO_SMTP = "https://api.brevo.com/v3/smtp/email";
const SENDER = { name: "City Adventures", email: "hello@outreach.playcityadventures.com" };
const REPLY_TO = { name: "City Adventures", email: "info@playcityadventures.com" };

export type TeaserSendResult = { sent: boolean; reason?: string };

function outreachKey(): string {
  return process.env.BREVO_OUTREACH_API_KEY?.trim() ?? "";
}

async function postBrevo(payload: Record<string, unknown>, key: string): Promise<Response> {
  return fetch(BREVO_SMTP, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": key,
    },
    body: JSON.stringify(payload),
  });
}

/**
 * Sends one teaser mail through Brevo. Never uses Resend.
 * Missing BREVO_OUTREACH_API_KEY is logged and treated as a skipped send (local dev).
 */
export async function sendTeaserMail(input: {
  to: string;
  mail: TeaserMail;
  unsubscribeUrl: string;
  idempotencyKey: string;
}): Promise<TeaserSendResult> {
  const key = outreachKey();
  if (!key) {
    console.error("teaser_mail_not_configured", { hasKey: false });
    return { sent: false, reason: "email_not_configured" };
  }

  const payload = {
    sender: SENDER,
    replyTo: REPLY_TO,
    to: [{ email: input.to }],
    subject: input.mail.subject,
    htmlContent: input.mail.html,
    textContent: input.mail.text,
    headers: {
      "List-Unsubscribe": `<${input.unsubscribeUrl}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      IdempotencyKey: input.idempotencyKey,
    },
  };

  let response = await postBrevo(payload, key);
  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).slice(0, 400);
    // Brevo rejects some standard headers; keep the body unsubscribe link and retry without them.
    if (response.status === 400 && /header|list-unsubscribe/i.test(detail)) {
      console.error("teaser_mail_headers_rejected", { status: response.status, detail });
      response = await postBrevo(
        {
          ...payload,
          headers: { IdempotencyKey: input.idempotencyKey },
        },
        key,
      );
    } else {
      console.error("teaser_mail_rejected", { status: response.status, detail });
      return { sent: false, reason: "email_provider_rejected" };
    }
  }

  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    console.error("teaser_mail_rejected", { status: response.status, detail });
    return { sent: false, reason: "email_provider_rejected" };
  }

  await response.body?.cancel();

  console.log("teaser_mail_sent", { to: input.to.replace(/^(.).+(@.*)$/, "$1***$2") });
  return { sent: true };
}
