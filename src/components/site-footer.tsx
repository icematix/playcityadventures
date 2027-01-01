import { ArrowRight, Download, Lock, Printer } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDestinations } from "@/lib/catalog";
import { company } from "@/lib/company";
import { destinationPath } from "@/lib/places";
import { SOCIAL_PROFILES } from "@/lib/social";
import { CookieSettingsButton } from "./cookie-settings-button";
import { Mark } from "./site-header";

export async function SiteFooter({ locale, guides = null }: { locale: string; guides?: { href: string; label: string } | null }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const product = await getTranslations({ locale, namespace: "product" });
  const home = await getTranslations({ locale, namespace: "home" });
  const seller = company();
  const cities = (await getDestinations(locale)).filter((city) => city.status === "ready" && city.productCount > 0);
  // Every city stays a link in the HTML; past 15 the rest sits in a disclosure so the footer stays short.
  const shown = cities.length > 15 ? cities.slice(0, 12) : cities;
  const more = cities.slice(shown.length);

  return (
    <footer className="grain relative mt-10 overflow-hidden sm:mt-16 bg-sea-night text-paper">
      <div className="map-dots-light absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-3 gap-3 border-b border-paper/10 py-5 sm:gap-6 sm:py-10">
          {[
            [Download, product("trust.1")],
            [Printer, product("trust.2")],
            [Lock, product("trust.4")],
          ].map(([Icon, label], index) => {
            const I = Icon as typeof Download;
            return (
              <div key={index} className="flex flex-col items-start gap-2 text-xs leading-5 text-paper/80 sm:flex-row sm:items-center sm:gap-3 sm:text-sm">
                <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper/5 text-brass sm:grid">
                  <I className="h-5 w-5" aria-hidden />
                </span>
                {label as string}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-6 py-8 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-12 md:py-14">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex min-h-11 items-center gap-3">
              <Mark className="h-11 w-11" />
              <span className="font-serif text-2xl font-bold tracking-tight">City Adventures</span>
            </Link>
            <p className="mt-3 max-w-sm font-serif text-lg leading-snug text-paper/90 sm:mt-5 sm:text-xl">{t("tagline")}</p>
            <p className="mt-3 hidden max-w-sm text-sm leading-6 text-paper/60 sm:block">{t("note")}</p>
            <nav className="mt-2 flex flex-wrap items-center gap-x-4 sm:mt-5 sm:block" aria-label={t("follow")}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{t("follow")}</p>
              <ul className="flex flex-wrap gap-x-4 text-sm sm:mt-1">
                {SOCIAL_PROFILES.map((profile) => (
                  <li key={profile.id}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-paper/80 underline decoration-brass/50 underline-offset-4 transition hover:text-paper"
                    >
                      {profile.label}
                      <span className="sr-only"> ({t("newTab")})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <Link
              href="/adventures"
              className="mt-4 hidden min-h-11 items-center gap-2 rounded-full bg-brass px-5 text-sm sm:inline-flex font-semibold text-sea-night transition hover:bg-paper"
            >
              {home("ctaAdventures")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <FooterColumn title={t("explore")} columns={3} wide>
            {shown.map((city) => (
              <Link key={city.slug} href={destinationPath(city.countryCode, city.slug)}>
                {city.name}
              </Link>
            ))}
            {more.length > 0 ? (
              <details className="col-span-full">
                <summary className="flex min-h-11 cursor-pointer items-center text-brass">{home("moreCities", { count: more.length })}</summary>
                <div className="grid grid-cols-3 gap-x-4 md:grid-cols-1">
                  {more.map((city) => (
                    <Link key={city.slug} href={destinationPath(city.countryCode, city.slug)}>
                      {city.name}
                    </Link>
                  ))}
                </div>
              </details>
            ) : null}
          </FooterColumn>
          <FooterColumn title={t("shop")} columns={2} wide>
            <Link href="/adventures">{nav("adventures")}</Link>
            <Link href="/how-it-works">{nav("how")}</Link>
            <Link href="/faq">{nav("faq")}</Link>
            {guides ? <Link href={guides.href}>{guides.label}</Link> : null}
            <Link href="/blog">{nav("blog")}</Link>
            <Link href="/about">{nav("about")}</Link>
            <Link href="/cart">{nav("cart")}</Link>
            <Link href="/orders/lookup">{nav("orders")}</Link>
            <Link href="/partners">{nav("partners")}</Link>
          </FooterColumn>
          <FooterColumn title={t("legal")} columns={2} wide>
            <Link href="/legal/terms">{nav("terms")}</Link>
            <Link href="/legal/privacy">{nav("privacy")}</Link>
            <Link href="/legal/cookies">{nav("cookies")}</Link>
            <Link href="/legal/partners">{nav("partnerTerms")}</Link>
            <CookieSettingsButton />
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 border-t border-paper/10 py-6 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            {seller.legalName} · {seller.address}
            {seller.vatNumber ? ` · ${seller.vatNumber}` : null}
            {seller.email ? (
              <>
                {" · "}
                <a className="underline decoration-brass/60 underline-offset-4 hover:text-paper" href={`mailto:${seller.email}`}>
                  {seller.email}
                </a>
              </>
            ) : null}
          </p>
          <p>{t("rights")}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
  columns = 1,
  wide = false,
}: {
  title: string;
  children: React.ReactNode;
  /** Columns on phones; from md on every list is one column. */
  columns?: 1 | 2 | 3;
  /** Takes the full width on phones. */
  wide?: boolean;
}) {
  const cols = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" }[columns];
  return (
    <div className={`text-sm ${wide ? "col-span-2 md:col-span-1" : ""}`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{title}</p>
      <div
        className={`mt-2 grid ${cols} gap-x-4 text-paper/75 md:mt-3 md:grid-cols-1 [&_a:hover]:text-paper [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:transition md:[&_a]:min-h-9`}
      >
        {children}
      </div>
    </div>
  );
}
