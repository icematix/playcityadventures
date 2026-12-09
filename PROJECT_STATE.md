# Project state

Updated 9 December 2026.

The catalog has six cities (Bruges, Amsterdam, Paris, New York, London, Rome) and 17 adventures, with shop copy in Dutch, English, French and German. Downloads are still one-page samples: the real PDFs are not ingested yet. Payments stay in simulate mode unless `PAYMENTS_MODE=stripe` and a key are set. Live payments are not approved.

Cloudflare: the D1 database `city-adventures` is created and seeded, the R2 buckets exist and hold the sample PDFs under `samples/`. Files under `catalog/` in `city-adventures-files` were there before and are not linked to products. The Worker `city-adventures` is connected to Workers Builds on branch `claude/magical-ptolemy-gdxer1` and deploys to `https://city-adventures.rootsfinance.workers.dev` with `wrangler.preview.jsonc`. `playcityadventures.com` still serves the info site on Pages.

Commission default is 30% of net. The example property is Maison Démo in Paris (`/p/maison-demo`, stable id `prp_example_paris`). Knokke-Heist is the publisher’s home and is not a destination page.
