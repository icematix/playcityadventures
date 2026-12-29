import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, List, MapPin } from "lucide-react";
import Link from "next/link";
import { countrySlug } from "@/lib/places";
import { showBrugesTeaser } from "@/lib/teaser";
import { distanceKm, lastVerified, readingMinutes } from "../document";
import type { GuideGame } from "../games";
import { fill, type GuideLabels } from "../labels";
import { GUIDE_LOCALE_NAME, GUIDE_LOCALE_TAG, guideIndexPath, guidePath, shopLocale, type GuideLocale } from "../locales";
import type { Block, GuideDocument } from "../schema";
import { cartGame, GameBlockView, type GameContext } from "./game-blocks";
import { StickyGame } from "./buy";
import { GuideMap, type MapPoint } from "./guide-map";
import { Inline, linkHref, Paragraphs, type TextContext } from "./inline";
import { Photo, PhotoCredit } from "./photo";

export type GuideViewProps = {
  locale: GuideLocale;
  l: GuideLabels;
  doc: GuideDocument;
  games: GuideGame[];
  text: TextContext;
  city: { slug: string; name: string; countryCode: string };
  updatedAt: Date;
  siblings: { locale: GuideLocale; slug: string }[];
  /** Other published guides of this city that the text does not mention itself. */
  more: { title: string; href: string }[];
};

const H2 = "font-serif text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-sea-night sm:text-4xl";

