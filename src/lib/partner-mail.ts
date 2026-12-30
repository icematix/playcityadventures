import de from "../../messages/de.json";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import es from "../../messages/es.json";
import it from "../../messages/it.json";
import nl from "../../messages/nl.json";

type Copy = typeof nl.partnerMail;
const COPY: Record<string, Copy> = { nl: nl.partnerMail, en: en.partnerMail, fr: fr.partnerMail, de: de.partnerMail, es: es.partnerMail, it: it.partnerMail };

/** The mail language for a partner, from the country it gave. */
export function partnerLocale(countryCode: string): "nl" | "en" | "fr" | "de" | "es" | "it" {
  const code = countryCode.toUpperCase();
  if (code === "BE" || code === "NL") return "nl";
  if (code === "FR" || code === "LU" || code === "MC") return "fr";
  if (code === "DE" || code === "AT" || code === "CH" || code === "LI") return "de";
  if (code === "ES") return "es";
  if (code === "IT" || code === "SM" || code === "VA") return "it";
  return "en";
}

export type PartnerMailInput = {
  locale: string;
  venue: string;
  email: string;
  password: string;
  code: string;
  guestLink: string;
  portalLink: string;
  termsLink: string;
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

/** Subject, HTML and plain text of the welcome mail a partner gets once approved. */
export function renderPartnerWelcome(input: PartnerMailInput): { subject: string; html: string; text: string } {
  const c = COPY[input.locale] ?? COPY.en;
  const subject = c.subject.replaceAll("{venue}", input.venue);
  const intro = c.intro.replaceAll("{venue}", input.venue);
  const facts: [string, string][] = [
    [c.login, input.email],
    [c.password, input.password],
    [c.code, input.code],
    [c.guestPage, input.guestLink],
  ];
  const sellerLines = [input.seller.legalName, input.seller.address, input.seller.email].filter(Boolean);
  const text = [
    "City Adventures",
    "",
    c.heading,
    intro,
    "",
    ...facts.map(([label, value]) => `${label}: ${value}`),
    "",
    `${c.button}: ${input.portalLink}`,
    "",
    c.tiers,
    c.savePassword,
    `${c.terms}: ${input.termsLink}`,
    "",
    ...sellerLines,
  ].join("\n");

  const font = "font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif";
  const rows = facts
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #E5DECF;${font};font-size:13px;color:#6B706B;width:38%">${escape(label)}</td><td style="padding:10px 0;border-bottom:1px solid #E5DECF;${font};font-size:15px;font-weight:600;color:#242824;word-break:break-all">${escape(value)}</td></tr>`,
    )
    .join("");
  const html = `<!DOCTYPE html>
<html lang="${escape(input.locale)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#FAF9F5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E5DECF;border-radius:20px;overflow:hidden">
<tr><td style="background:#203D32;padding:22px 32px;${font};font-size:18px;font-weight:700;color:#FAF9F5">City Adventures<span style="float:right;font-size:12px;font-weight:600;letter-spacing:2px;color:#E7BD79">${escape(c.badge)}</span></td></tr>
<tr><td style="padding:32px 32px 8px">
<h1 style="margin:0;${font};font-size:28px;line-height:1.2;color:#203D32">${escape(c.heading)}</h1>
<p style="margin:12px 0 20px;${font};font-size:16px;line-height:1.6;color:#4A4F4A">${escape(intro)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
<p style="margin:24px 0 0"><a href="${escape(input.portalLink)}" style="display:inline-block;background:#203D32;color:#FAF9F5;text-decoration:none;${font};font-size:16px;font-weight:600;padding:14px 28px;border-radius:999px">${escape(c.button)}</a></p>
</td></tr>
<tr><td style="padding:24px 32px 32px">
<p style="margin:0 0 12px;padding:14px 16px;background:#EEE7D8;border-radius:12px;${font};font-size:14px;line-height:1.6;color:#242824">${escape(c.tiers)}</p>
<p style="margin:0 0 8px;${font};font-size:13px;line-height:1.6;color:#BF7055">${escape(c.savePassword)}</p>
<p style="margin:0;${font};font-size:13px;line-height:1.6;color:#6B706B">${escape(c.terms)}: <a href="${escape(input.termsLink)}" style="color:#203D32">${escape(input.termsLink)}</a></p>
</td></tr>
</table>
<p style="margin:20px 0 0;${font};font-size:12px;line-height:1.6;color:#8A8F8A">${sellerLines.map(escape).join(" · ")}</p>
</td></tr></table>
</body></html>`;
  return { subject, html, text };
}

/** Subject, HTML and plain text of the mail with a link to choose a new partner password. */
export function renderPartnerReset(input: {
  locale: string;
  venue: string;
  resetLink: string;
  seller: { legalName: string; address: string; email: string };
}): { subject: string; html: string; text: string } {
  const c = COPY[input.locale] ?? COPY.en;
  const intro = c.resetIntro.replaceAll("{venue}", input.venue);
  const sellerLines = [input.seller.legalName, input.seller.address, input.seller.email].filter(Boolean);
  const text = [
    "City Adventures",
    "",
    c.resetHeading,
    intro,
    "",
    `${c.resetButton}: ${input.resetLink}`,
    "",
    c.resetIgnore,
    "",
    ...sellerLines,
  ].join("\n");
  const font = "font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif";
  const html = `<!DOCTYPE html>
<html lang="${escape(input.locale)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(c.resetSubject)}</title></head>
<body style="margin:0;padding:0;background:#FAF9F5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E5DECF;border-radius:20px;overflow:hidden">
<tr><td style="background:#203D32;padding:22px 32px;${font};font-size:18px;font-weight:700;color:#FAF9F5">City Adventures<span style="float:right;font-size:12px;font-weight:600;letter-spacing:2px;color:#E7BD79">${escape(c.badge)}</span></td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0;${font};font-size:28px;line-height:1.2;color:#203D32">${escape(c.resetHeading)}</h1>
<p style="margin:12px 0 24px;${font};font-size:16px;line-height:1.6;color:#4A4F4A">${escape(intro)}</p>
<p style="margin:0 0 24px"><a href="${escape(input.resetLink)}" style="display:inline-block;background:#203D32;color:#FAF9F5;text-decoration:none;${font};font-size:16px;font-weight:600;padding:14px 28px;border-radius:999px">${escape(c.resetButton)}</a></p>
<p style="margin:0;${font};font-size:13px;line-height:1.6;color:#6B706B">${escape(c.resetIgnore)}</p>
</td></tr>
</table>
<p style="margin:20px 0 0;${font};font-size:12px;line-height:1.6;color:#8A8F8A">${sellerLines.map(escape).join(" · ")}</p>
</td></tr></table>
</body></html>`;
  return { subject: c.resetSubject, html, text };
}
