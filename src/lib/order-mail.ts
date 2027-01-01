import de from "../../messages/de.json";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import es from "../../messages/es.json";
import it from "../../messages/it.json";
import nl from "../../messages/nl.json";
import { localeTag } from "./locales";
import { formatMoney } from "./money";

type MailCopy = typeof nl.mail;
const COPY: Record<string, MailCopy> = { nl: nl.mail, en: en.mail, fr: fr.mail, de: de.mail, es: es.mail, it: it.mail };

export type OrderMailLine = { name: string; locale: string; quantity: number };

export type OrderMailInput = {
  orderNumber: string;
  locale: string;
  link: string;
  lookupLink: string;
  grossCents: number;
  isTest: boolean;
  items: OrderMailLine[];
  seller: { legalName: string; address: string; email: string };
  /** Gift orders: the recipient's address and the send date (null: sent right away). */
  gift?: { email: string; sendOn: Date | null } | null;
};

function escape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const fill = (text: string, number: string) => text.replaceAll("{number}", number);

/** Subject, HTML and plain text for the order confirmation, in the order's shop language. */
export function renderOrderMail(input: OrderMailInput): { subject: string; html: string; text: string } {
  const c = COPY[input.locale] ?? COPY.en;
  const total = formatMoney(input.grossCents, input.locale);
  const subject = fill(c.subject, input.orderNumber);
  const lookup = fill(c.lookup, input.orderNumber);
  const lines = input.items.map(
    (item) => `${item.name} · ${c.language} ${item.locale.toUpperCase()}${item.quantity > 1 ? ` · × ${item.quantity}` : ""}`,
  );
  const sellerLines = [input.seller.legalName, input.seller.address, input.seller.email].filter(Boolean);
  const giftNote = input.gift
    ? (input.gift.sendOn ? c.giftLater : c.giftNow)
        .replaceAll("{email}", input.gift.email)
        .replaceAll(
          "{date}",
          input.gift.sendOn
            ? new Intl.DateTimeFormat(localeTag(input.locale), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(input.gift.sendOn)
            : "",
        )
    : "";

  const text = [
    `City Adventures · ${c.order} ${input.orderNumber}`,
    "",
    c.heading,
    c.intro,
    giftNote ? `\n${giftNote}` : "",
    "",
    `${c.button}:`,
    input.link,
    "",
    `${c.items}:`,
    ...lines.map((line) => `- ${line}`),
    `${c.total}: ${total}`,
    "",
    c.validity,
    input.isTest ? `\n${c.test}` : "",
    "",
    `${lookup}`,
    input.lookupLink,
    "",
    ...sellerLines,
  ]
    .filter((line, index, all) => !(line === "" && all[index - 1] === ""))
    .join("\n");

  const font = "font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif";
  const itemRows = lines
    .map(
      (line) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #E5DECF;${font};font-size:15px;color:#242824">${escape(line)}</td></tr>`,
    )
    .join("");
  const html = `<!DOCTYPE html>
<html lang="${escape(input.locale)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#FAF9F5">
<div style="display:none;max-height:0;overflow:hidden">${escape(c.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E5DECF;border-radius:20px;overflow:hidden">
<tr><td style="background:#203D32;padding:22px 32px;${font};font-size:18px;font-weight:700;color:#FAF9F5">City Adventures<span style="float:right;font-size:12px;font-weight:600;letter-spacing:2px;color:#E7BD79">${escape(input.orderNumber)}</span></td></tr>
<tr><td style="padding:32px 32px 8px">
<h1 style="margin:0;${font};font-size:28px;line-height:1.2;color:#203D32">${escape(c.heading)}</h1>
<p style="margin:12px 0 24px;${font};font-size:16px;line-height:1.6;color:#4A4F4A">${escape(c.intro)}</p>
<a href="${escape(input.link)}" style="display:inline-block;background:#203D32;color:#FAF9F5;text-decoration:none;${font};font-size:16px;font-weight:600;padding:14px 28px;border-radius:999px">${escape(c.button)}</a>
${giftNote ? `<p style="margin:20px 0 0;padding:12px 16px;background:#F6EEDD;border-radius:12px;${font};font-size:14px;line-height:1.6;color:#242824">${escape(giftNote)}</p>` : ""}
${input.isTest ? `<p style="margin:20px 0 0;padding:12px 16px;background:#F6E8E1;border-radius:12px;${font};font-size:14px;color:#BF7055">${escape(c.test)}</p>` : ""}
</td></tr>
<tr><td style="padding:24px 32px 0">
<p style="margin:0 0 4px;${font};font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#BF7055">${escape(c.items)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${itemRows}
<tr><td style="padding:14px 0 0;${font};font-size:16px;font-weight:700;color:#203D32">${escape(c.total)}: ${escape(total)}</td></tr></table>
</td></tr>
<tr><td style="padding:24px 32px 32px">
<p style="margin:0 0 12px;padding:14px 16px;background:#EEE7D8;border-radius:12px;${font};font-size:14px;line-height:1.6;color:#242824">${escape(c.validity)}</p>
<p style="margin:0;${font};font-size:13px;line-height:1.6;color:#6B706B">${escape(lookup)} <a href="${escape(input.lookupLink)}" style="color:#203D32">${escape(input.lookupLink)}</a></p>
</td></tr>
</table>
<p style="margin:20px 0 0;${font};font-size:12px;line-height:1.6;color:#8A8F8A">${sellerLines.map(escape).join(" · ")}</p>
</td></tr></table>
</body></html>`;
  return { subject, html, text };
}
