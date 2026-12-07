# Decisions

- Brand colors and type follow the prompt: forest `#203D32`, ivory `#FAF9F5`, gold `#E7BD79`, terracotta `#BF7055`, ink `#242824`, sand `#EEE7D8`, Manrope for headlines, Inter for text. The name stays City Adventures until a trademark check. Override with `NEXT_PUBLIC_BRAND_NAME` only if we add that env later; the header still uses the words City Adventures.
- No stock or generated city photography. The prompt forbids imagery we do not own and forbids presenting generated architecture as a real place.
- Default partner commission is 30% of the tax-exclusive amount.
- Euro shelf prices are the Etsy USD list price from PRODUCTS.json (catalog updated 2026-12-05) times 0.92, rounded to the cent. 0.92 is an assumption, not a market rate and not Etsy’s Belgian euro price. Kids USD 9.95 → €9.15, adult USD 14.95 → €13.75, bundle USD 19.95 → €18.35. Checkout still charges euros.
- The catalog is Bruges, Amsterdam, Paris, New York, London and Rome, from PRODUCTS.json and the info-site copy. Downloads stay one-page samples (`filesAreSample`) until the real PDFs are stored. Bruges Etsy IDs are stored as reported: PRODUCTS.json does not say which live ID is the kids game.
- SQLite and Prisma stay for this phase. Nothing has been deployed and no host account was opened. For a later move, the speed pick is Cloudflare Workers Paid at $5/month with D1 and R2 on the account that already serves the info site. Workers Free is $0 but its 10 ms CPU limit is too small for this Next.js server. Vercel Hobby is non-commercial and is not a fit. Details are in the owner report, not in a migration.
- Checkout currency is EUR. A currency control previews USD and GBP with a fixed illustrative multiple, labelled as such.
- Imports never auto-publish.
