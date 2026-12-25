# Changelog

## 2026-12-25

- Layout shift (CLS) is 0 on every page: Inter and Manrope are self-hosted under `public/fonts/` (latin and latin-ext, versioned names, cached for a year), the two latin files are preloaded in the page head and use `font-display: optional`, so text never jumps when a font arrives. Cart and checkout reserve their height while the cart loads (live CLS was 0.47 there), and the cart counter in the header keeps its width. The 5 test page views from 21 December were removed from `PageView`.
- Mobile-first catalog and checkout. Homepage: the city finder sits right under the hero (search plus compact two-column city tiles with the booklet covers). Destinations: search and scrollable country chips under the title, cities grouped by country with the country name as a link to its page. Adventures: on a phone the city and kind filters open in a bottom sheet (with a city search above 12 cities); product cards show the covers larger and sit side by side with the text on a phone. The catalog intro counts cities instead of listing them. The footer is shorter on a phone; every city link stays in the HTML. After adding a game, the phone buy bar becomes "Naar het mandje". Cart lines are compact with the cover as thumbnail and a sticky checkout bar; at checkout the order summary comes first on a phone, company and VAT fields sit behind "Ik koop als bedrijf" (same fields and payload), inputs use 16px text and buttons, links and checkboxes have tap areas of at least 44px. Prague, Florence, Berlin and Porto have cover previews. Prices, VAT, checkout and payment logic, routes, sitemap and structured data are unchanged.
- Homepage, destinations overview and the city-count sentence now list every live city with published games from D1, including Florence, Prague, Berlin and Porto. Country pages resolve `cz`, `de` and `pt`, and the footer follows the same live catalog. If the database is unavailable, the shop falls back to the checked-in catalog.
- Blog batch 5: Porto family guides in English, Dutch, French and German (4 articles). Each language blog index lists thirteen city articles, and the sitemap includes 56 blog URLs. Cover images for Porto are under `public/og/`.

## 2026-12-24

- Blog batch 4: Prague, Florence and Berlin family guides in English, Dutch, French and German (12 articles). Each language blog index lists twelve city articles, and the sitemap includes 52 blog URLs. Cover images for the three cities are under `public/og/`.

## 2026-12-22

- Bruges 3-stop mini-teaser: landing pages at `/nl/gratis-proefspel`, `/en/free-teaser` and `/de/kostenlose-vorschau`, with the three PDFs under `public/teasers/`. Signup stores a row in `teaser_signups`, Mail 1 goes out immediately through Brevo (`BREVO_OUTREACH_API_KEY`, sender `hello@outreach.playcityadventures.com`), and the thank-you state offers the PDF at once. The daily Worker cron sends Mail 2 after 48 hours unless the visitor used the 1-click unsubscribe link. Resend stays reserved for webshop order mail.

## 2026-12-21

- Admin › Bezoekers: visits per day (or per week for a year), page views, pages per visit, conversion, and where visitors come from: channel (search, AI assistants, social, partners, campaigns, email, other sites, direct), referring sites, countries, landing pages, most viewed pages, utm campaigns, partner links, devices and languages, for 7, 30, 90 or 365 days. The Worker writes one anonymous `PageView` row per page view after the response (edge-cached pages included): page, Belgian day, language, country, referring host, utm codes, device type and whether it is the start of a visit. No cookie, IP address or user agent is stored; bots, prefetches, admin and the partner portal are skipped; the daily cron deletes rows older than 400 days. Privacy text updated in four languages.
- Partner payouts: account holder, IBAN (checked with mod 97), BIC and VAT number per partner. A confirmed statement can be marked as paid with amount, date and reference (the IBAN is copied at that moment) or set back. Uitbetalingen shows what is still to pay with the bank details, balances per partner (earned, still to settle, to pay, paid) and the paid history; CSV `?kind=payouts`. Nothing transfers money: it is bookkeeping for transfers made at the bank.

## 2026-12-20

- Mobile LCP: the homepage hero text no longer starts at `opacity: 0`, so the H1 can paint as soon as CSS arrives. The look-inside preview images stay lazy and are no longer preloaded on first load. The header language switcher ships a slim blog slug map instead of the full article index. Preview and share images cache for a week, and the public edge cache matches the one-hour page revalidate window.
- Blog batch 3: New York, Barcelona and Venice family guides in English, Dutch, French and German (12 articles). The earlier 24 city guides now open with a short factual summary block. The page template still supplies the H1 and FAQ, so those duplicates stay out of the Markdown bodies. Each language blog index lists nine city articles, and the sitemap includes 40 blog URLs.

