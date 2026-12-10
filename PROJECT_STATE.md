# Project state

Updated 9 December 2026.

The catalog has six cities (Bruges, Amsterdam, Paris, New York, London, Rome) and 18 adventures, with shop copy in Dutch, English, French and German. Downloads are the real game packs from R2 (`catalog/`), linked on 9 Dec 2026 for all 18 products (160 files); see `prisma/catalog-files.json` and `scripts/link-r2-catalog.ts`. Bruges kids and adult sell in all four languages; the Bruges bundle sells in nl, fr and de only, because R2 has no English bundle pack. It has no Etsy listing. Payments stay in simulate mode unless `PAYMENTS_MODE=stripe` and a key are set. Live payments are not approved.

Cloudflare: the D1 database `city-adventures` is created and seeded, the R2 buckets exist and hold the sample PDFs under `samples/`. The Worker `city-adventures` is connected to Workers Builds on branch `claude/magical-ptolemy-gdxer1` and serves `playcityadventures.com` and `www.playcityadventures.com` (custom domains). The workers.dev address is off. The info site is on `info.playcityadventures.com`. Worker secrets set: AUTH_SECRET, ADMIN_PASSWORD, PAYMENTS_MODE (simulate), COMPANY_EMAIL, EMAIL_FROM. Search engines stay blocked until `SITE_INDEXABLE=true`.

Refunds and partner settlements were tested on a local D1 copy through the Worker build (partial refunds, commission reversal, simultaneous refunds and confirmations). A purchase with download works in nl, en, fr and de. Order e-mail is not sent yet: Resend is not configured.

Commission default is 30% of net. The example property is Maison Démo in Paris (`/p/maison-demo`, stable id `prp_example_paris`). Knokke-Heist is the publisher’s home and is not a destination page.

Stripe: a sandbox account (Play City Adventures sandbox, BE, not yet activated for live charges). A test-mode webhook `we_1Ul5LI1xwXDRX2HDmIRhux1I` points at `https://playcityadventures.com/api/webhooks/stripe` and its signing secret is the Worker secret `STRIPE_WEBHOOK_SECRET`. `STRIPE_SECRET_KEY` (sandbox key) is on the Worker since 10 Dec 2026. `PAYMENTS_MODE` is `simulate`; it was `stripe` briefly for a live test order (CA-1011), which created a Stripe Checkout Session correctly. The owner paid it with a test card on 10 Dec 2026: Stripe marked it paid, the webhook was delivered, and the order became paid with one download grant (isTest, paymentMode stripe). The full Stripe flow works on the Worker in test mode. Live payments are not approved.
