import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { company } from "@/lib/company";

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const seller = company();

  return (
    <footer className="mt-20 border-t border-line bg-ink text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">City Adventures</p>
          <p className="mt-2 max-w-sm text-sm text-foam/75">{t("note")}</p>
          <p className="mt-4 text-sm text-foam/80">
            {seller.legalName}
            <br />
            {seller.address}
            {seller.email ? (
              <>
                <br />
                <a className="underline decoration-brass/70 underline-offset-4" href={`mailto:${seller.email}`}>
                  {seller.email}
                </a>
              </>
            ) : null}
          </p>
        </div>
        <div className="text-sm">
          <p className="text-xs uppercase tracking-[0.16em] text-brass">{t("shop")}</p>
          <div className="mt-3 grid gap-2">
            <Link href="/adventures">{nav("adventures")}</Link>
            <Link href="/how-it-works">{nav("how")}</Link>
            <Link href="/cart">{nav("cart")}</Link>
            <Link href="/orders/lookup">{nav("orders")}</Link>
          </div>
        </div>
        <div className="text-sm">
          <p className="text-xs uppercase tracking-[0.16em] text-brass">{t("legal")}</p>
          <div className="mt-3 grid gap-2">
            <Link href="/legal/terms">{nav("terms")}</Link>
            <Link href="/legal/privacy">{nav("privacy")}</Link>
            <Link href="/legal/cookies">{nav("cookies")}</Link>
            <Link href="/legal/partners">{nav("partnerTerms")}</Link>
            <Link href="/partners">{nav("partners")}</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-foam/10 px-4 py-4 text-center text-xs text-foam/50">
        {t("rights")}
      </div>
    </footer>
  );
}
