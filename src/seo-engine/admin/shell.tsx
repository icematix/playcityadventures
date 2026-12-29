import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { isAdmin } from "@/lib/session";
import { seoEngineEnabled } from "../flag";
import type { MatrixStatus } from "../page-types";
import { adminLabels, type AdminLabels } from "./labels";

const TABS = ["dashboard", "matrix", "pages", "quality", "import"] as const;
export type Tab = (typeof TABS)[number];
export const tabPath = (locale: string, tab: Tab) => `/${locale}/admin/guides${tab === "dashboard" ? "" : `/${tab}`}`;

/** Every page of the section goes through here: module on, admin logged in. Null means: the layout shows the login. */
export async function guideAdmin(locale: string): Promise<AdminLabels | null> {
  if (!seoEngineEnabled()) notFound();
  setRequestLocale(locale);
  return (await isAdmin()) ? adminLabels(locale) : null;
}

export function Shell({ locale, l, tab, children }: { locale: string; l: AdminLabels; tab: Tab; children: ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-line">
        <h2 className="pb-2 font-serif text-2xl font-semibold">{l.title}</h2>
        <nav aria-label={l.title} className="-mx-4 max-w-[100vw] overflow-x-auto px-4">
          <ul className="flex min-w-max gap-5 text-sm">
            {TABS.map((id) => (
              <li key={id}>
                <Link href={tabPath(locale, id)} prefetch={false} aria-current={id === tab ? "page" : undefined} className={`block border-b-2 py-2.5 font-semibold ${id === tab ? "border-sea text-sea-night" : "border-transparent text-ink/70 hover:text-ink"}`}>
                  {l.tabs[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {children}
    </div>
  );
}

const TONE: Record<MatrixStatus, string> = {
  todo: "border border-dashed border-ink/25 text-ink/65",
  draft: "bg-ink/8 text-ink",
  review: "bg-brass/35 text-ink",
  approved: "bg-[#d7e6f2] text-[#1d405c]",
  published: "bg-sea text-paper",
  update: "bg-stamp text-white",
};

export function StatusMark({ status, l }: { status: MatrixStatus; l: AdminLabels }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE[status]}`}>{l.statusName[status]}</span>;
}
