import { ArrowRight, CheckCircle2, Clock, Download, FileArchive, FileText, FlaskConical, Gift, Mail } from "lucide-react";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LookupForm } from "@/components/lookup-form";
import { PageHero } from "@/components/page-hero";
import { RouteArt } from "@/components/route-art";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/db";
import { ageGroupLabel, fileMatchesAgeGroup, gameLocaleLabel } from "@/lib/locales";
import { formatMoney } from "@/lib/money";
import { FILE_ROLES } from "@/lib/locales";
import { sha256 } from "@/lib/secrets";
import { getTranslations as getMetaTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ScopedMessages } from "@/components/scoped-messages";
import { GaPurchase } from "@/components/ga-purchase";
import { MetaPurchase } from "@/components/meta-purchase";

const ROLE_ORDER: readonly string[] = FILE_ROLES;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getMetaTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/orders", title: t("orderTitle"), noindex: true });
}

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; number: string }>;
  searchParams: Promise<{ t?: string; session_id?: string }>;
}) {
  const { locale, number } = await params;
  const query = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("order");

  if (query.session_id && !query.t) {
    // The Stripe session id is only known to the buyer who just paid. Once Stripe confirms
    // the payment, swap it for the download token so the files show right away.
    const token = await confirmStripe(query.session_id, number).catch(() => null);
    if (token) redirect(`/${locale}/orders/${encodeURIComponent(number)}?t=${encodeURIComponent(token)}`);
  }

  const order = await prisma.order.findUnique({
    where: { number },
    include: { items: { include: { product: { include: { files: true } } } } },
  });
  const grant = query.t
    ? await prisma.downloadGrant.findUnique({ where: { tokenHash: sha256(query.t) } })
    : null;
  const unlocked = Boolean(order && grant && grant.orderId === order.id && grant.expiresAt > new Date());
  const paid = order?.status === "paid";
  // A gift link shows the gift note and leaves prices out.
  const gift = unlocked && grant?.isGift && order ? order : null;
  const anySample = order?.items.some((item) => item.product.filesAreSample) ?? false;
  const sizeFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const fileLabel = (role: string, filename: string) =>
    t(`roles.${role === "companions" && filename.toLowerCase().endsWith(".zip") ? "companionsZip" : role}` as "roles.companions");

  return (
    <>
      {order && paid && !gift ? (
        <>
          <MetaPurchase
            orderNumber={order.number}
            value={order.grossCents / 100}
            contentIds={order.items.map((item) => item.product.slug)}
            numItems={order.items.reduce((sum, item) => sum + item.quantity, 0)}
          />
          <GaPurchase
            transactionId={order.number}
            value={order.grossCents / 100}
            items={order.items.map((item) => ({
              item_id: item.product.slug,
              item_name: item.name,
              item_category: item.product.kind,
              price: item.quantity > 0 ? item.grossCents / item.quantity / 100 : item.grossCents / 100,
              quantity: item.quantity,
            }))}
          />
        </>
      ) : null}
      <PageHero
        eyebrow={order ? order.number : number}
        title={gift ? t("giftFrom", { name: gift.buyerName }) : t("title")}
        lead={!order ? t("missing") : gift ? t("giftLead") : paid ? t("statusPaid") : t("statusPending")}
        seed={`order-${number}`}
      >
        {order ? (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                paid ? "bg-sea text-paper" : "bg-brass/30 text-sea-night"
              }`}
            >
              {paid ? <CheckCircle2 className="size-4" aria-hidden /> : <Clock className="size-4" aria-hidden />}
              {paid ? t("paid") : t("pending")}
            </span>
            {order.isTest ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stamp/30 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-stamp">
                <FlaskConical className="size-4" aria-hidden />
                {t("test")}
              </span>
            ) : null}
          </div>
        ) : null}
      </PageHero>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:py-16">
        <div className="min-w-0 space-y-8">
          {order ? (
            <>
              {gift && gift.giftMessage ? (
                <section className="flex items-start gap-4 rounded-[28px] border border-brass/40 bg-[#f6eedd] p-6 sm:p-8">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brass text-sea-night">
                    <Gift className="size-5" aria-hidden />
                  </span>
                  <figure className="pt-1">
                    <figcaption className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-deep">{t("giftMessageLabel")}</figcaption>
                    <blockquote className="mt-2 whitespace-pre-line font-serif text-xl leading-8 text-sea-night">{gift.giftMessage}</blockquote>
                    <p className="mt-2 text-sm text-ink/70">— {gift.buyerName}</p>
                  </figure>
                </section>
              ) : null}
              {unlocked && query.t ? (
                <section className="rounded-[28px] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sea text-paper">
                      <Download className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold tracking-tight text-sea-night">{t("downloads")}</h2>
                      <p className="mt-1 text-sm text-ink/65">{anySample ? t("sampleNote") : t("validNote")}</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-6">
                    {order.items.map((item) => {
                      const files = item.product.files
                        .filter((file) => file.locale === item.locale && fileMatchesAgeGroup(file.role, item.ageGroup))
                        .sort((a, b) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role));
                      const hasAgeGroups = files.some(
                        (f) =>
                          f.role.startsWith("kids-6-8-") ||
                          f.role.startsWith("kids-9-12-") ||
                          f.role === "adult-mobile" ||
                          f.role === "adult-a4-colour" ||
                          f.role === "adult-a4-inksaver",
                      );
                      const groups = hasAgeGroups
                        ? [
                            { key: "kids68", label: t("groups.kids68"), items: files.filter((f) => f.role.startsWith("kids-6-8-")) },
                            { key: "kids912", label: t("groups.kids912"), items: files.filter((f) => f.role.startsWith("kids-9-12-")) },
                            { key: "adult", label: t("groups.adult"), items: files.filter((f) => f.role.startsWith("adult-") || f.role === "companions") },
                            {
                              key: "other",
                              label: t("groups.other"),
                              items: files.filter(
                                (f) =>
                                  !f.role.startsWith("kids-6-8-") &&
                                  !f.role.startsWith("kids-9-12-") &&
                                  !f.role.startsWith("adult-") &&
                                  f.role !== "companions",
                              ),
                            },
                          ].filter((g) => g.items.length > 0)
                        : [{ key: "all", label: "", items: files }];

                      const formatBadge = (role: string) => {
                        if (role.endsWith("-mobile")) return t("groups.badgeMobile");
                        if (role.endsWith("-a4-colour")) return t("groups.badgeColour");
                        if (role.endsWith("-a4-inksaver")) return t("groups.badgeInkSaver");
                        return null;
                      };

                      return (
                        <div key={item.id} className="space-y-4">
                          {groups.map((group) => (
                            <div key={`${item.id}-${group.key}`} className="space-y-2.5">
                              {group.label ? (
                                <div className="flex items-center justify-between border-b border-line pb-1.5">
                                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-sea-deep">
                                    {group.label} · {gameLocaleLabel(item.locale)}{item.ageGroup ? ` · ${ageGroupLabel(item.ageGroup, locale) ?? item.ageGroup}` : ""}
                                  </h3>
                                </div>
                              ) : null}
                              <ul className="space-y-2.5">
                                {group.items.map((file) => {
                                  const badge = formatBadge(file.role);
                                  return (
                                    <li key={file.id} className="min-w-0">
                                      <a
                                        className="group flex items-center gap-4 rounded-2xl border border-line bg-paper p-3 pr-4 transition hover:-translate-y-0.5 hover:border-sea/40 hover:shadow-[var(--shadow-card)]"
                                        href={`/api/downloads/${encodeURIComponent(query.t!)}/${file.id}`}
                                      >
                                        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sand text-sea">
                                          {file.filename.toLowerCase().endsWith(".zip") ? (
                                            <FileArchive className="size-5" aria-hidden />
                                          ) : (
                                            <FileText className="size-5" aria-hidden />
                                          )}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                          <span className="flex flex-wrap items-center gap-2">
                                            <span className="truncate font-semibold text-sea-night">
                                              {fileLabel(file.role, file.filename)}
                                            </span>
                                            {badge ? (
                                              <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-sea-deep">
                                                {badge}
                                              </span>
                                            ) : null}
                                          </span>
                                          <span className="block truncate text-xs text-ink/65">
                                            {item.name} · {item.locale.toUpperCase()} ·{" "}
                                            {file.filename.toLowerCase().endsWith(".zip") ? "ZIP" : "PDF"} ·{" "}
                                            {file.bytes >= 1_000_000
                                              ? `${sizeFormat.format(file.bytes / 1_000_000)} MB`
                                              : `${Math.max(1, Math.round(file.bytes / 1000))} KB`}
                                          </span>
                                        </span>
                                        <span className="hidden items-center gap-1.5 rounded-full bg-sea px-4 py-2 text-sm font-semibold text-paper transition group-hover:bg-sea-night sm:inline-flex">
                                          <Download className="size-4" aria-hidden />
                                          {t("download")}
                                        </span>
                                        <Download className="size-5 text-sea sm:hidden" aria-hidden />
                                      </a>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ) : (
                <section className="flex items-start gap-4 rounded-[28px] border border-line bg-sand/70 p-6 sm:p-8">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-sea shadow-[var(--shadow-card)]">
                    {paid ? <Mail className="size-5" aria-hidden /> : <Clock className="size-5" aria-hidden />}
                  </span>
                  <p className="pt-2 leading-7 text-ink/75">{paid ? t("needEmail") : t("notReady")}</p>
                </section>
              )}

              <section className="rounded-[28px] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-sea-night">{t("items")}</h2>
                <ul className="mt-5 divide-y divide-line">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 py-4 first:pt-0">
                      <RouteArt
                        seed={item.product.slug}
                        variant={item.product.kind as "kids" | "adult" | "bundle"}
                        stops={8}
                        showNumbers={false}
                        className="h-16 w-20 shrink-0 overflow-hidden rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-sea-night">{item.name}</p>
                        <p className="mt-0.5 text-sm text-ink/65">
                          {t("language")}: {gameLocaleLabel(item.locale)}{item.ageGroup ? ` · ${ageGroupLabel(item.ageGroup, locale) ?? item.ageGroup}` : ""} · × {item.quantity}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                {gift ? null : (
                <dl className="mt-4 space-y-2 border-t border-line pt-5 text-sm">
                  <div className="flex justify-between text-ink/70">
                    <dt>{t("net")}</dt>
                    <dd className="tabular-nums">{formatMoney(order.netCents, locale)}</dd>
                  </div>
                  <div className="flex justify-between text-ink/70">
                    <dt>{t("vat")}</dt>
                    <dd className="tabular-nums">{formatMoney(order.vatCents, locale)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between pt-2">
                    <dt className="font-semibold text-sea-night">{t("total")}</dt>
                    <dd className="font-serif text-3xl font-semibold tabular-nums text-sea-night">
                      {formatMoney(order.grossCents, locale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 pt-2 text-xs text-ink/65">
                    <dt>{t("treatment")}</dt>
                    <dd className="text-right">
                      {order.vatTreatment}
                      {order.vatNumber ? ` · ${order.vatNumber}` : ""}
                    </dd>
                  </div>
                </dl>
                )}
              </section>
            </>
          ) : null}

          <Link
            href="/adventures"
            className="inline-flex items-center gap-2 font-semibold text-sea underline-offset-4 hover:underline"
          >
            {t("browse")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] border border-line bg-sand/60 p-6 sm:p-7">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-sea-night">{t("lookupTitle")}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">{t("lookupLead")}</p>
            <ScopedMessages namespaces={["order"]}><LookupForm defaultNumber={number} /></ScopedMessages>
          </div>
        </aside>
      </div>
    </>
  );
}

async function confirmStripe(sessionId: string, orderNumber: string): Promise<string | null> {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  const { fulfillStripeSession } = await import("@/lib/stripe-fulfill");
  const { token } = await fulfillStripeSession(sessionId, orderNumber);
  return token;
}
