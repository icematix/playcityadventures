"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { fill } from "../labels";
import { GUIDE_LOCALE_NAME, GUIDE_LOCALES } from "../locales";
import { PAGE_TYPES, TYPES_WITH_TOPIC, type PageType } from "../page-types";
import { errorMessage, guideApi } from "./client";
import { BUTTON, PRIMARY, Select, TextInput } from "./fields";
import type { AdminLabels } from "./labels";

export function CreateGuide({ l, locale, cities, start }: { l: AdminLabels; locale: string; cities: { slug: string; name: string }[]; start: { city?: string; type?: string; language?: string } }) {
  const router = useRouter();
  const [form, setForm] = useState({ citySlug: start.city ?? cities[0]?.slug ?? "", type: (start.type ?? "family-guide") as PageType, topic: "", locale: start.language ?? "nl", slug: "", h1: "" });
  const [state, setState] = useState("");
  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch });
  const needsTopic = TYPES_WITH_TOPIC.includes(form.type);
  return (
    <form
      className="grid gap-3 sm:grid-cols-3"
      onSubmit={async (event) => {
        event.preventDefault();
        setState(l.saving);
        try {
          const { id } = await guideApi<{ id: string }>({ action: "create", ...form, topic: needsTopic ? form.topic : "" });
          router.push(`/${locale}/admin/guides/pages/${id}`);
        } catch (error) {
          setState(errorMessage(error, l));
        }
      }}
    >
      <Select label={l.city} value={form.citySlug} onChange={(citySlug) => set({ citySlug })} options={cities.map((row) => ({ value: row.slug, label: row.name }))} />
      <Select label={l.type} value={form.type} onChange={(type) => set({ type: type as PageType })} options={PAGE_TYPES.map((value) => ({ value, label: l.typeName[value] }))} />
      <Select label={l.language} value={form.locale} onChange={(language) => set({ locale: language })} options={GUIDE_LOCALES.map((value) => ({ value, label: GUIDE_LOCALE_NAME[value] }))} />
      {needsTopic ? <TextInput label={l.topic} value={form.topic} onChange={(topic) => set({ topic })} note={l.topicHelp} /> : null}
      <TextInput label={l.heading} value={form.h1} onChange={(h1) => set({ h1 })} className="sm:col-span-2" />
      <TextInput label={l.slug} value={form.slug} onChange={(slug) => set({ slug })} />
      <div className="flex items-center gap-3 sm:col-span-3">
        <button className={PRIMARY} disabled={state === l.saving || !form.slug || form.h1.trim().length < 3 || (needsTopic && !form.topic)}>
          {l.createButton}
        </button>
        <span role="status" className="text-sm text-stamp">
          {state}
        </span>
      </div>
    </form>
  );
}

/** Checks every guide again, one request per guide so the server never has a long job. */
export function RecheckAll({ l, ids }: { l: AdminLabels; ids: string[] }) {
  const router = useRouter();
  const [state, setState] = useState("");
  return (
    <span className="flex items-center gap-3">
      <button
        type="button"
        className={BUTTON}
        disabled={state !== "" || ids.length === 0}
        onClick={async () => {
          try {
            for (const [i, id] of ids.entries()) {
              setState(fill(l.progress, { done: i + 1, total: ids.length }));
              await guideApi({ action: "recheck", id });
            }
            setState("");
            router.refresh();
          } catch (error) {
            setState(errorMessage(error, l));
          }
        }}
      >
        {l.recheckAll}
      </button>
      <span role="status" className="text-sm text-ink/70">
        {state}
      </span>
    </span>
  );
}
