# Architecture

Modular Next.js app. Prisma and SQLite locally, so the shop runs without a new hosted database. The prompt prefers PostgreSQL, Drizzle and Clerk. Those are deferred: Prisma already models the commerce and partner data, and a second ORM plus a second auth vendor would overlap what the prompt says to avoid. Move the datasource to Postgres before more than one server writes orders. Documented in DECISIONS.md.

Money is integer cents. Checkout charges euros. USD and GBP on the site are labelled illustrative conversions.

Attribution is a server-side `ReferralSession` plus a 30-day httpOnly cookie. Buying from a guest page does not depend on the cookie alone: the session row exists before the cookie is set. Commissions are ledger rows. A refund adds a reversal row and does not edit the original accrual.

Private files live under `storage/` and are served only with a hashed, expiring grant. There is no object store yet.
