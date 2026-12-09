# City Adventures

Own shop for the self-guided city games of SmartFormKit (Matthias Tondeur, Knokke-Heist). A game is a printable walk: a children’s hunt or an adult detective case. Clues are outdoors, with no ticket and no app. The shop is in Dutch, English, French and German.

This is the shop foundation: catalog, basket, VAT-aware checkout, simulated or Stripe payment, digital delivery, and a hospitality partner ledger. The catalog is labelled example data. The PDF you download is a one-page sample, not a playable game. No customers and no revenue are seeded.

The master build prompt was not in the workspace when this foundation was written. Scope follows the brief for this phase and the New York and Paris drafts already prepared for the Etsy shop (titles, routes, file sets, four languages, USD draft prices noted below).

## Run locally

```bash
npm install
cp .env.example .env
# put a real AUTH_SECRET and ADMIN_PASSWORD in .env
npm run db:setup
npm run dev
```

Open [http://127.0.0.1:4317/nl](http://127.0.0.1:4317/nl). Other languages: `/en`, `/fr`, `/de`.

`npm run db:setup` pushes the schema and reseeds. Reseed wipes local orders. It refuses to run when `NODE_ENV=production` unless `ALLOW_RESEED=true`.

```bash
npm test
npm run lint
```

### Example partner

Log in at `/nl/partners` with `partner@example.com` / `example-partner`. The code is `STAY-EXAMPLE`. The payable balance starts at zero. A link such as `http://127.0.0.1:4317/nl?ref=STAY-EXAMPLE` stores the code for 30 days.

Admin is at `/nl/admin`. The local password is the `ADMIN_PASSWORD` in `.env` (the example file uses a placeholder; the dev `.env` you create should not be committed).

Checkout without Stripe keys stays in simulate mode. The test payment page charges nothing and marks the order paid so the download can be tried. Those orders are tagged as tests and are not payable commission.

## Go live

Set these before taking real payments. Do not invent an enterprise or VAT number.

| Variable | What it is |
| --- | --- |
| `PAYMENTS_MODE` | `stripe` |
| `STRIPE_SECRET_KEY` | Stripe secret key. Use `sk_test_` until you are ready, then a live key. |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for `POST /api/webhooks/stripe` (`checkout.session.completed`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Publishable key, reserved for a future embedded form. Checkout uses Stripe Checkout. |
| `RESEND_API_KEY` | Resend API key for the download email |
| `EMAIL_FROM` | From-address on a domain you have verified at Resend |
| `NEXT_PUBLIC_SITE_URL` | Public origin, no trailing slash. Used in Stripe return URLs and partner links |
| `AUTH_SECRET` | At least 32 random characters. Signs session cookies and seals download tokens |
| `ADMIN_PASSWORD` | At least 12 characters |
| `COMPANY_LEGAL_NAME` | Seller name as it should appear on the receipt |
| `COMPANY_ADDRESS` | Full address, not only the town |
| `COMPANY_ENTERPRISE_NUMBER` | Belgian enterprise number |
| `COMPANY_VAT_NUMBER` | Belgian VAT number |
| `COMPANY_EMAIL` | Contact address for buyers and partner applications |
| `SITE_INDEXABLE` | `true` only when the example catalog is gone. Without it `/robots.txt` disallows everything and pages carry noindex |
| `DATABASE_URL` | `file:./dev.db` locally. Point this at Postgres and change the Prisma datasource before more than one server process writes orders |

Real PDFs go in with `npx tsx scripts/ingest-pdfs.ts <folder>`. The expected layout is in that script and in DEPLOY.md. Shelf prices include Belgian VAT and are the same in every city: children €9.95, adult €14.95, bundle €19.95. Checkout charges euros. USD and GBP in the header are a separate illustrative preview.

Local development uses SQLite and `storage/`. The Cloudflare Worker build is `npm run cf:build`. The production origin is `https://playcityadventures.com`. Deploy steps, the move off the Pages project, Resend DNS, and the go-live checklist are in DEPLOY.md. Nothing in this repo creates a Cloudflare account, database, or bucket.

Accounts you need: Stripe (Belgium, cards, webhooks), Resend or another mailer, a host that can store the SQLite file or Postgres, and a Belgian bookkeeper to confirm OSS VAT and the withdrawal waiver for digital content.

## What this phase does

- Destinations and products, with play language separate from the shop language
- Belgian shelf price, split into net and VAT, then VAT for the buyer’s EU country. Intra-EU VAT numbers are format-checked only (no VIES)
- Explicit consent that delivery starts immediately and the 14-day withdrawal right ends
- Stripe Checkout when configured, including amount check on the webhook and on the success page
- Download grants: hashed token, 7 days, 30 downloads, path confined to `storage/`
- Partner application, approval is automatic, 30% of net, a digital-only kit (guest page, QR, widget, email and welcome banners), placement counts, manual monthly settlement, and CSV exports. Test accruals stay out of the payable balance. Automatic payouts stay off.
- Draft terms, privacy, cookies and partner terms in four languages
- Admin readiness list that reports whether secrets are set, never their values

## Still to build

The prompt file itself was missing, so treat this list as the known gap against a full commercial shop, not as a claim about every line of that prompt.

- Real game PDFs. Every product is flagged `filesAreSample` until those files are stored.
- VIES check, PDF invoices, credit notes, and a refund that revokes the download
- Customer accounts, and email sequences beyond the single download message
- Payouts to partners (bank details, threshold, partner invoice)
- Stronger rate limiting than the in-memory limiter, and a content-security policy on the production host
- Postgres (or another shared database) before more than one instance. See the hosting note in DECISIONS.md. The shop has not been moved off SQLite.
- A reviewed Dutch legal text, OSS registration, and the real company block
