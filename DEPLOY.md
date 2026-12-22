# Deploy City Adventures on Cloudflare Workers

This file is the runbook. It does not create an account, a database, or a bucket. Local development stays `npm run dev` on SQLite and the `storage/` directory. Do not point `npm run dev` at D1.

Workers Paid is $5 per month (USD, before any VAT on the invoice). The free plan’s 10 ms CPU limit is too small for this server. Turn on Workers Paid on the Cloudflare account that already holds `playcityadventures.com`, and set a spending limit before the first request.

The production origin is `https://playcityadventures.com`. `npm run cf:build` reads it from `.env.production`. `npm run dev` keeps `http://127.0.0.1:4317` from `.env`. The info site that is on the Pages project `smartformkit` moves to `https://info.playcityadventures.com`. It is not a route on this Worker.

## Quick start

`bash scripts/deploy-cloudflare.sh --preview` puts the shop on `city-adventures.<subdomain>.workers.dev` (config `wrangler.preview.jsonc`, no custom domains) and leaves the info site alone. Without `--preview`, `bash scripts/deploy-cloudflare.sh` runs sections 1, 3, 5 (the first secrets) and 8 on your own computer, with payments in simulate mode. Do section 6 (move the info site) first, and enable R2 in the dashboard. Section 2 (Workers Paid) is optional for a first try: the Worker fits the free plan's 3 MB limit, but pages may fail on its 10 ms CPU limit.

### Workers Builds (Cloudflare builds from GitHub)

Workers & Pages → Create → Import a repository → `icematix/playcityadventures`.

| Field | Value |
| --- | --- |
| Worker name | `city-adventures` |
| Build command | `npm run cf:ci` (seeds a throwaway SQLite catalog, then `cf:build`) |
| Deploy command | `npx opennextjs-cloudflare deploy -c wrangler.preview.jsonc` for workers.dev, or `npx opennextjs-cloudflare deploy` once the apex has left Pages |
| Build variable | `NEXT_PUBLIC_SITE_URL` = the public origin (workers.dev address for the preview) |

Secrets (`AUTH_SECRET`, `ADMIN_PASSWORD`, `PAYMENTS_MODE`) are set on the Worker, not in the build.

## What the Worker expects

| Binding | Name | Purpose |
| --- | --- | --- |
| D1 `DB` | `city-adventures` | Orders, partners, catalog |
| R2 `FILES` | `city-adventures-files` | Private PDFs. Not public. |
| R2 `NEXT_INC_CACHE_R2_BUCKET` | `city-adventures-cache` | Cached city and product HTML |
| Service `WORKER_SELF_REFERENCE` | `city-adventures` | OpenNext cache |

`database_id` in `wrangler.jsonc` is a placeholder. Replace it after `d1 create`. Do not deploy with the placeholder.

City and product pages use `revalidate = 3600`. The first build bakes them from the local database. Later requests on the Worker are served from the cache bucket and refresh from D1.

## 1. Build check

From a machine with the local database already seeded (`npm run db:setup`):

```bash
npm run cf:build
```

That is `opennextjs-cloudflare build`. It has to finish with exit code 0. It does not deploy.

## 2. Workers Paid and the spending limit

In the Cloudflare dashboard, on the account that already has the info site:

1. Workers & Pages → Plans → enable Workers Paid ($5/month).
2. Set a Workers spending limit of $0 above the included usage, so extra requests are rejected instead of billed. The limit does not remove the $5 subscription.
3. Add a billing email alert at the same screen.

No card is added by this repository.

## 3. Create D1 and the buckets

Log in once, yourself: `npx wrangler login`.

```bash
npx wrangler d1 create city-adventures
npx wrangler r2 bucket create city-adventures-files
npx wrangler r2 bucket create city-adventures-cache
```

Copy the `database_id` from the first command into `wrangler.jsonc` (`d1_databases[0].database_id`).

Create the tables:

