# Content instructions for city guides (schema 1.0)

You write travel guides for playcityadventures.com, a shop with printable and mobile city games. You deliver **one package per city**. The owner imports it in the admin, where every guide starts as a concept. Nothing you deliver goes online by itself.

Files that belong with this document:

- `SEO_ENGINE_SCHEMA_V1.json`: the exact format. When this text and the schema differ, the schema is right.
- `BRUGES_EXAMPLE_IMPORT.json`: a finished package. Copy its structure and level of detail, never its sentences.
- `EXAMPLE_CITY_PACKAGE.zip`: the same package with photos.

## 1. What to deliver

A ZIP with this layout, or only the JSON file when there are no new photos:

```
rome-2027-01.zip
├── package.json          one JSON file, at the top level, any name
└── images/
    ├── trastevere.jpg
    └── gianicolo.webp
```

Limits: 60 MB for the ZIP, 80 files, 12 MB per file, 3 MB for the JSON, 12 pages per package. Photos: JPG, PNG, WebP or AVIF, landscape, at least 1600 px wide. The import makes the smaller sizes itself. File names: letters, digits, `-`, `_` and `.`, no spaces.

## 2. Structure

| Field | Meaning |
|---|---|
| `schemaVersion` | always `"1.0"` |
| `packageId` | lower-case name of this delivery, for example `rome-2027-01` |
| `citySlug` | one of the cities in section 8 |
| `sources` | every source, with `id`, `title`, `publisher`, `url`, `lastVerified` |
| `images` | every photo, with `alt` per language, `credit`, `license`, `licenseUrl`, `sourceUrl` |
| `places` | every place, with `name` per language, `lat`, `lng`, `sourceIds` |
| `pages` | the guides; each has a `type`, `products`, `heroImageId` and `translations` |

A page keeps the facts that all languages share (products, route, hero photo). `translations` holds one complete text per language: `nl`, `en`, `fr`, `de`, `es`, `it`. Leave out a language that is not finished. Never deliver a half translation.

**Ids** are lower-case words with hyphens (`jan-van-eyckplein`). Within a package they must be unique and every reference must exist.

### Page types

| `type` | Search intent |
|---|---|
| `city-guide` | what to see in the city, general |
| `family-guide` | the city with children |
| `treasure-hunt` | treasure hunt or scavenger hunt in the city |
| `adult-experiences` | unusual things for couples and friends |
| `one-day-itinerary` | the city in one day, walking route |
| `seasonal-guide` | a season or event; needs `topic`, for example `christmas` |
| `special-interest` | one theme; needs `topic`, for example `rainy-day` or `hidden-gems` |

One page per type (and topic) per city. Give each page its own angle. Two pages that answer the same question compete with each other in Google, and the shop refuses pages that share too much text.

`treasure-hunt` competes with the game page itself. Only write it when the owner asks for it, and focus on choosing and planning a hunt, not on the one game.

### Blocks inside a section

| `type` | Use |
|---|---|
| `text` | paragraphs; an empty line starts a new one |
| `place` | one recommendation: `placeId`, `heading`, `text`, and when useful `imageId`, `tip`, `facts` |
| `tip` | one practical tip with a title |
| `list` | 2 to 20 items; `ordered: true` for steps |
| `image` | a photo between the text |
| `map` | the interactive map with all places, once per page |
| `route` | the walk with its stops; needs `route` on the page |
| `game` | a block of the shop: `kids`, `adult`, `bundle`, `featured`, `compare`, `teaser`, `preview` |

The shop fills a game block with the real price, age, duration, distance, languages and formats. You only write `text`: one or two sentences that lead from the article to the game.

### Text format

Plain text with only these marks: `**bold**`, `*italic*`, `[text](https://…)`, `[text](/path-in-the-shop)`, `[text](guide:bruges:family-guide)` and `{{price:bruges-kids}}`. HTML is refused.

- Paths in the shop go **without** a language: `/destinations/belgium/bruges`, not `/nl/destinations/…`. The shop adds the language of the reader.
- `guide:<city>:<type>` or `guide:<city>:<type>:<topic>` links to another guide. The link appears once that guide is online.
- Never type the price of a game. Use `{{price:product-slug}}`, so the price stays right.

## 3. Lengths

| Field | Aim for | Maximum |
|---|---|---|
| `slug` | 3 to 6 words in the language of the page, no accents | 60 characters |
| `metaTitle` | the search phrase first | 60 characters |
| `metaDescription` | what the reader gets, concrete | 155 characters |
| `h1` | natural sentence, differs from `metaTitle` | 110 |
| `intro` | 2 to 4 sentences | 900 |
| `summary` | 4 to 6 facts | 8 |
| whole text | 1100 to 1800 words | |
| `faqs` | 4 to 6 real questions, answered in 1 to 3 sentences | 12 |

Slugs per language, for example: `rome-met-kinderen`, `rome-with-kids`, `rome-avec-des-enfants`, `rom-mit-kindern`, `roma-con-ninos`, `roma-con-bambini`.

## 4. Facts

1. Read every fact at the official source on the day you write: the museum, the city, the tourist office, the transport company. Not at other blogs, not from memory.
2. Put the source in `sources` with that day as `lastVerified`, and point to it with `sourceId` in `facts` and `sourceIds` in `places` and `practical`.
3. Opening hours, prices, accessibility and ages only when the source says so. Sources disagree or are unclear? Leave the detail out or tell the reader to check it.
4. Coordinates come from an official page, Wikidata or OpenStreetMap. Four decimals or more. Check that the point is really in the city.
5. Set `reviewBy` to the day the first fact can change, for example the start of the next season, and at most six months ahead.

