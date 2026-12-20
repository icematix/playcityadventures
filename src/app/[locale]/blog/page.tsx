import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { blogIndexLanguages, listBlogPosts } from "@/lib/blog";
import { LOCALES, localeTag } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/blog",
    title: t("blogTitle"),
    description: t("blogDescription"),
    languages: blogIndexLanguages(),
  });
}

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const posts = listBlogPosts(locale);
  const dates = new Intl.DateTimeFormat(localeTag(locale), { dateStyle: "long" });

  return (
    <div>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} seed="blog" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        {posts.length === 0 ? (
          <div className="rounded-[28px] border border-line bg-white/80 p-8 shadow-[var(--shadow-card)] sm:p-10">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-sea-night">{t("emptyTitle")}</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-ink/70">{t("emptyLead")}</p>
            <Button asChild size="lg" className="mt-6 rounded-full px-7">
              <Link href="/destinations">
                {t("emptyCta")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex h-full flex-col rounded-[28px] border border-line bg-white/80 p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-sea/25 hover:shadow-[var(--shadow-lift)] sm:p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">
                    {dates.format(new Date(`${post.publishedAt}T00:00:00`))}
                    <span className="mx-2 text-ink/30">·</span>
                    {t("readingTime", { minutes: post.readingTimeMinutes })}
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-sea-night sm:text-3xl">{post.title}</h2>
                  <p className="mt-3 flex-1 leading-7 text-ink/70">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sea">
                    {t("read")}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