```bash
npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script --output prisma/d1/schema.sql
npx wrangler d1 execute city-adventures --remote --file=prisma/d1/schema.sql
```

Seed from the local shop database (run `npm run db:setup` first if it is empty):

```bash
npx tsx scripts/export-d1-seed.ts > prisma/d1/seed.sql
npx wrangler d1 execute city-adventures --remote --file=prisma/d1/seed.sql
```

`prisma/d1/` is generated on the machine that deploys. It is not required in git. The seed includes the example partner. Delete that partner in D1 before real guests use the shop.

### Later schema changes

A database created before 2026-12-11 needs the gift columns (already applied to the live D1):

```sql
ALTER TABLE "Order" ADD COLUMN "giftRecipientName" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Order" ADD COLUMN "giftRecipientEmail" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Order" ADD COLUMN "giftMessage" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Order" ADD COLUMN "giftSendOn" DATETIME;
ALTER TABLE "Order" ADD COLUMN "giftSentAt" DATETIME;
ALTER TABLE "DownloadGrant" ADD COLUMN "isGift" BOOLEAN NOT NULL DEFAULT false;
```

A database created before 2026-12-21 needs the payout columns and the page view table (already applied to the live D1). Use `ADD COLUMN`, not the table rebuild that `prisma migrate diff` proposes:

```sql
ALTER TABLE "Partner" ADD COLUMN "payoutName" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Partner" ADD COLUMN "iban" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Partner" ADD COLUMN "bic" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Partner" ADD COLUMN "vatNumber" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Settlement" ADD COLUMN "paidAt" DATETIME;
ALTER TABLE "Settlement" ADD COLUMN "paidCents" INTEGER;
ALTER TABLE "Settlement" ADD COLUMN "paidReference" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Settlement" ADD COLUMN "paidIban" TEXT NOT NULL DEFAULT '';
CREATE TABLE "PageView" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "day" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT '',
    "country" TEXT NOT NULL DEFAULT '',
    "referrerHost" TEXT NOT NULL DEFAULT '',
    "source" TEXT NOT NULL DEFAULT '',
    "medium" TEXT NOT NULL DEFAULT '',
    "campaign" TEXT NOT NULL DEFAULT '',
    "device" TEXT NOT NULL DEFAULT '',
    "isEntry" BOOLEAN NOT NULL DEFAULT false
);
CREATE INDEX "PageView_day_idx" ON "PageView"("day");
```

A database created before 2026-12-22 needs the teaser signup table (apply after merge, before relying on the landing pages in production):

```bash
npx wrangler d1 execute city-adventures --remote --file=prisma/teaser-signups.sql
```

The SQL is idempotent (`CREATE TABLE IF NOT EXISTS`). The app also creates the table on first signup if it is missing.

Add columns to D1 before deploying code that reads them. The Worker has a daily cron trigger (`wrangler.jsonc`, 06:05 UTC) that sends gift mails whose day has come; it calls `/api/gifts/dispatch` with the `AUTH_SECRET` secret, then `POST /api/teaser/send-followups` for teaser Mail 2, then deletes page views older than 400 days.

## 4. API token for a non-interactive deploy

Create one account API token in the Cloudflare dashboard (My Profile → API Tokens → Create Custom Token). Do not put it in git.

Scope it to this account, and the zone permissions to the zone `playcityadventures.com` only.

| Scope | Permission | Why |
| --- | --- | --- |
| Account | Workers Scripts — Edit | Upload the Worker |
| Account | D1 — Edit | `wrangler d1 execute` |
| Account | Workers R2 Storage — Edit | Create nothing from CI if the buckets already exist; required for `wrangler r2 object put` and for the deploy to bind the buckets |
| Account | Account Settings — Read | Wrangler reads the account |
| Zone `playcityadventures.com` | Workers Routes — Edit | Attach the custom domains in `wrangler.jsonc` |
| Zone `playcityadventures.com` | DNS — Edit | Write the apex and `www` records when the Worker takes the domain |
| Zone `playcityadventures.com` | Zone — Read | Wrangler looks up the zone |

