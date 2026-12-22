import assert from "node:assert/strict";
import test from "node:test";
import { renderTeaserMail1, renderTeaserMail2 } from "./teaser-mail";
import {
  TEASER_LANDING,
  TEASER_PATH,
  followupIsDue,
  teaserAlternatePath,
  teaserLanguageAlternates,
  teaserPdfUrl,
  teaserUnsubscribeUrl,
} from "./teaser";

test("teaser PDF URLs are the public playcityadventures.com files", () => {
  assert.equal(teaserPdfUrl("nl"), "https://playcityadventures.com/teasers/City-Adventures-Bruges-3-Stop-Teaser-NL.pdf");
  assert.equal(teaserPdfUrl("en"), "https://playcityadventures.com/teasers/City-Adventures-Bruges-3-Stop-Teaser-EN.pdf");
  assert.equal(teaserPdfUrl("de"), "https://playcityadventures.com/teasers/City-Adventures-Bruges-3-Stop-Teaser-DE.pdf");
});

test("hreflang map points at the three localized landings", () => {
  const languages = teaserLanguageAlternates("https://playcityadventures.com");
  assert.equal(languages.nl, "https://playcityadventures.com/nl/gratis-proefspel");
  assert.equal(languages.en, "https://playcityadventures.com/en/free-teaser");
  assert.equal(languages.de, "https://playcityadventures.com/de/kostenlose-vorschau");
  assert.equal(languages["x-default"], languages.en);
});

test("language switcher maps teaser slugs and sends French to the Bruges city page", () => {
  assert.equal(teaserAlternatePath("/gratis-proefspel", "en"), "/free-teaser");
  assert.equal(teaserAlternatePath("/free-teaser", "nl"), "/gratis-proefspel");
  assert.equal(teaserAlternatePath("/kostenlose-vorschau", "fr"), "/destinations/belgium/bruges");
  assert.equal(teaserAlternatePath("/destinations", "en"), null);
});

test("Mail 1 uses the verified copy, production PDF URL and 1-click unsubscribe", () => {
  const unsub = teaserUnsubscribeUrl("tok_test");
  for (const lang of ["nl", "en", "de"] as const) {
    const mail = renderTeaserMail1(lang, teaserPdfUrl(lang), unsub);
    assert.match(mail.text, /Matthias — City Adventures/);
    assert.doesNotMatch(mail.text, /Botanist|Knokke|Lippenslaan|korting|discount|% off/i);
    assert.match(mail.text, new RegExp(teaserPdfUrl(lang).replaceAll(".", "\\.")));
    assert.match(mail.text, /tok_test/);
    assert.match(mail.html, /City Adventures/);
    assert.equal(mail.subject.length > 10, true);
  }
  assert.equal(renderTeaserMail1("nl", teaserPdfUrl("nl"), unsub).subject, "Je gratis Brugge-proefspel (3 raadsels) staat klaar");
  assert.equal(renderTeaserMail1("en", teaserPdfUrl("en"), unsub).subject, "Your free Bruges 3-clue mini-teaser is ready");
  assert.equal(renderTeaserMail1("de", teaserPdfUrl("de"), unsub).subject, "Deine kostenlose Brügge-Vorschau (3 Rätsel) ist da");
});

test("Mail 2 lists full shelf prices and the verified destination URLs", () => {
  const unsub = teaserUnsubscribeUrl("tok_follow");
  const nl = renderTeaserMail2("nl", unsub);
  const en = renderTeaserMail2("en", unsub);
  const de = renderTeaserMail2("de", unsub);
  assert.match(nl.text, /€9,95/);
  assert.match(nl.text, /€14,95/);
  assert.match(nl.text, /€19,95/);
  assert.match(nl.text, /https:\/\/playcityadventures.com\/nl\/destinations\/belgium\/bruges/);
  assert.match(en.text, /€9\.95/);
  assert.match(en.text, /€14\.95/);
  assert.match(en.text, /€19\.95/);
  assert.match(en.text, /https:\/\/playcityadventures.com\/en\/destinations\/belgium\/bruges/);
  assert.match(de.text, /9,95 €/);
  assert.match(de.text, /14,95 €/);
  assert.match(de.text, /19,95 €/);
  assert.match(de.text, /https:\/\/playcityadventures.com\/de\/destinations\/belgium\/bruges/);
  for (const mail of [nl, en, de]) {
    assert.match(mail.text, /Matthias — City Adventures/);
    assert.doesNotMatch(mail.text, /Botanist|Knokke|korting|discount|promo/i);
  }
});

test("landing copy matches the verified headlines and CTAs", () => {
  assert.equal(TEASER_LANDING.nl.headline, "Probeer Brugge gratis in 3 raadsels");
  assert.equal(TEASER_LANDING.en.cta, "Send me the free teaser");
  assert.equal(TEASER_LANDING.de.cta, "Kostenlose Vorschau zusenden");
  assert.equal(TEASER_PATH.nl, "/gratis-proefspel");
  assert.equal(TEASER_PATH.en, "/free-teaser");
  assert.equal(TEASER_PATH.de, "/kostenlose-vorschau");
});

test("follow-up is due only after 48 hours", () => {
  const created = new Date("2026-12-20T10:00:00.000Z");
  assert.equal(followupIsDue(created, new Date("2026-12-22T09:59:59.000Z")), false);
  assert.equal(followupIsDue(created, new Date("2026-12-22T10:00:00.000Z")), true);
});
