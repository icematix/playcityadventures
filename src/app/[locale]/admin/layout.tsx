import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminLogin } from "@/components/admin-panel";
import { AdminNav } from "@/components/admin-nav";
import { LogoutButton } from "@/components/logout-button";
import { ScopedMessages } from "@/components/scoped-messages";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/session";
import { pageMetadata } from "@/lib/seo";
import { seoEngineEnabled } from "@/seo-engine/flag";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/admin",
    title: t("adminTitle"),
    noindex: true,
  });
}

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (!(await isAdmin())) {
    return (
      <ScopedMessages namespaces={["admin"]}>
        <AdminLogin />
      </ScopedMessages>
    );
  }
  const t = await getTranslations("admin");
  const pending = await prisma.partner.count({ where: { status: "pending" } });
  return (
    <ScopedMessages namespaces={["admin"]}>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass-deep">
              City Adventures
            </p>
            <h1 className="font-serif text-4xl">{t("title")}</h1>
          </div>
          <LogoutButton action="/api/admin/logout" label={t("logout")} />
        </div>
        <AdminNav pending={pending} guides={seoEngineEnabled()} />
        <div className="mt-8">{children}</div>
      </div>
    </ScopedMessages>
  );
}