That token does not need Pages access. Move the Pages hostnames in the dashboard first (section 6). Add Account → Cloudflare Pages → Edit only if you want a script to remove the Pages domains instead of clicking.

```bash
export CLOUDFLARE_API_TOKEN="paste-the-token"
export CLOUDFLARE_ACCOUNT_ID="the-account-id"
```

Wrangler then skips `wrangler login`.

## 5. Secrets and the public address

`NEXT_PUBLIC_SITE_URL` is already `https://playcityadventures.com` in `.env.production`. It is inlined at build time. Rebuild after changing it.

Set runtime secrets with `npx wrangler secret put <NAME>`. Do not commit the values.

| Secret | Required to serve |
| --- | --- |
| `AUTH_SECRET` | Yes. At least 32 characters. A new value, not the local one. |
| `ADMIN_PASSWORD` | Yes. At least 12 characters. |
| `PAYMENTS_MODE` | `simulate` until Stripe is ready, then `stripe`. |
| `RESEND_API_KEY` | Yes, before a customer must receive the download by email. |
| `EMAIL_FROM` | `orders@playcityadventures.com` |
| `BREVO_OUTREACH_API_KEY` | Yes, before teaser Mail 1 / Mail 2 can leave Brevo. Never reuse this for order mail. |
| `COMPANY_EMAIL` | `info@playcityadventures.com` |

`COMPANY_EMAIL` and `EMAIL_FROM` are also in `.env.production` so a build has them. Repeat them as Worker variables if a request reads them only from the Worker environment (`npx wrangler secret put` works for both).

Still required before charging real buyers, same names as `.env.example`:

- `STRIPE_SECRET_KEY` (`sk_live_…` for real charges, `sk_test_…` for a closed trial)
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (build-time, then rebuild)
- `COMPANY_LEGAL_NAME`
- `COMPANY_ADDRESS`
- `COMPANY_ENTERPRISE_NUMBER`
- `COMPANY_VAT_NUMBER`
- `INGEST_API_KEY` (only if something calls `POST /api/ingest`)
- `SETTLEMENT_HOLDING_DAYS` (`14`)
- `SETTLEMENT_MINIMUM_CENTS` (`2500`)
- `SITE_INDEXABLE` (`true` only when the demo banner and sample files are gone). It opens `/robots.txt` and removes the noindex tag. `/sitemap.xml` lists every public page in the four languages.