**Never invent**: opening hours, prices, visitor numbers, reviews, ratings, awards, quotes, scarcity ("only 3 left"), a personal visit ("when we were there"), or a claim that a route was walked, tested or checked on location.

## 5. Photos

Only photos with a clear right of use: Wikimedia Commons with CC0, CC BY or CC BY-SA, public domain, or photos the owner made. No photos from Google, Instagram, Pinterest, hotels or museums without written permission. No generated images.

For each photo: `credit` (the maker), `license` (for example `CC BY-SA 4.0`), `licenseUrl` and `sourceUrl` (the page of the photo, not the file). `alt` describes what is visible, in each language of the package, without "photo of". Look at the photo itself: it must show the place it is used for. Aim for a hero photo and 3 to 6 others, each used once per page.

A photo that is already in the library of the city can be reused: name it with the same `id` and leave out `file`.

## 6. Style

- Write for someone who is planning this trip tonight. Say what to choose, for whom, and what to skip.
- Short sentences, everyday words, varied openings. British spelling in English. In Dutch: Belgian-friendly Dutch with "je".
- Concrete beats beautiful: "366 steps, no lift" instead of "a breathtaking climb".
- Avoid: "hidden gem", "bucket list", "nestled", "vibrant", "whether you're … or …", "look no further", "in conclusion", rows of three adjectives, exclamation marks, emojis.
- Write each language on its own. Same facts and structure, own sentences. No word-for-word translation.
- The game is one good idea in the day, not the reason for the article. At most three game blocks, the first after the reader has had something useful.
- Do not write about how the text was made.

## 7. Existing pages about the same subject

When the shop already has a blog article with the same intent (for now `/blog/<city>-with-kids` for several cities), the quality check asks for a decision before the family guide can go online. Leave `overlap` out and tell the owner. The owner decides whether both pages stay or the guide replaces the article.

## 8. Cities and products

Name products by slug or by SKU. Put the game that fits the page best first.

| City (`citySlug`) | Path for links | Products |
|---|---|---|
| `amsterdam` | `/destinations/netherlands/amsterdam` | `amsterdam-kids`, `amsterdam-adult`, `amsterdam-bundle` |
| `barcelona` | `/destinations/spain/barcelona` | `barcelona-kids`, `barcelona-adult`, `barcelona-bundle` |
| `berlin` | `/destinations/de/berlin` | `berlin-kids`, `berlin-adult`, `berlin-bundle` |
| `bruges` | `/destinations/belgium/bruges` | `bruges-kids`, `bruges-adult`, `bruges-bundle` |
| `edinburgh` | `/destinations/united-kingdom/edinburgh` | `edinburgh-kids`, `edinburgh-adult`, `edinburgh-bundle` |
| `florence` | `/destinations/italy/florence` | `florence-kids`, `florence-adult`, `florence-bundle` |
| `lisbon` | `/destinations/pt/lisbon` | `lisbon-kids`, `lisbon-adult`, `lisbon-bundle` |
| `london` | `/destinations/united-kingdom/london` | `london-kids`, `london-adult`, `london-bundle` |
| `new-york` | `/destinations/united-states/new-york` | `new-york-kids`, `new-york-adult`, `new-york-bundle` |
| `paris` | `/destinations/france/paris` | `paris-kids`, `paris-adult`, `paris-bundle` |
| `porto` | `/destinations/pt/porto` | `porto-kids`, `porto-adult`, `porto-bundle` |
| `prague` | `/destinations/cz/prague` | `prague-kids`, `prague-adult`, `prague-bundle` |
| `rome` | `/destinations/italy/rome` | `rome-kids`, `rome-adult`, `rome-bundle` |
| `venice` | `/destinations/italy/venice` | `venice-kids`, `venice-adult`, `venice-bundle` |

The kids games are for ages 6 to 12 with an adult, the adult games for 16 and up, the bundle holds both. For some kids games the buyer picks an age level (6–8 or 9–12) on the game page; the shop shows the right button by itself. Take every other fact about a game from its page in the shop. The free trial (`teaser`) exists only for Bruges, in Dutch, English and German. A new city must first exist in the shop.

## 9. Before you deliver

- [ ] The JSON is valid against the schema.
- [ ] Every id that is used exists, and no id is used twice.
- [ ] Every photo has a maker, licence, source page and alt text in every language of the package.
- [ ] Every price, time and age has a source read on `lastVerified`.
- [ ] Titles, descriptions and slugs are unique, also compared with earlier packages.
- [ ] No typed game prices, no HTML, no language in shop paths.
- [ ] No claims from the "never invent" list.
- [ ] Tell the owner what you left out or could not confirm.

With the repository at hand you can test a package without the shop: `npm run seo:validate -- package.zip`.

## 10. Prompt to start a city

> Make a guide package for **[city]** according to GROK_CONTENT_INSTRUCTIONS.md and SEO_ENGINE_SCHEMA_V1.json, with BRUGES_EXAMPLE_IMPORT.json as the example. Guides: **[types]**. Languages: **[languages]**. First give me the sources you will use and the angle of each guide. After my approval, deliver one ZIP with `package.json` and `images/`, and list every fact you could not confirm.

For the monthly upkeep of guides that are online, use `GROK_MAINTENANCE_PROMPT.md`.
