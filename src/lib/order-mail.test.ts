import assert from "node:assert/strict";
import test from "node:test";
import { renderOrderMail } from "./order-mail";

const base = {
  orderNumber: "CA-1001",
  link: "https://playcityadventures.com/nl/orders/CA-1001?t=abc",
  lookupLink: "https://playcityadventures.com/nl/orders/lookup",
  grossCents: 1995,
  isTest: false,
  items: [{ name: "Rome bundle", locale: "nl", quantity: 1 }],
  seller: { legalName: "Seller", address: "Knokke-Heist, Belgium", email: "info@playcityadventures.com" },
};

test("order mail follows the shop language", () => {
  assert.equal(renderOrderMail({ ...base, locale: "nl" }).subject, "Je City Adventures-bestelling CA-1001");
  assert.equal(renderOrderMail({ ...base, locale: "de" }).subject, "Deine City-Adventures-Bestellung CA-1001");
  assert.equal(renderOrderMail({ ...base, locale: "xx" }).subject, "Your City Adventures order CA-1001");
});

test("order mail carries the link, the items and the total", () => {
  const mail = renderOrderMail({ ...base, locale: "en" });
  assert.match(mail.text, /orders\/CA-1001\?t=abc/);
  assert.match(mail.html, /href="https:\/\/playcityadventures\.com\/nl\/orders\/CA-1001\?t=abc"/);
  assert.match(mail.text, /Rome bundle · language NL/);
  assert.match(mail.text, /€19\.95/);
  assert.doesNotMatch(mail.text, /test order/);
  assert.match(renderOrderMail({ ...base, locale: "en", isTest: true }).text, /test order/);
});

test("order mail escapes names in HTML", () => {
  const mail = renderOrderMail({ ...base, locale: "en", items: [{ name: "<b>x</b>", locale: "en", quantity: 2 }] });
  assert.match(mail.html, /&lt;b&gt;x&lt;\/b&gt; · language EN · × 2/);
  assert.doesNotMatch(mail.html, /<b>x<\/b>/);
});
