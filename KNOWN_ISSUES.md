# Known issues

- The master prompt’s preferred stack (Drizzle, Postgres, Clerk, R2, Stripe Connect) is not in place. See DECISIONS.md.
- Bruges is not in the catalog because no approved files were found.
- Downloads are one-page samples.
- Currency conversion is illustrative. Charging is euros only.
- The marketing kit is generated per property and language. It has no uploaded property logo yet.
- Confirming a settlement records a manual payout. It does not send money. Automatic payouts stay off.
- Refunds reverse commission in the ledger. They do not call Stripe and they do not claw back a file already saved by the buyer.
- In-memory rate limits reset when the process restarts.
- The site is not deployed and is marked noindex.
- Reseed deletes local orders.