- Footer links to the official Instagram and Substack profiles (`rel="noopener noreferrer"`, new tab). Organization JSON-LD `sameAs` keeps the existing Pinterest, Etsy, WordPress and Quora URLs and adds those two profiles.
- Homepage “Look inside / Try a sample clue” section: real Bruges kids booklet pages from `public/previews/`, plus a client-only sample riddle from the free sample PDF (hint and answer toggles, no account). Copy states kids 6–12 with an adult (€9.95), detective games 16+ (€14.95), bundle €19.95, instant download, one purchase per group, paper or phone.
- Blog batch 2: Amsterdam, Paris and London family guides in English, Dutch, French and German (12 articles). The blog index in each language now lists six city articles, and the sitemap includes 28 blog URLs.
- Multilingual blog at `/[locale]/blog` and `/[locale]/blog/[slug]`. Articles are Markdown with YAML frontmatter in `content/blog/<locale>/<slug>.md`, bundled at build time so the Cloudflare Worker never reads the filesystem. Index and article pages carry canonical URLs, hreflang for the translations that exist, Open Graph, Twitter cards, and BlogPosting / BreadcrumbList / FAQPage JSON-LD. Blog URLs are listed in `/sitemap.xml` (IndexNow reads that sitemap). Header and footer link to the blog. Empty locales show a short empty state.
- First city articles: Bruges, Rome and Edinburgh in English, Dutch, French and German. The page template supplies the H1 and FAQ block, so those duplicates were removed from the Markdown bodies.
- `/robots.txt` is answered by the Worker as `text/plain` with cache headers, without a Next.js cold start. Middleware no longer runs on `/robots.txt` or `/sitemap.xml`.

## 2026-12-19

- `/llms.txt` is a plain-text summary of the shop. The sitemap lists `x-default` (English) and `lastmod`. City pages use city-specific questions and TouristTrip structured data from catalog start and finish points. Barcelona and Venice destination intros follow the same family-guide style as the other cities. Organization JSON-LD lists the Pinterest, Etsy, WordPress and Quora profiles. IndexNow: `/{key}.txt` plus `npm run seo:indexnow`.

## 2026-12-18

- Stray file paths at the top level (/apple-touch-icon.png, /wp-login.php, /.env, /foo.php) gave HTTP 500: they reached `app/[locale]` with the file name as language, and the home page's `localeCompare` threw "Invalid language tag". The middleware now also sees paths with a dot and rewrites unknown ones outside a language to the same path inside the visitor's language, where the catch-all answers 404. App files (favicon, apple-icon, robots, sitemap, logo) and the static folders (previews, og, samples) are untouched. Test: `src/lib/stray-paths.test.ts`.
- Lighter pages: RouteArt is a client component, so the page payload carries its props instead of every line and circle a second time, and its background texture uses whole numbers and shared attributes (same picture, pixel for pixel). /en went from 329 KB to 212 KB of HTML (49.6 to 32.5 KB gzip), /en/adventures from 618 KB to 375 KB (62.2 to 34.8 KB gzip).
- Only the message keys client components use on every page go to the browser (header, error page, search, add-to-cart). Cart, checkout, payment simulation and order lookup get their namespace on their own page.
- The filters on /adventures work in the browser: every card is rendered once, a click hides the others and updates the address with pushState, so filtering needs no server render. /adventures?city=…&kind=… still works as a direct link.
- Tracking parameters (utm_*, gclid, fbclid, msclkid and similar) no longer bypass the edge cache; the page is rendered and cached for the address without them. ?ref=, ?sid=, filters and RSC requests still go to Next.js, so the partner cookies are set as before.
- `public/_headers`: build files under /_next/static are cached for a year (immutable); previews, share images, sample PDFs, the logo and the favicon for a day (stale-while-revalidate a week). HTML keeps max-age=0.

## 2026-12-16

- Edinburgh is the ninth city (English files only): The Secret Guardians of Edinburgh (kids, 10 stops, 2.2 km), The Thirteenth Close (adults, 12 stops, 2.9 km) and the Edinburgh bundle. Eleven new packs in R2 under `catalog/edinburgh-*/en/`, preview pages, OG images, a free sample page, and the city lists, meta descriptions and FAQ updated in four languages.

## 2026-12-11

