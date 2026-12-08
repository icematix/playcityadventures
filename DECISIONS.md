# Decisions

- Brand colors and type follow the prompt: forest `#203D32`, ivory `#FAF9F5`, gold `#E7BD79`, terracotta `#BF7055`, ink `#242824`, sand `#EEE7D8`, Manrope for headlines, Inter for text. The name stays City Adventures until a trademark check. Override with `NEXT_PUBLIC_BRAND_NAME` only if we add that env later; the header still uses the words City Adventures.
- No stock or generated city photography. The prompt forbids imagery we do not own and forbids presenting generated architecture as a real place.
- Belgian shelf prices include 21% VAT and are the same in every city: children €9.95, adult €14.95, bundle €19.95. Checkout charges euros. USD and GBP in the header stay an illustrative preview.
- The catalog is Bruges, Amsterdam, Paris, New York, London and Rome. Bruges listing 4626791603 is The Secret of the Golden Dragon and 4626801882 is The Mystery of the Missing Merchant, confirmed by the owner on 7 Dec 2026. Downloads stay samples until `scripts/ingest-pdfs.ts` stores the real PDFs.
- The Worker build is ready (`npm run cf:build`) and is not deployed. Local dev stays SQLite plus `storage/`. Production origin is `https://playcityadventures.com`. The info site moves to `info.playcityadventures.com`. See DEPLOY.md. Workers Paid is $5/month when the owner turns it on.
- Default partner commission is 30% of the net after any guest discount. A hotel guest code is 15% off the VAT-inclusive Belgian shelf price (1500 basis points, stored per partner). One code per partner, for example BRUGGE-BLACKSWAN15. The code attributes the order and takes precedence over the referral cookie. There is no second discount. €19.95 less 15% rounds to €16.96 gross, which is €2.94 VAT and €14.02 net at 21%, then €4.21 commission.
- Imports never auto-publish.
