"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const TABS = [
  { href: "/admin", id: "overview" },
  { href: "/admin/visitors", id: "visitors" },
  { href: "/admin/orders", id: "orders" },
  { href: "/admin/partners", id: "partners" },
  { href: "/admin/products", id: "products" },
  { href: "/admin/payouts", id: "payouts" },
  { href: "/admin/guides", id: "guides" },
] as const;

export function AdminNav({ pending, guides = false }: { pending: number; guides?: boolean }) {
  const t = useTranslations("admin.nav");
  const pathname = usePathname();
  return (
    <nav className="-mx-4 mt-6 overflow-x-auto px-4" aria-label={t("label")}>
      <ul className="flex min-w-max gap-1 rounded-full border border-line bg-white p-1 text-sm">
        {TABS.filter((tab) => guides || tab.id !== "guides").map((tab) => {
          const active = tab.href === "/admin" ? pathname === "/admin" : pathname.startsWith(tab.href);
          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 rounded-full px-4 py-2 font-medium transition ${
                  active ? "bg-sea-night text-foam" : "text-ink/70 hover:bg-sand hover:text-ink"
                }`}
              >
                {t(tab.id)}
                {tab.id === "partners" && pending > 0 ? (
                  <span className="rounded-full bg-stamp px-2 py-0.5 text-[11px] font-semibold text-white">{pending}</span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