- Gifts: at checkout a buyer can tick "This is a gift" and add the recipient's name and email, a personal message and a delivery date up to a year ahead. After payment the buyer gets the usual confirmation, which says when the gift goes out; the recipient gets their own mail with a seven-day link and the message. Their order page shows who it is from and hides prices. Gifts with a later date go out with a daily cron run (06:05 UTC); a mail that fails is retried daily for two weeks, and a fully refunded order sends nothing. The admin order page shows the gift and its status. The privacy statement mentions the recipient's data.
- Free sample page per city: a two-page PDF (an intro page and stop 1 of the kids' game, the page the gallery already shows) in every language the game has, under `public/samples/`. City pages and the kids and bundle product pages offer it, without asking for an email address.
- FAQ page (`/faq`) with twelve questions in four languages and FAQPage structured data, linked from the footer and from How it works, in the sitemap and the edge cache.
- Legal pages (terms, privacy, cookies) rewritten in four languages without development wording. They show a last-updated date and now cover the seller, prices and VAT, payment, delivery by download link, the waiver of the withdrawal right, defective files (replacement file or new link, otherwise a refund of that game), safety while playing, complaints (reply within 14 days, Belgian Consumer Mediation Service), the processors used and every cookie the shop sets.
- Ages are the same everywhere: kids games 6–12 with a grown-up, adult games from 16. Product data in code and in D1 were updated.
- Every image has an alt text: the second cover in a stack and the gallery pages name the game and the page.
- Cart, checkout, order lookup and the partner dashboard and password pages have a meta description; legal and collection pages have longer ones. Collection texts no longer describe the catalog sources.
- The partner application form asks for the country from a list instead of a two-letter code.
- Pages served from the edge cache tell the browser to revalidate, so a deploy shows up straight away.
- Worker CPU (Cloudflare error 1102): the Worker entry is now `cloudflare/worker.ts`. It answers public pages (home, destinations, adventures, collections, how it works, about, legal, indoor, sitemap, robots and the search index) from Cloudflare's edge cache for ten minutes, keyed by the deployed version so a deploy never serves old pages; cart, checkout, orders, partner, admin and guest pages, the API and any URL with a query string always go to Next.js. The same entry sends `www` and plain `http` to `https://playcityadventures.com` with a 301.
- The database client is built once per Worker isolate instead of on every query in API routes.
- `/api/checkout/quote` prices the cart with one small query. The search field loads one small index per language (`/api/search-index/<locale>`, cached at the edge) and filters in the browser instead of querying the database on each keystroke; it also matches country names.
- VAT reverse charge is off until a live VIES check is connected: every buyer in the EU pays the VAT of their country, and a VAT number only goes on the invoice. The checkout texts say so.
- Faster pages: the home page and the city and country pages no longer read the currency cookie on the server, so they are cached like the product pages. Prices render in euro and switch to the visitor's preview currency (USD or GBP) in the browser.
- Page galleries, covers and cards load a 360 px copy of each preview page where the slot is small (`N-360.webp` next to every `N.webp`), and the cover at the top of a product or city page loads first.
- Accessibility: small text in the stamp, brass and grey tones now meets the 4.5:1 contrast norm, city tiles have a darker gradient behind the text, and the destination and adventure lists keep a correct heading order.
- Partners who forgot their password ask for a link on the login form. The mail (in the shop language) holds a link that works for one hour and only once; on the page behind it they choose a new password and are logged in straight away. The answer on the form is the same whether the address is known or not.
- Public pages no longer send the admin, partner, mail and SEO texts to the browser. Admin and partner pages get their own texts.
- Amsterdam, Paris and New York now sell in Dutch, French and German as well as English. The 99 new packs (kids, adult and bundle, every paper size, plus the phone editions) were built from the customer files in the SmartFormKit Drive folder, in the same layout as the English packs, and stored in R2 under `catalog/<product>/<nl|fr|de>/`. D1 holds the matching download rows, so buyers can pick these languages at checkout.
- Product names for these games follow the title on the covers in each language, the page galleries and covers show the pages in the shop language, and the share images for these cities use the localized covers.
- Shop texts no longer say these games are English only.
- The French kids galleries for London and Rome now include the diploma page.
- New city: Barcelona (Spain), with Tessa and the Lost Mosaic for kids, The Architect’s Secret for adults, and the bundle. The game files are in English; the shop texts say so in every language. Nine packs are in R2 under `catalog/barcelona-*/en/`, D1 has the destination, products, texts, downloads and collection entries, and the city has its own page gallery and share images. Lists of cities in the shop texts now name Barcelona.
- New city: Venice (Italy), with Zeno and the Lost Carnival Mask for kids, The Cartographer’s Secret for adults, and the bundle. The game files are in English. The eleven packs in R2 under `catalog/venice-*/en/` were checked (structure, zip integrity, and checksums against the Drive originals); D1 has the destination, products, texts, downloads and collection entries, and the city has its own page gallery and share images.

## 2026-12-10

- Admin is now a tool with five pages and a tab bar. **Overview**: revenue this month (with the change against last month), last month, last 12 months, average order, share via partners, open commission, partner visits and unfinished checkouts, a chart of revenue per month, best sellers, countries, file languages, the latest orders, and the go-live checks. **Orders**: search by number, e-mail, name or company, filter by status, real or test orders and dates, 40 per page, a CSV of all paid orders for bookkeeping. Each order has its own page with games, net, VAT and total, buyer and VAT details, downloads used and link validity, the partner, channel and commission, a button to send the download mail again, and refund booking. **Partners**: applications on top with approve or reject, a table with visits, sales and open commission per partner, and traffic per channel across all partners. Each partner has a page with key figures, channels with conversion, orders, commission, settlements, guest page, an internal note, and buttons to suspend, reactivate or send a new login. **Products**: every game per city with cover, files per language, sales, a price field and an online/offline switch. **Payouts**: the monthly settlements and the history of confirmed payouts.
- A suspended partner loses the dashboard and the CSV export at once, even with a valid login cookie.
- SEO in all four languages: every page has its own title and description in the page language, a canonical link, hreflang links for nl, en, fr and de (x-default nl), Open Graph and Twitter tags with a share image (one per language for the site, one per city and language with the real covers, in `public/og/`). Cart, checkout, order, partner dashboard, admin and guest pages are noindex.
- Structured data (JSON-LD): Organization and WebSite on every page, Product with price and stock plus breadcrumbs on product pages, breadcrumbs, the list of games and the questions on city pages, and the questions on the home page.
- `<html lang>` is now set by the server per language (no more script that changes it afterwards). Unknown paths inside a language get the localized 404 page.
- The sitemap also lists the collections. New logo (`/logo.png`) and Apple touch icon.
- The about page no longer mentions Etsy.
- Product pages no longer show the internal Etsy block (listing IDs and status), and Etsy listing data and price notes are no longer sent to the browser at all.
- Game titles follow the language: Bruges, London and Rome games carry the title printed on their nl, fr or de files (for example "Het geheim van de Gouden Draak"); games with English files only keep their English title. Bundles are named per language ("Bundel Brugge", "Pack Londres", "Rom-Paket"). New orders store the title in the language of the files bought.
- City pages redesigned to sell: a hero with the real game covers, facts (games, from-price, file languages, instant download), the games, a "look inside" section per game with real pages from the files (cover, story or letter, route map, a stop, puzzle cards or suspects, certificate) that open large with arrows and Escape, what each game holds, three steps, the bundle offer and questions.
- Product cards and product pages show the real covers, and product pages get the same page gallery. The 30 preview sets (11 MB of webp in `public/previews/`) come from the A4 colour PDFs in R2, in the shop language where the game has it, else English.
- Live: The Botanist BV is the seller (footer, about, privacy, partner terms). The demo banner and test wording are gone, search engines may index the shop, and Stripe runs with the live key and a live webhook.
- After a Stripe payment the buyer lands straight on the order page with downloads; the Stripe session id is swapped for the download token.
- The checkout only mentions simulate mode when payments are simulated.
- A failed order or partner mail is logged on the Worker (`order_mail_rejected`, `order_mail_failed`, `partner_mail_rejected`). Worker logs are on.
- Partner commission works in monthly steps: 20% on sales 1 to 9, 25% from the 10th sale, 30% from the 25th sale, per partner and calendar month (UTC). Test orders, fully refunded orders and purchases by the partner itself do not count, and a partner buying through its own code earns nothing. The dashboard shows this month's rate and the sales left to the next step.
- Partner applications wait for approval. The shop gets a mail per application; approving in the admin sends the partner a branded welcome mail in its language (from the country code) with login, code, guest page and the steps. The public example login is gone. Partner texts and terms rewritten in four languages.
- Partner kit in the dashboard, in the partner's choice of nl, en, fr or de: an e-mail banner, website banner, Instagram post, story and a printable QR card with the venue name, the real covers of its city's games and a QR code with its own channel. The images are drawn in the partner's browser (satori, then canvas to PNG), because rasterising on the Worker exceeds its CPU limit (error 1102); a browser that refuses the canvas gets the SVG. The QR code downloads as SVG from the server and as PNG drawn in the browser. Also ready-to-copy texts for the pre-arrival mail, WhatsApp, website and social, and a website widget in plain HTML with the covers. The PDF kit and the server image route are gone.
- Guest landing page (`/p/<slug>`) redesigned: "recommended by" hero, the city's games, three steps, and at most six other cities with a link to all.
- Traffic per channel: every kit link and QR code records where the guest came from (website, welcome guide, confirmation, pre-arrival, social, messaging). The dashboard shows visits, purchases and conversion per channel. Bots and link previews (WhatsApp, Facebook, Outlook…) are no longer counted, and the last partner link a guest clicks wins.

## 2026-12-09

- Order page, order lookup and test payment page restyled in the new design: status badges, download cards, order summary with route art, lookup form in a side panel. Copy added in nl, en, fr and de.
- `robots.txt` and a new `sitemap.xml` (all public pages, four languages, hreflang) follow `SITE_INDEXABLE`. The static `public/robots.txt` is gone.
- Refunds on D1: a conditional update books the amount first, so simultaneous refunds cannot exceed what was paid. A settlement confirmation that loses a race returns `already_confirmed` instead of an error.
- Real game packs: all 17 products now deliver the files already in R2 under `catalog/` (127 files, checked by size and SHA-256). Downloads stream from R2 with the right type (`.zip` or `.pdf`). The order page labels each file (game, paper size, phone edition) with its size.
- Sample wording removed: banner, footer, FAQ, home facts, about page and each product’s “what’s included” now describe the real packs. Worker builds seed with `SEED_CATALOG_FILES=r2`, so prebuilt pages match production right after a deploy.
- Bruges in every language: the kids and adult games now sell in nl, en, fr and de, and a new Bruges bundle (€19.95) sells in nl, fr and de. All 160 files in R2 are in use.
- Order e-mail: HTML and plain text in the order’s shop language (nl, en, fr, de), with the download button, items, total, validity, how to unzip, a test-order notice and the lookup link. Sent as “City Adventures <orders@…>” with reply-to the company address. It goes out once `RESEND_API_KEY` is set on the Worker and the domain is verified in Resend.
- Stripe on Workers: the client uses fetch, the webhook verifies with `constructEventAsync` (Web Crypto) and also handles `checkout.session.async_payment_succeeded`. Checkout opens in the shop language and lists the games bought. Tested against a Stripe sandbox: session creation from the shop, and signed versus forged webhooks on the Worker build.

## 2026-12-08

- Visual redesign of the public shop: new homepage (hero with case-file visual, kind chooser, city cards, featured adventures, how-it-works, FAQ), single-row header with a language/currency menu, richer footer.
- Product cards and covers use generated route artwork (`src/components/route-art.tsx`): an abstract trail drawn from each game's stop count. No photos and no pictures of real places.
- Product page: large cover with start and finish, fact tiles, sticky buy box with trust points, mobile buy bar.
- Adventures list with sticky filters, destination and city pages with a shared page hero, restyled cart, checkout, how-it-works, about, partners and 404.
- Product descriptions, practical info, ages and city descriptions are translated into Dutch, French and German (`prisma/translations.ts`). Texts written in `games.ts` still win. English copy and the Dutch Rome text are rewritten for shoppers, without internal source notes. City names are translated in all four languages. The "English source" note is no longer appended to names and ages; a small line under the description says when it is in English.

## 2026-12-02

- Shop foundation: catalog, four languages, simulate checkout, sample delivery, partner application.
- Aligned the visual system with the master prompt and rebuilt the homepage, destination URLs, collections and currency preview.
- Hospitality slice: guest page, stable property id, QR SVG/PNG, room-card PDF, referral sessions, 30% commission, refund reversals.
- Digital-only partner kit. Print pieces removed. New partners are activated immediately. Payouts stay manual.
- Catalog: six cities, Belgian shelf prices €9.95 / €14.95 / €19.95, confirmed Bruges Etsy IDs.
- Cloudflare Worker build (OpenNext, D1, R2, PBKDF2). Not deployed. Production origin `https://playcityadventures.com`; the info site moves to `info.playcityadventures.com`. See DEPLOY.md. Real PDFs load through `scripts/ingest-pdfs.ts` and a `manifest.json`.
