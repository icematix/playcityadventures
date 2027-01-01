import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { blogArticleLanguages, blogCoverUrl, blogStaticParams, getBlogPost } from "@/lib/blog";
import { getDestination, getDestinations, listProducts } from "@/lib/catalog";
import { unlinkOffline } from "@/lib/live-links";
import { localeTag } from "@/lib/locales";
import { countrySlug, destinationPath } from "@/lib/places";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, ogImage, pageMetadata } from "@/lib/seo";
import { guidePath } from "@/seo-engine/locales";
import { guideReplacing } from "@/seo-engine/store";

export const dynamic = "force-dynamic";
export const dynamicParams = false;

export function generateStaticParams() {
  return blogStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = await getBlogPost(locale, slug);
  if (!post) return {};
  const image = blogCoverUrl(post, ogImage(locale, post.citySlug));
  return pageMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    absoluteTitle: true,
    image,
    imageAlt: post.title,
    type: "article",
    languages: blogArticleLanguages(post.translationKey),
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getBlogPost(locale, slug);
  if (!post) notFound();
  // Only when the owner chose, for a published guide, that it takes over from this article.
  const guide = await guideReplacing(locale, `/blog/${slug}`).catch(() => null);
  if (guide) permanentRedirect(guidePath(guide.locale, guide.slug));

  const t = await getTranslations("blog");
  const nav = await getTranslations("nav");
  const catalog = await listProducts(locale);
  const liveCities = (await getDestinations(locale)).filter((city) => city.status === "ready" && city.productCount > 0);
  const live = {
    products: new Set(catalog.map((item) => item.slug)),
    cities: new Set(liveCities.map((city) => city.slug)),
    countries: new Set(liveCities.map((city) => city.countryCode.toUpperCase())),
  };
  const found = post.citySlug ? await getDestination(post.citySlug, locale) : null;
  // A city can be offline for a while: its page and games are not linked until it is back.
  const destination = found && live.cities.has(found.slug) ? found : null;
  const offline = found && !destination ? found : null;
  const country = destination ? countrySlug(destination.countryCode) : post.countrySlug;
  const products = catalog.filter((item) => {
    if (post.adventureSlugs?.length) return post.adventureSlugs.includes(item.slug);
    if (post.citySlug) return item.destinationSlug === post.citySlug;
    return false;
  });
  const dates = new Intl.DateTimeFormat(localeTag(locale), { dateStyle: "long" });
  const url = absoluteUrl(`/${locale}/blog/${post.slug}`);
  const image = blogCoverUrl(post, ogImage(locale, post.citySlug));
  const faqs = post.faqs ?? [];

  const structured: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      inLanguage: locale,
      image,
      url,
      mainEntityOfPage: url,
      author: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: post.author },
      publisher: { "@id": absoluteUrl("/#organization") },
    },
    breadcrumbJsonLd([
      { name: nav("blog"), path: `/${locale}/blog` },
      { name: post.title, path: `/${locale}/blog/${post.slug}` },
    ]),
  ];
  if (faqs.length > 0) {
    structured.push({
      ...faqJsonLd(faqs.map((item) => ({ q: item.question, a: item.answer }))),
      inLanguage: locale,
    });
  }

  return (
    <article>
      <JsonLd data={structured} />
      <header className="grain relative overflow-hidden border-b border-line bg-sand">
        <div className="relative mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-sea" aria-label="Breadcrumb">
            <Link href="/blog" className="hover:underline">
              {nav("blog")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-ink/55">{post.title}</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-[-0.025em] text-sea-night sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-ink/70">{post.excerpt}</p>
          <p className="mt-5 text-sm text-ink/60">
            {post.author}
            <span className="mx-2 text-ink/30">·</span>
            {dates.format(new Date(`${post.publishedAt}T00:00:00`))}
            {post.updatedAt !== post.publishedAt ? (
              <>
                <span className="mx-2 text-ink/30">·</span>
                {t("updated", { date: dates.format(new Date(`${post.updatedAt}T00:00:00`)) })}
              </>
            ) : null}
            <span className="mx-2 text-ink/30">·</span>
            {t("readingTime", { minutes: post.readingTimeMinutes })}
          </p>
        </div>
      </header>

      {post.coverImage ? (
        <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
          {/* Cover paths are site assets or absolute URLs from frontmatter. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.coverImage} alt="" className="w-full rounded-[28px] border border-line object-cover shadow-[var(--shadow-card)]" />
        </div>
      ) : null}

      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: unlinkOffline(post.html, live) }} />

        {faqs.length > 0 ? (
          <section className="mt-14">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night">{t("faqTitle")}</h2>
            <div className="mt-6 divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white/80 shadow-[var(--shadow-card)]">
              {faqs.map((item, index) => (
                <details key={item.question} className="group" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-5 text-left transition hover:bg-sand/40 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight text-sea-night">{item.question}</h3>
                    <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-brass-deep transition group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="px-6 pb-6 leading-7 text-ink/75">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {offline ? (
        <section className="border-t border-line bg-sand/60">
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-lg text-ink/80">{t("offlineTitle", { city: offline.name })}</p>
            <Link href="/destinations" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-sea hover:underline">
              {t("offlineCta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>
      ) : null}

      {destination && country ? (
        <section className="border-t border-line bg-sand/60">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
            <div className="flex flex-col gap-6 rounded-[28px] bg-sea-night p-7 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">{t("cityEyebrow")}</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight">{t("cityTitle", { city: destination.name })}</h2>
                <p className="mt-2 max-w-xl text-paper/80">{destination.summary}</p>
              </div>
              <Button asChild size="lg" className="shrink-0 rounded-full bg-brass px-7 text-sea-night hover:bg-brass-deep">
                <Link href={destinationPath(destination.countryCode, destination.slug)}>
                  {t("cityCta", { city: destination.name })}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
            </div>

            {products.length > 0 ? (
              <div className="mt-10">
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night">{t("gamesTitle", { city: destination.name })}</h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.slug} product={product} locale={locale} showCity={false} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : products.length > 0 ? (
        <section className="border-t border-line">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night">{t("gamesTitleGeneric")}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