For the PDF ingest against D1, the same API token can be `CLOUDFLARE_D1_TOKEN` if it includes D1 Edit. Also set:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_DATABASE_ID` (the same id as in `wrangler.jsonc`)

## 6. Domain: info site first, then the shop takes the apex

Do this in the dashboard before `opennextjs-cloudflare deploy`. The Worker config already claims the apex and `www`:

```jsonc
"routes": [
  { "pattern": "playcityadventures.com", "custom_domain": true },
  { "pattern": "www.playcityadventures.com", "custom_domain": true }
]
```

`info.playcityadventures.com` is not in that list.

1. Workers & Pages → the Pages project **smartformkit** → Custom domains → **Set up a custom domain**.
2. Enter `info.playcityadventures.com`. Cloudflare adds the DNS record for `info` and points it at this Pages project. Wait until the status is Active and https://info.playcityadventures.com serves the info site.
3. On that same Custom domains list, open the menu for `playcityadventures.com` and choose **Remove domain**. Repeat for `www.playcityadventures.com` if it is listed. Removing the hostname deletes the Pages DNS that sent the apex to `smartformkit`. The apex stops serving the info site at this moment, so do it only after step 2 is Active.
4. Deploy the Worker (section 7). Wrangler attaches `playcityadventures.com` and `www.playcityadventures.com` and writes their DNS to the Worker. The canonical origin is the apex. `www` serves the same shop.
5. Leave `info` on the Pages project. Do not add it as a Worker route.

Email → Email Routing → enable it on `playcityadventures.com` → destination address is a personal inbox → route `info@playcityadventures.com` to that inbox. Routing only receives mail. It uses MX records on the apex. Resend must not put an MX on the apex (next section).

## 7. Resend on the free plan

Approved. Do not send from a Resend onboarding address.

1. In Resend, add the domain `playcityadventures.com` in the EU region (`eu-west-1`) so the mail stays in Europe. Leave the return-path at the default `send`.
2. Open the domain’s Records tab and copy those rows into Cloudflare DNS. Grey-cloud any CNAME (DNS only). The values below are the shape Resend documents; if the Records tab shows different targets, use the tab.

DKIM, a TXT record. The `p=` value is generated for this domain. Copy the whole string from Resend:

```text
resend._domainkey.playcityadventures.com   TXT   p=...
```

SPF and return-path live on `send.playcityadventures.com`, not on the apex, so they do not fight Email Routing’s MX:

```text
send.playcityadventures.com   MX    10   feedback-smtp.eu-west-1.amazonses.com
send.playcityadventures.com   TXT        v=spf1 include:amazonses.com ~all
```

Domains created after August 2026 may show two CNAMEs instead of that MX and TXT, on `send.playcityadventures.com` and `rsend.playcityadventures.com`. Add both, DNS only, and do not also add a TXT on the same name.

Optional DMARC on the apex, one TXT:

```text
_dmarc.playcityadventures.com   TXT   v=DMARC1; p=none; rua=mailto:info@playcityadventures.com
```

3. Wait until Resend marks the domain verified.
4. Create an API key in Resend with “Sending access” for `playcityadventures.com` only, and set it on the Worker as the secret `RESEND_API_KEY` (dashboard: Workers → city-adventures → Settings → Variables and Secrets, type Secret). No redeploy is needed.
5. `EMAIL_FROM` is `orders@playcityadventures.com`. That is the order and partner mail. `info@playcityadventures.com` stays the public contact and the inbox Email Routing delivers. The free plan has a daily cap; confirm the current number on Resend’s pricing page. It is enough while the shop has little traffic.

## 8. Deploy

Only after the D1 id is in `wrangler.jsonc`, the tables and seed are loaded, the Pages apex is removed, and the token is in the environment:

```bash
npm run cf:build
npx opennextjs-cloudflare deploy
```

This repository does not run those against the live account.

## 9. Real PDFs

The drop is a folder plus `manifest.json`. Each row is one file. `file` is optional and defaults to `<slug>/<locale>/<role>.pdf`.

```text
incoming/
  manifest.json
  bruges-kids/en/kids-a4.pdf
  bruges-kids/en/kids-letter.pdf
  bruges-kids/en/companions.pdf
