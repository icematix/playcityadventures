# Integration

`POST /api/ingest` with `Authorization: Bearer $INGEST_API_KEY`.

The body is a JSON manifest:

- `stableKey`, `version`
- `destinationSlug` (must already exist)
- `kind`: `kids`, `adult` or `bundle`
- `sku`, `priceGrossBeCents`
- `titles` and `summaries`, each with `nl`, `en`, `fr`, `de`

The same `stableKey` and `version` returns `unchanged`. A new version updates the draft and forces `published: false`. No files are accepted yet, so a draft cannot be bought. The owner publishes by setting `published` after files exist. Do not send this key from a browser.
