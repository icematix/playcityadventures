import de from "../../messages/de.json";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import es from "../../messages/es.json";
import it from "../../messages/it.json";
import nl from "../../messages/nl.json";

type GiftCopy = typeof nl.giftMail;
const COPY: Record<string, GiftCopy> = { nl: nl.giftMail, en: en.giftMail, fr: fr.giftMail, de: de.giftMail, es: es.giftMail, it: it.giftMail };

export type GiftMailInput = {
  locale: string;
  from: string;
  recipientName: string;
  message: string;
  link: string;
  items: { name: string; locale: string }[];
  seller: { legalName: string; address: string; email: string };
};

function escape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const named = (text: string, name: string) => text.replaceAll("{name}", name);

/** Mail to a gift recipient: who it is from, their message and the download link. No prices. */
export function renderGiftMail(input: GiftMailInput): { subject: string; html: string; text: string } {
  const c = COPY[input.locale] ?? COPY.en;
  const from = input.from.trim() || "City Adventures";
  const subject = named(c.subject, from);
  const intro = named(c.intro, from);
  const messageLabel = named(c.messageLabel, from);
  const validity = named(c.validity, from);
  const greeting = input.recipientName.trim();
  const lines = input.items.map((item) => `${item.name} · ${c.language} ${item.locale.toUpperCase()}`);
  const sellerLines = [input.seller.legalName, input.seller.address, input.seller.email].filter(Boolean);
  const message = input.message.trim();

  const text = [
    `City Adventures · ${c.badge}`,
    "",
    greeting ? `${greeting},` : "",
    c.heading,
    intro,
    message ? `\n${messageLabel}:\n${message}` : "",
    "",
    `${c.button}:`,
    input.link,
    "",
    `${c.items}:`,
    ...lines.map((line) => `- ${line}`),
    "",
    validity,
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
  const note = message
    ? `<tr><td style="padding:8px 32px 0"><div style="padding:18px 20px;background:#F6EEDD;border-left:4px solid #E7BD79;border-radius:12px">
<p style="margin:0 0 6px;${font};font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#8A6A2E">${escape(messageLabel)}</p>
<p style="margin:0;font-family:Georgia,serif;font-size:17px;line-height:1.6;color:#242824;white-space:pre-line">${escape(message)}</p>
</div></td></tr>`
    : "";
  const html = `<!DOCTYPE html>
<html lang="${escape(input.locale)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#FAF9F5">
<div style="display:none;max-height:0;overflow:hidden">${escape(c.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E5DECF;border-radius:20px;overflow:hidden">
<tr><td style="background:#203D32;padding:22px 32px;${font};font-size:18px;font-weight:700;color:#FAF9F5">City Adventures<span style="float:right;font-size:12px;font-weight:600;letter-spacing:2px;color:#E7BD79">${escape(c.badge)}</span></td></tr>
<tr><td style="padding:32px 32px 8px">
${greeting ? `<p style="margin:0 0 8px;${font};font-size:16px;color:#4A4F4A">${escape(greeting)},</p>` : ""}
<h1 style="margin:0;${font};font-size:28px;line-height:1.2;color:#203D32">${escape(c.heading)}</h1>
<p style="margin:12px 0 8px;${font};font-size:16px;line-height:1.6;color:#4A4F4A">${escape(intro)}</p>
</td></tr>
${note}
<tr><td style="padding:24px 32px 0">
<a href="${escape(input.link)}" style="display:inline-block;background:#203D32;color:#FAF9F5;text-decoration:none;${font};font-size:16px;font-weight:600;padding:14px 28px;border-radius:999px">${escape(c.button)}</a>
</td></tr>
<tr><td style="padding:24px 32px 0">
<p style="margin:0 0 4px;${font};font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:#BF7055">${escape(c.items)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${itemRows}</table>
</td></tr>
<tr><td style="padding:24px 32px 32px">
<p style="margin:0;padding:14px 16px;background:#EEE7D8;border-radius:12px;${font};font-size:14px;line-height:1.6;color:#242824">${escape(validity)}</p>
</td></tr>
</table>
<p style="margin:20px 0 0;${font};font-size:12px;line-height:1.6;color:#8A8F8A">${sellerLines.map(escape).join(" · ")}</p>
</td></tr></table>
</body></html>`;
  return { subject, html, text };
}
