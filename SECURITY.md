# Security

Implemented: zod on public writes, same-origin checks, httpOnly session cookies, scrypt partner passwords, hashed download tokens, storage path confinement, Stripe webhook signature check, rate limits in memory, security headers, ingest bearer token compared by hash, partner kit download limited to that partner or an admin.

Not implemented: CSP, MFA, durable rate limits, audit log table, dependency scanning in CI, backups, tenant roles beyond partner-versus-admin.

Secrets stay in `.env`. `.env.example` has placeholders only.

A guest page stores a referral session server-side. Partners never see the buyer’s email; the dashboard masks it.
