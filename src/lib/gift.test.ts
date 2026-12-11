import assert from "node:assert/strict";
import test from "node:test";
import { giftIsDue, parseGiftSendOn } from "./gift";
import { renderGiftMail } from "./gift-mail";
import { renderOrderMail } from "./order-mail";

const now = new Date("2026-12-11T09:30:00Z");

test("gift send day: empty or today sends right away, later days are kept", () => {
  assert.equal(parseGiftSendOn(undefined, now), null);
  assert.equal(parseGiftSendOn("2026-12-11", now), null);
  assert.equal(parseGiftSendOn("2026-12-24", now)?.toString(), new Date("2026-12-24T00:00:00Z").toString());
});

test("gift send day: past, far future and malformed days are refused", () => {
  assert.equal(parseGiftSendOn("2026-12-01", now), "invalid");
  assert.equal(parseGiftSendOn("2028-01-01", now), "invalid");
  assert.equal(parseGiftSendOn("2026-02-30", now), "invalid");
  assert.equal(parseGiftSendOn("24/12/2026", now), "invalid");
});

test("a gift is due on its day", () => {
  assert.equal(giftIsDue(null, now), true);
  assert.equal(giftIsDue(new Date("2026-12-11T00:00:00Z"), now), true);
  assert.equal(giftIsDue(new Date("2026-12-12T00:00:00Z"), now), false);
});

const seller = { legalName: "Seller", address: "Knokke-Heist, Belgium", email: "info@playcityadventures.com" };

test("gift mail names the giver, carries the message and the link, and shows no price", () => {
  const mail = renderGiftMail({
    locale: "nl",
    from: "Ann",
    recipientName: "Bram",
    message: "Fijne verjaardag! <3",
    link: "https://playcityadventures.com/nl/orders/CA-1001?t=xyz",
    items: [{ name: "Rome bundle", locale: "nl" }],
    seller,
  });
  assert.equal(mail.subject, "Ann geeft je een stadsspel van City Adventures");
  assert.match(mail.text, /Fijne verjaardag! <3/);
  assert.match(mail.html, /Fijne verjaardag! &lt;3/);
  assert.match(mail.html, /href="https:\/\/playcityadventures\.com\/nl\/orders\/CA-1001\?t=xyz"/);
  assert.doesNotMatch(mail.text, /€/);
});

test("the buyer's confirmation says when the gift goes out", () => {
  const base = {
    orderNumber: "CA-1001",
    link: "https://x/o",
    lookupLink: "https://x/l",
    grossCents: 1995,
    isTest: false,
    items: [{ name: "Rome bundle", locale: "en", quantity: 1 }],
    seller,
  };
  const later = renderOrderMail({ ...base, locale: "en", gift: { email: "bram@example.com", sendOn: new Date("2026-12-24T00:00:00Z") } });
  assert.match(later.text, /bram@example\.com/);
  assert.match(later.text, /24 December 2026/);
  const now = renderOrderMail({ ...base, locale: "en", gift: { email: "bram@example.com", sendOn: null } });
  assert.match(now.text, /straight away/);
  assert.doesNotMatch(renderOrderMail({ ...base, locale: "en" }).text, /Gift:/);
});