export function GuideView({ locale, l, doc, games, text, city, updatedAt, siblings, more }: GuideViewProps) {
  const dates = new Intl.DateTimeFormat(GUIDE_LOCALE_TAG[locale], { dateStyle: "long", timeZone: "Europe/Brussels" });
  const hero = doc.images[doc.heroImageId ?? ""];
  const shop = shopLocale(locale);
  const cityHref = `/${shop}/destinations/${countrySlug(city.countryCode)}/${city.slug}`;
  const points: MapPoint[] = doc.places.map((place, i) => ({ id: place.id, name: place.name, lat: place.lat, lng: place.lng, note: place.note, number: i + 1 }));
  const numbers = new Map(points.map((point) => [point.id, point.number]));
  const gameCtx: GameContext = { locale, l, games, text, teaser: showBrugesTeaser(locale, city.slug) };
  const checked = lastVerified(doc);
  const main = games[0];
  const related = [
    ...doc.related.flatMap((row) => {
      const href = linkHref(row.to, text);
      return href ? [{ title: row.label, href }] : [];
    }),
    ...more,
  ].filter((row, i, all) => all.findIndex((other) => other.href === row.href) === i);
  const toc = [
    ...doc.sections.map((section) => ({ id: section.id, label: section.tocLabel ?? section.heading })),
    ...(doc.practical.length > 0 ? [{ id: "practical", label: l.practical }] : []),
    ...(doc.faqs.length > 0 ? [{ id: "faq", label: l.faq }] : []),
  ];
  const tocList = (
    <ol className="space-y-0.5 text-[0.9375rem] leading-6">
      {toc.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className="block py-1.5 text-ink/75 underline-offset-4 hover:text-sea hover:underline">
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  const blockView = (block: Block, key: number) => {
    switch (block.type) {
      case "text":
        return <Paragraphs key={key} text={block.text} ctx={text} />;
      case "tip":
        return (
          <aside key={key} className="border-l-4 border-brass py-1 pl-5 sm:pl-6">
            <p className="font-serif text-lg font-semibold text-sea-night">{block.title}</p>
            <p className="mt-1.5 leading-7 text-ink/80">
              <Inline text={block.text} ctx={text} />
            </p>
          </aside>
        );
      case "list": {
        const items = block.items.map((item, i) => (
          <li key={i} className="pl-1.5 marker:font-semibold marker:text-brass-deep">
            <Inline text={item} ctx={text} />
          </li>
        ));
        const cls = "space-y-2.5 pl-5 text-[1.0625rem] leading-7 text-ink/85 sm:text-lg sm:leading-8";
        return block.ordered ? <ol key={key} className={`list-decimal ${cls}`}>{items}</ol> : <ul key={key} className={`list-disc ${cls}`}>{items}</ul>;
      }
      case "image": {
        const image = doc.images[block.imageId];
        return image ? (
          <figure key={key} className="-mx-5 sm:mx-0">
            <Photo image={image} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto max-h-[34rem] w-full object-cover sm:rounded-2xl" />
            {block.caption ? <figcaption className="px-5 pt-2.5 text-sm text-ink/65 sm:px-0">{block.caption}</figcaption> : null}
          </figure>
        ) : null;
      }
      case "place": {
        const image = block.imageId ? doc.images[block.imageId] : undefined;
        const number = numbers.get(block.placeId);
        return (
          <article key={key} id={`place-${block.placeId}`} className="scroll-mt-24 pt-4">
            {image ? <Photo image={image} sizes="(min-width: 1024px) 760px, 100vw" className="-mx-5 mb-5 aspect-[3/2] w-[calc(100%+2.5rem)] max-w-none object-cover sm:mx-0 sm:w-full sm:rounded-2xl" /> : null}
            <h3 className="flex items-start gap-3 font-serif text-2xl font-semibold leading-snug tracking-tight text-sea-night">
              {number ? <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sea text-sm font-bold text-paper">{number}</span> : null}
              {block.heading}
            </h3>
            <Paragraphs text={block.text} ctx={text} className="mt-3" />
            {block.tip ? (
              <p className="mt-4 border-l-4 border-brass pl-5 leading-7 text-ink/85">
                <strong className="font-semibold text-sea-night">{l.localTip}: </strong>
                <Inline text={block.tip} ctx={text} />
              </p>
            ) : null}
            {block.facts && block.facts.length > 0 ? (
              <dl className="mt-5 grid gap-x-8 gap-y-2 border-t border-line pt-4 text-[0.9375rem] leading-6 sm:grid-cols-2">
                {block.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="inline font-semibold text-ink">{fact.label}: </dt>
                    <dd className="inline text-ink/75">
                      <Inline text={fact.value} ctx={text} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {number ? (
              <a href="#map" data-map-place={block.placeId} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sea underline-offset-4 hover:underline">
                <MapPin className="h-4 w-4" aria-hidden />
                {l.mapPlace}
              </a>
            ) : null}
          </article>
        );
      }
      case "map":
        return points.length > 0 ? (
          <div key={key} id="map" className="scroll-mt-24">
            <GuideMap points={points} routeIds={doc.route?.placeIds ?? []} labels={{ open: l.mapOpen, note: l.mapNote, title: `${l.map}: ${city.name}` }} />
          </div>
        ) : null;
      case "route":
        return doc.route ? <RouteList key={key} doc={doc} l={l} locale={locale} text={text} /> : null;
      case "game":
        return <GameBlockView key={key} block={block} ctx={gameCtx} />;
    }
  };

  return (
    <article>
      <header data-guide-hero className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden bg-sea-night text-paper sm:min-h-[38rem] lg:min-h-[42rem]">
        {hero ? <Photo image={hero} hero sizes="100vw" className="absolute inset-0 -z-20 h-full w-full object-cover" /> : null}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-sea-night via-sea-night/60 to-sea-night/10" aria-hidden />
        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-28 sm:px-8 sm:pb-14">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-paper/85" aria-label="Breadcrumb">
            <Link href={cityHref} prefetch={false} className="py-1 hover:underline">
              {city.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href={guideIndexPath(locale)} prefetch={false} className="py-1 hover:underline">
              {l.guides}
            </Link>
          </nav>
          <h1 className="mt-3 max-w-4xl text-balance font-serif text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-6xl">{doc.h1}</h1>
          {doc.kicker ? <p className="mt-4 max-w-2xl text-lg text-paper/85 sm:text-xl">{doc.kicker}</p> : null}
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-paper/75">
            <span>City Adventures</span>
            <span>
              {l.updated} <time dateTime={updatedAt.toISOString().slice(0, 10)}>{dates.format(updatedAt)}</time>
            </span>
            <span>
              {readingMinutes(doc)} {l.minutes}
            </span>
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-x-14 px-5 sm:px-8 lg:grid-cols-[13.5rem_minmax(0,1fr)]">
        <aside className="hidden pt-14 lg:block">
          <nav className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6" aria-label={l.contents}>
            <p className="mb-2 font-serif text-sm font-semibold text-sea-night">{l.contents}</p>
            {tocList}
          </nav>
        </aside>

        <div className="min-w-0 max-w-[47.5rem] pb-16 pt-9 sm:pt-14">
          <div className="space-y-4 text-xl leading-9 text-ink sm:text-[1.375rem] sm:leading-10">
            {doc.intro.split(/\n{2,}/).map((part, i) => (
              <p key={i}>
                <Inline text={part} ctx={text} />
              </p>
            ))}
          </div>

          <section className="mt-9 border-y border-line py-6" aria-label={l.atAGlance}>
            <h2 className="font-serif text-lg font-semibold text-sea-night">{l.atAGlance}</h2>
            <dl className="mt-3 divide-y divide-line/70">
              {doc.summary.map((row) => (
                <div key={row.label} className="grid gap-x-6 py-2.5 leading-7 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-semibold text-ink">{row.label}</dt>
                  <dd className="text-ink/80">
                    <Inline text={row.value} ctx={text} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <details className="group mt-6 rounded-2xl bg-sand px-5 lg:hidden">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 font-semibold text-sea-night [&::-webkit-details-marker]:hidden">
              <List className="h-5 w-5" aria-hidden />
              {l.contents}
              <ChevronDown className="ml-auto h-5 w-5 transition group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pb-4">{tocList}</div>
          </details>

          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 pt-12 sm:pt-16">
              <h2 className={H2}>{section.heading}</h2>
              <div className="mt-5 space-y-7">{section.blocks.map(blockView)}</div>
            </section>
          ))}

          {doc.practical.length > 0 ? (
            <section id="practical" className="scroll-mt-24 pt-12 sm:pt-16">
              <h2 className={H2}>{l.practical}</h2>
              <dl className="mt-5 divide-y divide-line border-y border-line">
                {doc.practical.map((row) => (
                  <div key={row.label} className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-serif text-lg font-semibold text-sea-night">{row.label}</dt>
                    <dd className="leading-7 text-ink/80">
                      <Inline text={row.text} ctx={text} />
                    </dd>
                  </div>
                ))}
              </dl>
              {checked ? (
                <p className="mt-4 text-sm text-ink/70">
                  {l.checked} {dates.format(new Date(`${checked}T12:00:00Z`))}.
                </p>
              ) : null}
            </section>
          ) : null}

          {doc.faqs.length > 0 ? (
            <section id="faq" className="scroll-mt-24 pt-12 sm:pt-16">
              <h2 className={H2}>{l.faq}</h2>
              <div className="mt-5 divide-y divide-line border-y border-line">
                {doc.faqs.map((row) => (
                  <details key={row.q} className="group">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-serif text-lg font-semibold leading-snug text-sea-night">{row.q}</h3>
                      <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-brass-deep transition group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="pb-6 leading-7 text-ink/80">
                      <Inline text={row.a} ctx={text} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <section className="pt-12 sm:pt-16" aria-label={l.related}>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-sea-night">{l.related}</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {[...related, { title: fill(l.cityPage, { city: city.name }), href: cityHref }]
                .filter((row, i, all) => all.findIndex((other) => other.href === row.href) === i)
                .map((row) => (
                  <li key={row.href}>
                    <Link href={row.href} prefetch={false} className="group flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-sea-night hover:text-sea">
                      {row.title}
                      <ArrowRight className="h-4 w-4 shrink-0 text-brass-deep transition group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </li>
                ))}
            </ul>
            {siblings.length > 1 ? (
              <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/70">
                {l.otherLanguages}:
                {siblings
                  .filter((row) => row.locale !== locale)
                  .map((row) => (
                    <a key={row.locale} href={guidePath(row.locale, row.slug)} hrefLang={row.locale} lang={row.locale} className="font-semibold text-sea underline underline-offset-4">
                      {GUIDE_LOCALE_NAME[row.locale]}
                    </a>
                  ))}
              </p>
            ) : null}
          </section>

          <footer className="mt-12 space-y-6 text-sm leading-6 text-ink/70">
            {doc.sources.length > 0 ? (
              <details>
                <summary className="cursor-pointer py-2 font-semibold text-ink">{l.sources}</summary>
                <ul className="mt-1 space-y-1.5">
                  {doc.sources.map((source) => (
                    <li key={source.id}>
                      <a href={source.url} target="_blank" rel="noopener" className="underline underline-offset-2">
                        {source.title}
                      </a>
                      , {source.publisher} ({dates.format(new Date(`${source.lastVerified}T12:00:00Z`))})
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
            {Object.keys(doc.images).length > 0 ? (
              <details>
                <summary className="cursor-pointer py-2 font-semibold text-ink">{l.photos}</summary>
                <ul className="mt-1 space-y-1.5">
                  {Object.entries(doc.images).map(([id, image]) => (
                    <li key={id}>
                      {image.alt}: <PhotoCredit image={image} />
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </footer>
        </div>
      </div>
      {main ? <StickyGame game={cartGame(main)} gameHref={`/${shop}/adventures/${main.slug}`} cartHref={`/${shop}/cart`} labels={{ view: l.viewGame, cart: l.inCart }} /> : null}
    </article>
  );
}

function RouteList({ doc, l, locale, text }: { doc: GuideDocument; l: GuideLabels; locale: GuideLocale; text: TextContext }) {
  const stops = (doc.route?.placeIds ?? []).map((id) => doc.places.find((place) => place.id === id)).filter((place) => place !== undefined);
  const legs = stops.slice(1).map((place, i) => distanceKm(stops[i], place));
  const number = new Intl.NumberFormat(GUIDE_LOCALE_TAG[locale], { maximumFractionDigits: 1 });
  const total = legs.reduce((sum, km) => sum + km, 0);
  // Google Maps takes nine stops between start and finish.
  const middle = stops.slice(1, -1);
  const step = Math.max(1, Math.ceil(middle.length / 9));
  const query = new URLSearchParams({
    api: "1",
    travelmode: "walking",
    origin: `${stops[0]?.lat},${stops[0]?.lng}`,
    destination: `${stops.at(-1)?.lat},${stops.at(-1)?.lng}`,
    waypoints: middle.filter((_, i) => i % step === 0).map((place) => `${place.lat},${place.lng}`).join("|"),
  });
  return (
    <div>
      {doc.route?.text ? (
        <p className="text-[1.0625rem] leading-8 text-ink/85 sm:text-lg">
          <Inline text={doc.route.text} ctx={text} />
        </p>
      ) : null}
      <ol className="relative mt-5 space-y-4 before:absolute before:bottom-4 before:left-[0.9375rem] before:top-4 before:border-l-2 before:border-dotted before:border-stamp/60">
        {stops.map((place, i) => (
          <li key={`${place.id}-${i}`} className="relative flex gap-4">
            <span className="z-[1] grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sea text-sm font-bold text-paper">{i + 1}</span>
            <p className="pt-0.5 leading-7">
              <a href="#map" data-map-place={place.id} className="font-semibold text-sea-night underline-offset-4 hover:underline">
                {place.name}
              </a>
              {place.note ? <span className="text-ink/75"> · {place.note}</span> : null}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-sm leading-6 text-ink/70">{fill(l.routeTotal, { km: number.format(total) }).replace(/^./, (first) => first.toUpperCase())}.</p>
      <a
        href={`https://www.google.com/maps/dir/?${query}`}
        target="_blank"
        rel="noopener"
        className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-full border border-sea/40 px-6 text-sm font-semibold text-sea transition hover:bg-sand"
      >
        {l.directions}
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}
