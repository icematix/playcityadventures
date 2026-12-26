# City Adventures blog articles

Published articles live as Markdown with YAML frontmatter. The Worker never reads this folder at runtime: `npm run bundle:blog` (also run by `npm run build` and `npm run cf:build`) compiles every published file into a slim index for nav/sitemap/cards, and one JSON file per article under `public/blog-posts/` that the Worker loads through ASSETS.

## File path

```
content/blog/<locale>/<slug>.md
```

- `<locale>` is `en`, `nl`, `fr` or `de`
- `<slug>` is the URL slug and must match the `slug` field
- Example: `content/blog/en/bruges-with-kids.md` → `/en/blog/bruges-with-kids`

Use the **same slug** in every language so the language switcher can keep the reader on the same article. `translationKey` links the translations for `hreflang`.

Files whose name starts with `_` (see `_example.md`) and `README.md` are not published.

After adding or editing files, run `npm run bundle:blog` before a local production build. Deploys already run the bundler.

## Frontmatter

```yaml
---
slug: bruges-with-kids
translationKey: bruges-with-kids
locale: en
title: A self-guided city game in Bruges with kids
metaTitle: Bruges with kids – self-guided city game
metaDescription: Walk Bruges with children on a printable treasure hunt. Outdoor clues, no museum ticket, play on paper or on a phone.
excerpt: A short summary for the blog index and share cards.
publishedAt: 2026-12-20
updatedAt: 2026-12-20
author: City Adventures
citySlug: bruges
countrySlug: belgium
adventureSlugs:
  - bruges-kids
  - bruges-adult
coverImage: /og/bruges-en.jpg
readingTimeMinutes: 6
faqs:
  - question: Is the game suitable for young children?
    answer: The kids game is for ages 6 to 12, with an adult.
---

Write the article in Markdown below the frontmatter.
```

| Field | Required | Notes |
| --- | --- | --- |
| `slug` | yes | URL slug, same as the file name |
| `translationKey` | yes | Shared by every language version of the article |
| `locale` | yes | `en` \| `nl` \| `fr` \| `de`, must match the folder |
| `title` | yes | On-page heading |
| `metaTitle` | yes | `<title>` and Open Graph title |
| `metaDescription` | yes | Meta description |
| `excerpt` | yes | Blog index card |
| `publishedAt` | yes | `YYYY-MM-DD` or ISO datetime |
| `updatedAt` | no | Defaults to `publishedAt` |
| `author` | no | Defaults to `City Adventures` |
| `citySlug` | no | Catalog city, e.g. `bruges`, `rome`, `edinburgh` |
| `countrySlug` | no | e.g. `belgium`, `italy`, `united-kingdom` |
| `adventureSlugs` | no | Product slugs, e.g. `bruges-kids`, `bruges-adult` |
| `coverImage` | no | Site path or absolute URL |
| `readingTimeMinutes` | no | Computed from the body when omitted |
| `faqs` | no | `{ question, answer }` shown on the page and as FAQPage JSON-LD |
| `draft` | no | `true` keeps the file unpublished |

Only locales that actually have a published file for a `translationKey` are emitted as `hreflang` alternates. `x-default` points at English when that translation exists, otherwise at the first available locale.
