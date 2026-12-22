import { TEASER_DESTINATION, TEASER_LANDING, type TeaserLang } from "./teaser";

export type TeaserMailKind = "mail1" | "mail2";

export type TeaserMail = {
  subject: string;
  text: string;
  html: string;
};

function escape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function paragraphs(text: string): string {
  return text
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split("\n").map((line) => escape(line)).join("<br>");
      return `<p style="margin:0 0 16px;font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#242824">${lines}</p>`;
    })
    .join("");
}

function htmlFromText(lang: TeaserLang, subject: string, text: string, actionUrl: string, actionLabel: string): string {
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#FAF9F5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF9F5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E5DECF;border-radius:20px">
<tr><td style="background:#203D32;padding:22px 32px;font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;font-size:18px;font-weight:700;color:#FAF9F5">City Adventures</td></tr>
<tr><td style="padding:32px">
${paragraphs(text)}
<p style="margin:8px 0 0"><a href="${escape(actionUrl)}" style="display:inline-block;background:#203D32;color:#FAF9F5;text-decoration:none;font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;font-size:16px;font-weight:600;padding:14px 28px;border-radius:999px">${escape(actionLabel)}</a></p>
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}

const MAIL1: Record<TeaserLang, { subject: string; body: (pdfUrl: string, unsubscribeUrl: string) => string; action: string }> = {
  nl: {
    subject: "Je gratis Brugge-proefspel (3 raadsels) staat klaar",
    action: "Download het proefspel (PDF)",
    body: (pdfUrl, unsubscribeUrl) =>
      [
        "Hallo,",
        "",
        "Leuk dat je Brugge al spelend wilt ontdekken! Hier is je gratis mini-proefspel met 3 klassieke raadsels langs de Grote Markt, de Burg en het Minnewater:",
        "",
        `👉 Download het proefspel (PDF): ${pdfUrl}`,
        "",
        "Je kunt de 3 stops meteen oplossen op je gsm, thuis aan de keukentafel of geprint tijdens je wandeling door Brugge. Geen app nodig — gewoon openen en spelen.",
        "",
        "Veel puzzelplezier!",
        "",
        "Matthias — City Adventures",
        "",
        `(Geen opvolgmail meer ontvangen? Uitschrijven met 1 klik: ${unsubscribeUrl})`,
      ].join("\n"),
  },
  en: {
    subject: "Your free Bruges 3-clue mini-teaser is ready",
    action: "Download your free teaser (PDF)",
    body: (pdfUrl, unsubscribeUrl) =>
      [
        "Hi there,",
        "",
        "Thanks for trying City Adventures! Here is your free 1-page Bruges mini-teaser with 3 classic clues covering Market Square, Burg Square, and Minnewater:",
        "",
        `👉 Download your free teaser (PDF): ${pdfUrl}`,
        "",
        "You can play it right on your phone, print it out for your walk through Bruges, or solve the clues together at home. No app needed — just open and play.",
        "",
        "Have fun!",
        "",
        "Matthias — City Adventures",
        "",
        `(Prefer not to receive our follow-up email? Unsubscribe in 1 click: ${unsubscribeUrl})`,
      ].join("\n"),
  },
  de: {
    subject: "Deine kostenlose Brügge-Vorschau (3 Rätsel) ist da",
    action: "Vorschau herunterladen (PDF)",
    body: (pdfUrl, unsubscribeUrl) =>
      [
        "Hallo,",
        "",
        "schön, dass du Brügge spielerisch entdecken möchtest! Hier ist deine kostenlose 1-seitige Vorschau mit 3 klassischen Rätseln rund um Markt, Burgplatz und Minnewater:",
        "",
        `👉 Vorschau herunterladen (PDF): ${pdfUrl}`,
        "",
        "Du kannst die 3 Stationen direkt auf dem Handy öffnen, für deinen Spaziergang durch Brügge ausdrucken oder gemütlich zu Hause lösen. Keine App nötig — einfach starten.",
        "",
        "Viel Spaß beim Rätseln!",
        "",
        "Matthias — City Adventures",
        "",
        `(Keine weitere E-Mail gewünscht? Mit 1 Klick abmelden: ${unsubscribeUrl})`,
      ].join("\n"),
  },
};

