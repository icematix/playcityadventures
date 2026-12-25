import { ArrowRight, Download, Lock, Printer } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDestinations } from "@/lib/catalog";
import { company } from "@/lib/company";
import { destinationPath } from "@/lib/places";
import { SOCIAL_PROFILES } from "@/lib/social";
import { Mark } from "./site-header";

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const product = await getTranslations({ locale, namespace: "product" });
  const home = await getTranslations({ locale, namespace: "home" });
  const seller = company();
  const cities = (await getDestinations(locale)).filter((city) => city.status === "ready" && city.productCount > 0);

  return (
    <footer className="grain relative mt-16 overflow-hidden bg-sea-night text-paper">
      <div className="map-dots-light absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 border-b border-paper/10 py-10 sm:grid-cols-3">
          {[
            [Download, product("trust.1")],
            [Printer, product("trust.2")],
            [Lock, product("trust.4")],
          ].map(([Icon, label], index) => {
            const I = Icon as typeof Download;
            return (
              <div key={index} className="flex items-center gap-3 text-sm text-paper/80">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper/5 text-brass">
                  <I className="h-5 w-5" aria-hidden />
                </span>
                {label as string}
              </div>
            );
          })}
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Mark className="h-11 w-11" />
              <span className="font-serif text-2xl font-bold tracking-tight">City Adventures</span>
            </Link>
            <p className="mt-5 max-w-sm font-serif text-xl leading-snug text-paper/90">{t("tagline")}</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-paper/60">{t("note")}</p>
            <nav className="mt-5" aria-label={t("follow")}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{t("follow")}</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {SOCIAL_PROFILES.map((profile) => (
                  <li key={profile.id}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-paper/80 underline decoration-brass/50 underline-offset-4 transition hover:text-paper"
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
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-sea-night transition hover:bg-paper"
            >
              {home("ctaAdventures")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <FooterColumn title={t("explore")}>
            {cities.map((city) => (
              <Link key={city.slug} href={destinationPath(city.countryCode, city.slug)}>
                {city.name}
              </Link>
            ))}
          </FooterColumn>
          <FooterColumn title={t("shop")}>
            <Link href="/adventures">{nav("adventures")}</Link>
            <Link href="/how-it-works">{nav("how")}</Link>
            <Link href="/faq">{nav("faq")}</Link>
            <Link href="/blog">{nav("blog")}</Link>
            <Link href="/about">{nav("about")}</Link>
            <Link href="/cart">{nav("cart")}</Link>
            <Link href="/orders/lookup">{nav("orders")}</Link>
            <Link href="/partners">{nav("partners")}</Link>
          </FooterColumn>
          <FooterColumn title={t("legal")}>
            <Link href="/legal/terms">{nav("terms")}</Link>
            <Link href="/legal/privacy">{nav("privacy")}</Link>
            <Link href="/legal/cookies">{nav("cookies")}</Link>
            <Link href="/legal/partners">{nav("partnerTerms")}</Link>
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

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="text-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{title}</p>
      <div className="mt-4 grid gap-2.5 text-paper/75 [&_a:hover]:text-paper [&_a]:transition">{children}</div>
    </div>
  );
}
