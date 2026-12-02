# Deployment

Not deployed. The app runs with `npm run dev` on port 4317 after `npm run db:setup`.

Before any host:

- Set every variable in `.env.example`.
- Keep `PAYMENTS_MODE=simulate` until the owner approves live payments.
- Point `DATABASE_URL` at Postgres and change the Prisma provider. Do not run the reseed against production; it wipes orders unless `ALLOW_RESEED=true`, and it refuses when `NODE_ENV=production`.
- Put real PDFs in private storage. The local `storage/` folder is not durable on a stateless host.
- Register the Stripe webhook `checkout.session.completed` at `/api/webhooks/stripe`.
- Leave `SITE_INDEXABLE` unset and keep `public/robots.txt` disallowing crawlers until the example catalog is gone.

There is no verified production URL.
