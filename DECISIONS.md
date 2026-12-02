# Decisions

- Brand colors and type follow the prompt: forest `#203D32`, ivory `#FAF9F5`, gold `#E7BD79`, terracotta `#BF7055`, ink `#242824`, sand `#EEE7D8`, Manrope for headlines, Inter for text. The name stays City Adventures until a trademark check. Override with `NEXT_PUBLIC_BRAND_NAME` only if we add that env later; the header still uses the words City Adventures.
- No stock or generated city photography. The prompt forbids imagery we do not own and forbids presenting generated architecture as a real place.
- Suggested prices €12.95 / €19.95 / €27.95 replace the earlier mixed euro examples. They stay editable in the database.
- Default partner commission is 30% of the tax-exclusive amount.
- Bruges was not invented. Paris and New York stay, marked example.
- SQLite and Prisma stay for this phase. Stripe Connect, Clerk, R2, Sentry and Vercel are not provisioned.
- Checkout currency is EUR. A currency control previews USD and GBP with a fixed illustrative multiple, labelled as such.
- Imports never auto-publish.
