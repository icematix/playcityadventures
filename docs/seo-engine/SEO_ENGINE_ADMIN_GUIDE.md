# SEO & reisgidsen: handleiding voor het beheer

Reisgidsen die vindbaar zijn in Google en lezers naar de stadsspellen brengen. Je vindt ze in het beheer onder **SEO & reisgidsen**. Zonder jouw goedkeuring komt er niets online.

## In het kort

1. Laat Grok een pakket maken (zie `GROK_CONTENT_INSTRUCTIONS.md`).
2. Ga naar **Import en export**, kies de ZIP en klik op **Importeren als concept**.
3. Open de gids onder **Pagina's**. Lees hem na in het voorbeeld (mobiel en desktop).
4. Los de punten onder **Kwaliteit** op.
5. Klik op **Naar controle**, dan **Goedkeuren**, dan **Publiceren**.

## De vijf tabbladen

**Dashboard.** Aantal gidsen, ontbrekende vertalingen, bezoek, verkoop en conversie. Wat niet gemeten is, heet "niet beschikbaar" of krijgt een streepje.

**Stadsmatrix.** Per stad en taal welke gidsen er zijn: Nog te maken, Concept, In controle, Goedgekeurd, Gepubliceerd of Update vereist. Klik op een vakje om verder te werken.

**Pagina's.** Alle gidsen, met filters. Met **Nieuwe gids** begin je een leeg concept.

**Kwaliteit.** Alle problemen per gids. Een *fout* houdt publiceren tegen, een *waarschuwing* niet. **Alle gidsen controleren** kijkt alles opnieuw na, bijvoorbeeld na een prijswijziging.

**Import en export.** Pakketten inlezen, een import ongedaan maken en een stad als ZIP bewaren.

## Een gids bewerken

- **Opslaan als concept** verandert nooit wat bezoekers zien. Bij een gepubliceerde gids klik je daarna op **Wijzigingen publiceren**.
- Bezoekers zien een wijziging binnen een uur.
- Prijzen van spellen typ je niet zelf. Gebruik `{{price:bruges-kids}}`; de echte winkelprijs komt er vanzelf.
- Verander je het adres van een gids die online staat, dan stuurt het oude adres door na het publiceren.
- Onder **Versies** staat elke vorige tekst. **Terugzetten** maakt er opnieuw de concepttekst van.
- **Externe links testen** controleert of de bronnen nog antwoorden.
- **Opnieuw nakijken vóór** bepaalt wanneer een gids op "Update vereist" springt.

## Foto's

Alleen eigen foto's of foto's met gebruiksrecht. Maker en licentie zijn verplicht en staan onderaan elke gids. Liggend formaat, minstens 1600 pixels breed. Kleinere formaten en het beeld voor sociale media maakt het beheer zelf.

## Twee pagina's over hetzelfde

Bestaat er al een blogartikel over hetzelfde onderwerp, dan meldt de kwaliteitscontrole een fout. Kies onder **Bestaande pagina over hetzelfde**:

- **Andere zoekvraag**: beide pagina's blijven bestaan.
- **Deze gids neemt het over**: het oude adres stuurt door, zolang de gids online is en alleen in die taal. Haal je de gids offline, dan is het artikel weer bereikbaar.

De gezinsgids van Brugge neemt `/blog/bruges-with-kids` over zodra hij online staat, per taal. In het Frans en Duits blijft het artikel bestaan.

## Importeren

Je ziet eerst wat er verandert; er is dan nog niets opgeslagen. Bestaat een gids al, dan wordt hij alleen vervangen als je **Overschrijven** aanvinkt. Ook dan verandert de openbare tekst niet.

**Import ongedaan maken** verwijdert de nieuwe concepten en zet overschreven concepten terug. Gidsen die je daarna hebt aangepast of gepubliceerd, blijven staan.

Een pakket vooraf controleren op je computer kan met:

```
npm run seo:validate -- pakket.zip
```

## Wat er gemeten wordt

- **Weergaven en organische bezoeken** komen uit de eigen bezoekerstelling van de winkel.
- **Klikken, mandje, afrekenen en verkopen** tellen alleen bezoekers die cookies aanvaardden. De echte aantallen liggen dus hoger.
- Een verkoop is **rechtstreeks** als de lezer vanuit de gids naar een spel klikte, en **geholpen** als hij de gids alleen las. Een bestelling telt één keer mee in de omzet.
- Testbestellingen tellen niet mee.
- Partnercodes blijven bewaard van gids tot bestelling.
- Google Search Console is niet gekoppeld. Zoekwoorden en posities bekijk je daar zelf.

## Live zetten

Pas uit te voeren na uitdrukkelijke goedkeuring van de eigenaar. Een push naar de productiebranch zet de site meteen live, dus volg deze volgorde.

1. Maak een back-up van de database: `npx wrangler d1 export city-adventures --remote --output backup.sql`
2. Voeg de tabellen toe. Dit verandert geen bestaande tabel en mag twee keer: `npx wrangler d1 execute city-adventures --remote --file=prisma/seo-engine.sql`
3. Voeg `claude/seo-engine` samen met de productiebranch. De module staat dan nog uit; de site blijft gelijk.
4. Zet de schakelaar aan: `npx wrangler secret put SEO_ENGINE_ENABLED -c wrangler.jsonc`, met de waarde `true`. Gebruik een secret: een gewone variabele uit het dashboard kan bij de volgende deploy verdwijnen.
5. Importeer `EXAMPLE_CITY_PACKAGE.zip` in het beheer. De zes gidsen zijn dan concept.
6. Keur goed en publiceer per gids en per taal.
7. Dien `https://playcityadventures.com/sitemap.xml` opnieuw in bij Search Console.

## Terugdraaien

| Wat | Hoe | Gevolg |
| --- | --- | --- |
| Eén gids | **Offline halen** | De gids verdwijnt binnen een uur, het concept blijft |
| Eén import | **Import ongedaan maken** | Zie boven |
| De hele module | Zet `SEO_ENGINE_ENABLED` op `false` | Gidsen, beheer, sitemapregels en meting zijn weg. De inhoud blijft bewaard. Werkt meteen |
| De code | Draai de samenvoeging terug (`git revert -m 1 <merge>`) | De site is weer zoals voordien |
| Alles, ook de inhoud | Eerst exporteren, dan `prisma/seo-engine-rollback.sql` uitvoeren | Alleen de acht `Seo`-tabellen verdwijnen |

`npm run test:seo-db` speelt import, publiceren en terugdraaien na op een wegwerpkopie van de lokale database en vergelijkt daarna elke andere tabel.

## De preview

De preview is een aparte Worker (`city-adventures-seo-preview`) met een eigen database en opslag, demogegevens en gesimuleerde betalingen. Zoekmachines zijn er geblokkeerd. Hij hoort nooit bij de live winkel. Instellingen: `wrangler.seo-preview.jsonc`.

Bouw hem met deze waarden, anders komt het echte Analytics-nummer mee:

```
NEXT_PUBLIC_SITE_URL=https://city-adventures-seo-preview.rootsfinance.workers.dev \
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-0000000000 SITE_INDEXABLE=false \
npm run cf:build -- -c wrangler.seo-preview.jsonc
npx wrangler deploy -c wrangler.seo-preview.jsonc
```