const MAIL2: Record<TeaserLang, { subject: string; body: (unsubscribeUrl: string) => string; action: string }> = {
  nl: {
    subject: "Klaar voor de volledige stadstocht door Brugge?",
    action: "Bekijk alle Brugge-spellen",
    body: (unsubscribeUrl) =>
      [
        "Hallo,",
        "",
        "Heb je de 3 Brugge-raadsels al kunnen kraken? Als ze naar meer smaakten, liggen onze volledige stadsspellen van 12 stops in Brugge meteen voor je klaar — zonder app, direct op je gsm of om uit te printen:",
        "",
        "- Het Geheim van de Gouden Draak (6–12 jaar): €9,95",
        "- Het Mysterie van de Verdwenen Koopman (16+): €14,95",
        "- Brugge Bundel (beide spellen): €19,95",
        "",
        "Eén aankoop is meteen geldig voor je hele groep.",
        "",
        `👉 Bekijk alle Brugge-spellen: ${TEASER_DESTINATION.nl}`,
        "",
        "Veel plezier in Brugge!",
        "",
        "Matthias — City Adventures",
        "",
        `(Uitschrijven met 1 klik: ${unsubscribeUrl})`,
      ].join("\n"),
  },
  en: {
    subject: "Ready for the full Bruges city adventure?",
    action: "Explore our Bruges city games",
    body: (unsubscribeUrl) =>
      [
        "Hi there,",
        "",
        "Did you crack all 3 Bruges clues? If you're ready for the full self-guided walk through medieval Bruges, our 12-stop city games are ready for instant download — no app needed, play on your phone or print at home:",
        "",
        "- The Secret of the Golden Dragon (Kids 6–12): €9.95",
        "- The Mystery of the Missing Merchant (Adults 16+): €14.95",
        "- Bruges Bundle (both games): €19.95",
        "",
        "One purchase covers your entire group.",
        "",
        `👉 Explore our Bruges city games: ${TEASER_DESTINATION.en}`,
        "",
        "Enjoy Bruges!",
        "",
        "Matthias — City Adventures",
        "",
        `(Unsubscribe in 1 click: ${unsubscribeUrl})`,
      ].join("\n"),
  },
  de: {
    subject: "Bereit für das ganze Stadtabenteuer in Brügge?",
    action: "Alle Brügge-Spiele ansehen",
    body: (unsubscribeUrl) =>
      [
        "Hallo,",
        "",
        "konntest du alle 3 Brügge-Rätsel lösen? Wenn du Lust auf das komplette Abenteuer durch das mittelalterliche Brügge hast, stehen unsere 12-Stationen-Stadtspiele sofort zum Download bereit — ohne App, fürs Handy oder zum Ausdrucken:",
        "",
        "- Das Geheimnis des Goldenen Drachen (Kinder 6–12 Jahre): 9,95 €",
        "- Das Rätsel um den verschwundenen Kaufmann (Ab 16 Jahren): 14,95 €",
        "- Brügge-Paket (beide Spiele): 19,95 €",
        "",
        "Ein Kauf gilt für deine gesamte Gruppe.",
        "",
        `👉 Alle Brügge-Spiele ansehen: ${TEASER_DESTINATION.de}`,
        "",
        "Viel Freude in Brügge!",
        "",
        "Matthias — City Adventures",
        "",
        `(Mit 1 Klick abmelden: ${unsubscribeUrl})`,
      ].join("\n"),
  },
};

export function renderTeaserMail1(lang: TeaserLang, pdfUrl: string, unsubscribeUrl: string): TeaserMail {
  const copy = MAIL1[lang];
  const text = copy.body(pdfUrl, unsubscribeUrl);
  return { subject: copy.subject, text, html: htmlFromText(lang, copy.subject, text, pdfUrl, copy.action) };
}

export function renderTeaserMail2(lang: TeaserLang, unsubscribeUrl: string): TeaserMail {
  const copy = MAIL2[lang];
  const text = copy.body(unsubscribeUrl);
  return { subject: copy.subject, text, html: htmlFromText(lang, copy.subject, text, TEASER_DESTINATION[lang], copy.action) };
}

export function teaserMailSignoff(): string {
  return "Matthias — City Adventures";
}

export function teaserLandingCopy(lang: TeaserLang) {
  return TEASER_LANDING[lang];
}
