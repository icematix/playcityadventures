# Decisions

- Brand colors and type follow the prompt: forest `#203D32`, ivory `#FAF9F5`, gold `#E7BD79`, terracotta `#BF7055`, ink `#242824`, sand `#EEE7D8`, Manrope for headlines, Inter for text. The name stays City Adventures until a trademark check. Override with `NEXT_PUBLIC_BRAND_NAME` only if we add that env later; the header still uses the words City Adventures.
- No stock or generated city photography. The prompt forbids imagery we do not own and forbids presenting generated architecture as a real place.
- Belgian shelf prices include 21% VAT and are the same in every city: children €9.95, adult €14.95, bundle €19.95. Checkout charges euros. USD and GBP in the header stay an illustrative preview.
- The catalog is Bruges, Amsterdam, Paris, New York, London and Rome. Bruges listing 4626791603 is The Secret of the Golden Dragon and 4626801882 is The Mystery of the Missing Merchant, confirmed by the owner on 7 Dec 2026. On 9 Dec 2026 the owner chose to sell Bruges in every language the files exist in: kids and adult in nl, en, fr, de, and a Bruges bundle in nl, fr, de. Downloads are the real packs from R2.
- The Worker build is ready (`npm run cf:build`) and is not deployed. Local dev stays SQLite plus `storage/`. Production origin is `https://playcityadventures.com`. The info site moves to `info.playcityadventures.com`. See DEPLOY.md. Workers Paid is $5/month when the owner turns it on.
- Partner commission (10 December): 20% on sales 1 to 9, 25% from the 10th, 30% from the 25th sale per calendar month, on the tax-exclusive amount. Each sale keeps the rate of its own rank. Applications need approval.
- Imports never auto-publish.
