# Changelog

## 2026-12-02

- Shop foundation: catalog, four languages, simulate checkout, sample delivery, partner application.
- Aligned the visual system with the master prompt and rebuilt the homepage, destination URLs, collections and currency preview.
- Hospitality slice: guest page, stable property id, QR SVG/PNG, room-card PDF, referral sessions, 30% commission, refund reversals.
- Digital-only partner kit. Print pieces removed. New partners are activated immediately. Payouts stay manual.
- Catalog: six cities, Belgian shelf prices €9.95 / €14.95 / €19.95, confirmed Bruges Etsy IDs.
- Hotel guest codes: 15% off, one code per partner. Commission defaults to 0% and stays off until an admin sets a rate.
- Cloudflare Worker build (OpenNext, D1, R2, PBKDF2). Not deployed. Production origin `https://playcityadventures.com`; the info site moves to `info.playcityadventures.com`. See DEPLOY.md. Real PDFs load through `scripts/ingest-pdfs.ts` and a `manifest.json`.