```

```json
{
  "files": [
    { "slug": "bruges-kids", "locale": "en", "role": "kids-a4" },
    { "slug": "bruges-kids", "locale": "en", "role": "kids-letter" },
    { "slug": "bruges-kids", "locale": "en", "role": "companions" }
  ]
}
```

Roles: `kids-a4`, `kids-letter`, `adult-a4`, `adult-letter`, `companions`. A kids or adult game needs the three roles for its kind. A bundle needs all five. Bruges kids and adult, Amsterdam, Paris, New York, London and Rome need `en`, `nl`, `fr`, and `de`. The Bruges bundle needs `nl`, `fr`, and `de` (there is no English bundle pack). Barcelona, Venice and Edinburgh need `en` only.

A folder with no `manifest.json` is still read from that same layout.

Dev, local disk and SQLite:

```bash
npx tsx scripts/ingest-pdfs.ts ./incoming
```

Remote R2 and D1, after the bucket exists and the Cloudflare variables are set. This command does not create the bucket:

```bash
npx tsx scripts/ingest-pdfs.ts ./incoming --target r2
```

Each file stores its SHA-256. `filesAreSample` turns off only for a product whose manifest (or folder) contains every required file. Until then the download stays the one-page sample.

### The packs already in R2

The real game packs are already in `city-adventures-files` under `catalog/<slug>/<locale>/<role>.pdf`. Many of them are ZIP archives despite the `.pdf` key (131 ZIP, 29 PDF). Every A4 or Letter pack starts with a file whose name begins with `00`. `companions` is the phone edition: a PDF, or a ZIP that also holds guides and extras. `prisma/catalog-files.json` records each object's size, SHA-256 and real format, checked on 9 Dec 2026.

The Worker build (`npm run cf:ci`) and `scripts/deploy-cloudflare.sh` seed with `SEED_CATALOG_FILES=r2`, so prebuilt pages and a fresh D1 already use these files. Local development keeps the one-page samples. To point an existing D1 at them:

```bash
npx tsx scripts/link-r2-catalog.ts > prisma/d1/link-catalog.sql
npx wrangler d1 execute city-adventures --remote --file=prisma/d1/link-catalog.sql
```

Customers get `City-Adventures_<slug>_<locale>_<role>.zip` or `.pdf`, with the matching content type. Downloads stream from R2 and are not held in memory. Every object under `catalog/` is now sold (160 files, 18 products).

## 10. Go-live checklist

Blocker means a real customer should not pay, or should not be sent here as the public shop, until it is done. Nice-to-have can wait.

| Item | Class | Notes |
| --- | --- | --- |
| Workers Paid, spending limit at $0 over the included usage, D1 id filled in, buckets created, schema and seed applied | Blocker | Section 2 and 3. The placeholder database id must not be deployed. |
| Apex moved off Pages `smartformkit`, info site live on `info.playcityadventures.com`, Worker serving `https://playcityadventures.com` | Blocker | Section 6. |
| Real PDFs ingested and `filesAreSample` off for every product you sell | Done for all 18 products on 9 Dec 2026 | Section 9, “The packs already in R2”. |
| Remove the demonstration banner and the seeded example partner (`partner@example.com`, property `maison-demo`) from the production database | Blocker | The banner says the catalog is a demonstration. The seed partner is not a real host. |
| `AUTH_SECRET` and `ADMIN_PASSWORD` set to new production values | Blocker | |
| Stripe live secret, publishable key, and webhook signing secret. Webhook URL `https://playcityadventures.com/api/webhooks/stripe`, event `checkout.session.completed`. `PAYMENTS_MODE=stripe` | Blocker for taking real money | `sk_test_` keys are enough for a closed trial and are not enough to charge a customer. |
| Resend domain verified, `RESEND_API_KEY`, `EMAIL_FROM=orders@playcityadventures.com` | Done (10 December) | Otherwise the buyer does not receive the download mail. |
| Full postal address, Belgian enterprise number, and VAT number in the Worker env. A person reviews the terms, privacy, cookies, and partner terms | Blocker | The legal pages say they are a working text. Do not invent the VAT number. |
| OSS registration before selling digital goods to consumers in other EU countries | Blocker for non-Belgian EU buyers | Belgium-only sales can start once the Belgian VAT number is on the receipt. Intra-EU VAT numbers are format-checked only. A live VIES lookup is not connected. |
| `SITE_INDEXABLE=true` on the Worker (opens `robots.txt`, removes noindex, sitemap at `/sitemap.xml`) | Blocker for a public launch | Leave it off until the samples and the demo banner are gone. |
| Email Routing for `info@playcityadventures.com` | Nice-to-have | The address is the public contact. The shop can send from `orders@` without it. |
| Invoice or receipt PDF, credit note, and a refund that also revokes the download | Nice-to-have for the first Belgian sale if you record the sale in the books another way | Needed before the bookkeeping is left only to this shop. |
| Customer accounts, payout files to a bank, stronger rate limiting | Nice-to-have | Settlement stays a manual confirmation. No money is sent automatically. |
| `www` redirect to the apex | Nice-to-have | Both hostnames serve the shop. |

## Local commands that stay as they are

```bash
npm run dev
npm test
npm run db:setup
npm run cf:build
```
