import { ArrowRight, Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { DocGallery } from "@/components/doc-gallery";
import { Price } from "@/components/price";
import { kindsOf, previewPages, previewSrcSet, productCovers } from "@/content/previews";
import { TEASER_PATH, type TeaserLang } from "@/lib/teaser";
import type { GuideGame } from "../games";
import type { GuideLabels } from "../labels";
import { shopLocale, type GuideLocale } from "../locales";
import type { Block } from "../schema";
import { AddGame } from "./buy";
import { Inline, type TextContext } from "./inline";

type GameBlock = Extract<Block, { type: "game" }>;
export type GameContext = { locale: GuideLocale; l: GuideLabels; games: GuideGame[]; text: TextContext; teaser: boolean };

const gameHref = (game: GuideGame, locale: GuideLocale) => `/${shopLocale(locale)}/adventures/${game.slug}`;
export const cartGame = (game: GuideGame) => ({ slug: game.slug, name: game.name, priceCents: game.priceCents, fileLocale: game.fileLocale });

function Covers({ game, locale, className = "" }: { game: GuideGame; locale: GuideLocale; className?: string }) {
  const covers = productCovers(game.citySlug, game.kind, shopLocale(locale));
  return (
    <div className={`flex justify-center ${className}`}>
      {covers.map((cover, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={cover.src}
          src={cover.src}
          srcSet={previewSrcSet(cover.src)}
          sizes="(min-width: 640px) 220px, 45vw"
          width={720}
          height={1018}
          loading="lazy"
          decoding="async"
          alt={i === 0 ? game.name : ""}
          className={`h-auto rounded-md shadow-[0_24px_48px_-18px_rgba(0,0,0,0.65)] ring-1 ring-white/10 ${covers.length > 1 ? (i === 0 ? "w-[52%] -rotate-3" : "-ml-[12%] mt-6 w-[52%] rotate-3") : "w-[68%] max-w-[230px] sm:w-full"}`}
        />
      ))}
    </div>
  );
}

function FeaturedGame({ game, ctx, block }: { game: GuideGame; ctx: GameContext; block: GameBlock }) {
  const { l, locale } = ctx;
  return (
    <aside data-guide-game className="grain relative my-10 overflow-hidden rounded-[1.75rem] bg-sea-night text-paper sm:my-14" aria-label={game.name}>
      <div className="relative grid gap-8 p-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10 sm:p-10">
        <Covers game={game} locale={locale} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">{l.gameKicker}</p>
          <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{game.name}</h3>
          <p className="mt-3 leading-7 text-paper/80">{block.text ? <Inline text={block.text} ctx={{ ...ctx.text }} /> : game.summary}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-paper/15 pt-5 text-sm">
            {game.facts.map((fact) => (
              <div key={fact.id} className={fact.id === "format" || fact.id === "languages" ? "col-span-2" : ""}>
                <dt className="text-paper/60">{fact.label}</dt>
                <dd className="mt-0.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-serif text-3xl font-semibold text-brass">
              <Price cents={game.priceCents} />
            </span>
            <span className="text-sm text-paper/70">{l.perGroup}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <AddGame game={cartGame(game)} cartHref={`/${shopLocale(locale)}/cart`} addLabel={l.addToCart} cartLabel={l.inCart} />
            <Link
              href={gameHref(game, locale)}
              prefetch={false}
              data-guide-product={game.slug}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-paper/30 px-6 text-sm font-semibold text-paper transition hover:bg-paper/10"
            >
              {l.viewGame}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-paper/70">
            <Download className="h-4 w-4 shrink-0" aria-hidden />
            {l.deliveryText}
          </p>
          {l.shopEnglish ? <p className="mt-2 text-sm text-paper/70">{l.shopEnglish}</p> : null}
        </div>
      </div>
    </aside>
  );
}

function CompareGames({ ctx, block }: { ctx: GameContext; block: GameBlock }) {
  const { l, locale } = ctx;
  const order = { kids: 0, adult: 1, bundle: 2 };
  const games = [...ctx.games].sort((a, b) => order[a.kind] - order[b.kind]);
  if (games.length === 0) return null;
  return (
    <aside data-guide-game className="my-10 sm:my-14" aria-label={l.compareTitle}>
      <h3 className="font-serif text-2xl font-semibold tracking-tight text-sea-night">{l.compareTitle}</h3>
      {block.text ? (
        <p className="mt-2 leading-7 text-ink/75">
          <Inline text={block.text} ctx={ctx.text} />
        </p>
      ) : null}
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {games.map((game) => (
          <li key={game.slug} className="grid grid-cols-[4.5rem_1fr] items-start gap-x-4 gap-y-3 py-5 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-x-6">
            <Cover game={game} locale={locale} />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">{l[game.kind]}</p>
              <p className="mt-1 font-serif text-lg font-semibold leading-snug text-sea-night">
                <Link href={gameHref(game, locale)} prefetch={false} data-guide-product={game.slug} className="hover:underline">
                  {game.name}
                </Link>
              </p>
              <p className="mt-1 text-sm leading-6 text-ink/70">
                {game.facts
                  .filter((fact) => ["age", "duration", "distance", "players"].includes(fact.id))
                  .map((fact) => `${fact.label} ${fact.value}`)
                  .join(" · ")}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                <Price cents={game.priceCents} /> <span className="font-normal text-ink/65">{l.perGroup}</span>
              </p>
            </div>
            <AddGame game={cartGame(game)} cartHref={`/${shopLocale(locale)}/cart`} addLabel={l.addToCart} cartLabel={l.inCart} className="col-span-2 sm:col-span-1" />
          </li>
        ))}
      </ul>
      {l.shopEnglish ? <p className="mt-3 text-sm text-ink/70">{l.shopEnglish}</p> : null}
    </aside>
  );
}

function Cover({ game, locale }: { game: GuideGame; locale: GuideLocale }) {
  const covers = productCovers(game.citySlug, game.kind, shopLocale(locale));
  return (
    <span className="relative block aspect-[5/7] w-full overflow-hidden rounded bg-sand">
      {covers.slice(0, 2).map((cover, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={cover.src}
          src={previewSrcSet(cover.src).split(" ")[0]}
          width={360}
          height={509}
          loading="lazy"
          decoding="async"
          alt=""
          className={`absolute rounded-sm shadow ${covers.length > 1 ? (i === 0 ? "left-0 top-0 w-[76%]" : "bottom-0 right-0 w-[76%]") : "inset-0 h-full w-full object-cover"}`}
        />
      ))}
    </span>
  );
}

function Teaser({ ctx, block }: { ctx: GameContext; block: GameBlock }) {
  if (!ctx.teaser) return null;
  const { l, locale } = ctx;
  return (
    <aside className="my-10 border-l-4 border-brass bg-sand px-6 py-6 sm:my-12 sm:px-8">
      <h3 className="font-serif text-xl font-semibold tracking-tight text-sea-night">{l.teaserTitle}</h3>
      <p className="mt-2 leading-7 text-ink/80">{block.text ? <Inline text={block.text} ctx={ctx.text} /> : l.teaserText}</p>
      <Link href={`/${locale}${TEASER_PATH[locale as TeaserLang]}`} prefetch={false} data-guide-trial className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-sea px-6 text-sm font-semibold text-paper transition hover:bg-sea-deep">
        {l.teaserCta}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </aside>
  );
}

async function RealPages({ ctx, block }: { ctx: GameContext; block: GameBlock }) {
  const game = ctx.games[0];
  if (!game) return null;
  const shop = shopLocale(ctx.locale);
  const pages = previewPages(game.citySlug, kindsOf(game.kind)[0], shop).slice(0, 3);
  if (pages.length === 0) return null;
  const t = await getTranslations({ locale: shop, namespace: "city" });
  const roles = t.raw("pageRole") as Record<string, string>;
  const gallery = t.raw("gallery") as { close: string; previous: string; next: string; enlarge: string; pageOf: string };
  return (
    <aside className="my-10 sm:my-14" aria-label={ctx.l.previewTitle}>
      <h3 className="font-serif text-2xl font-semibold tracking-tight text-sea-night">{ctx.l.previewTitle}</h3>
      {block.text ? (
        <p className="mt-2 leading-7 text-ink/75">
          <Inline text={block.text} ctx={ctx.text} />
        </p>
      ) : null}
      <div className="mt-5">
        <DocGallery pages={pages.map((page) => ({ src: page.src, caption: roles[page.role] ?? page.role }))} labels={gallery} title={game.name} wide={false} />
      </div>
    </aside>
  );
}

/** A `game` block. A product that is gone from the shop simply leaves its block out. */
export function GameBlockView({ block, ctx }: { block: GameBlock; ctx: GameContext }) {
  if (block.variant === "teaser") return <Teaser ctx={ctx} block={block} />;
  if (block.variant === "preview") return <RealPages ctx={ctx} block={block} />;
  if (block.variant === "compare") return <CompareGames ctx={ctx} block={block} />;
  const game = block.variant === "featured" ? ctx.games[0] : ctx.games.find((row) => row.kind === block.variant);
  return game ? <FeaturedGame game={game} ctx={ctx} block={block} /> : null;
}
