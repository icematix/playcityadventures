"use client";

import { ChevronDown, Monitor, Plus, RefreshCw, Smartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { fill } from "../labels";
import type { Status } from "../page-types";
import type { Issue } from "../quality";
import { BLOCK_TYPES, GAME_VARIANTS, type Block, type DocumentImage, type GuideDocument } from "../schema";
import { errorDetails, errorMessage, guideApi, uploadPhoto } from "./client";
import { BUTTON, INPUT, move, PRIMARY, RowsEditor, RowTools, Select, TextInput } from "./fields";
import type { AdminLabels } from "./labels";

export type LibraryImage = { ref: string } & Omit<DocumentImage, "alt">;
export type EditorProps = {
  l: AdminLabels;
  id: string;
  citySlug: string;
  initial: GuideDocument;
  updatedAt: string;
  status: Status;
  live: { path: string } | null;
  dirty: boolean;
  previewPath: string;
  publicPath: string;
  issues: { level: Issue["level"]; text: string; where?: string }[];
  products: { slug: string; name: string }[];
  library: LibraryImage[];
  revisions: { id: string; action: string; when: string }[];
  listPath: string;
};

type Section = GuideDocument["sections"][number];
const optional = (value: string) => (value === "" ? undefined : value);
const slugOf = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

function Group({ title, children, open = false, count }: { title: string; children: ReactNode; open?: boolean; count?: number }) {
  return (
    <details open={open} className="group/section rounded-3xl border border-line bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 font-serif text-lg font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        {count !== undefined ? <span className="text-sm font-normal text-ink/65">{count}</span> : null}
        <ChevronDown className="ml-auto h-5 w-5 text-ink/65 transition group-open/section:rotate-180" aria-hidden />
      </summary>
      <div className="space-y-4 border-t border-line px-5 py-5">{children}</div>
    </details>
  );
}

function newBlock(type: Block["type"], doc: GuideDocument): Block {
  switch (type) {
    case "text":
      return { type, text: "" };
    case "tip":
      return { type, title: "", text: "" };
    case "list":
      return { type, items: ["", ""] };
    case "image":
      return { type, imageId: Object.keys(doc.images)[0] ?? "" };
    case "place":
      return { type, placeId: doc.places[0]?.id ?? "", heading: "", text: "" };
    case "game":
      return { type, variant: "featured" };
    default:
      return { type };
  }
}

function BlockFields({ block, doc, l, onChange }: { block: Block; doc: GuideDocument; l: AdminLabels; onChange: (block: Block) => void }) {
  const photos = [{ value: "", label: l.noPhoto }, ...Object.keys(doc.images).map((id) => ({ value: id, label: id }))];
  switch (block.type) {
    case "text":
      return <TextInput label={l.text} rows={7} value={block.text} onChange={(text) => onChange({ ...block, text })} />;
    case "tip":
      return (
        <div className="space-y-2">
          <TextInput label={l.sectionTitle} value={block.title} onChange={(title) => onChange({ ...block, title })} />
          <TextInput label={l.text} rows={3} value={block.text} onChange={(text) => onChange({ ...block, text })} />
        </div>
      );
    case "list":
      return (
        <div className="space-y-2">
          <TextInput label={l.items} rows={5} value={block.items.join("\n")} onChange={(value) => onChange({ ...block, items: value.split("\n") })} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={Boolean(block.ordered)} onChange={(event) => onChange({ ...block, ordered: event.target.checked || undefined })} />
            {l.ordered}
          </label>
        </div>
      );
    case "image":
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          <Select label={l.photo} value={block.imageId} options={photos} onChange={(imageId) => onChange({ ...block, imageId })} />
          <TextInput label={l.caption} value={block.caption ?? ""} onChange={(caption) => onChange({ ...block, caption: optional(caption) })} />
        </div>
      );
    case "place":
      return (
        <div className="space-y-3">
          <TextInput label={l.sectionTitle} value={block.heading} onChange={(heading) => onChange({ ...block, heading })} />
          <div className="grid gap-2 sm:grid-cols-2">
            <Select label={l.place} value={block.placeId} options={[{ value: "", label: "–" }, ...doc.places.map((place) => ({ value: place.id, label: place.name || place.id }))]} onChange={(placeId) => onChange({ ...block, placeId })} />
            <Select label={l.photo} value={block.imageId ?? ""} options={photos} onChange={(imageId) => onChange({ ...block, imageId: optional(imageId) })} />
          </div>
          <TextInput label={l.text} rows={5} value={block.text} onChange={(text) => onChange({ ...block, text })} />
          <TextInput label={l.tip} rows={2} value={block.tip ?? ""} onChange={(tip) => onChange({ ...block, tip: optional(tip) })} />
          <p className="text-xs font-semibold text-ink/75">{l.facts}</p>
          <RowsEditor
            l={l}
            rows={block.facts ?? []}
            columns={[
              { key: "label", label: l.label },
              { key: "value", label: l.value },
              { key: "sourceId", label: l.source, options: [{ value: "", label: "–" }, ...doc.sources.map((source) => ({ value: source.id, label: source.id }))] },
            ]}
            blank={() => ({ label: "", value: "" }) as { label: string; value: string; sourceId?: string }}
            onChange={(facts) => onChange({ ...block, facts: facts.length > 0 ? facts : undefined })}
          />
        </div>
      );
    case "game":
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          <Select label={l.variant} value={block.variant} options={GAME_VARIANTS.map((value) => ({ value, label: l.variants[value] }))} onChange={(variant) => onChange({ ...block, variant: variant as (typeof GAME_VARIANTS)[number] })} />
          <TextInput label={l.text} rows={2} value={block.text ?? ""} onChange={(text) => onChange({ ...block, text: optional(text) })} />
        </div>
      );
    default:
      return null;
  }
}

function SectionFields({ section, index, count, doc, l, onChange, onMove, onDelete }: { section: Section; index: number; count: number; doc: GuideDocument; l: AdminLabels; onChange: (section: Section) => void; onMove: (to: number) => void; onDelete: () => void }) {
  const setBlocks = (blocks: Block[]) => onChange({ ...section, blocks });
  return (
    <details className="group/part rounded-2xl border border-line bg-paper">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 truncate font-semibold">
          {index + 1}. {section.heading || "…"}
        </span>
        <RowTools index={index} count={count} l={l} onMove={onMove} onDelete={onDelete} />
        <ChevronDown className="h-4 w-4 text-ink/65 transition group-open/part:rotate-180" aria-hidden />
      </summary>
      <div className="space-y-4 border-t border-line p-4">
        <TextInput label={l.sectionTitle} value={section.heading} onChange={(heading) => onChange({ ...section, heading })} />
        <div className="grid gap-2 sm:grid-cols-2">
          <TextInput label={l.tocLabel} value={section.tocLabel ?? ""} onChange={(tocLabel) => onChange({ ...section, tocLabel: optional(tocLabel) })} />
          <TextInput label={l.anchor} value={section.id} onChange={(id) => onChange({ ...section, id })} />
        </div>
        {section.blocks.map((block, i) => (
          <div key={i} className="rounded-xl border border-line bg-white p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-sea">{l.blocks[block.type]}</p>
              <RowTools index={i} count={section.blocks.length} l={l} onMove={(to) => setBlocks(move(section.blocks, i, to))} onDelete={() => setBlocks(section.blocks.filter((_, n) => n !== i))} />
            </div>
            <BlockFields block={block} doc={doc} l={l} onChange={(next) => setBlocks(section.blocks.map((item, n) => (n === i ? next : item)))} />
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-ink/75">{l.addBlock}:</span>
          {BLOCK_TYPES.map((type) => (
            <button key={type} type="button" className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold hover:border-sea" onClick={() => setBlocks([...section.blocks, newBlock(type, doc)])}>
              {l.blocks[type]}
            </button>
          ))}
        </div>
      </div>
    </details>
  );
}

function PhotoForm({ l, citySlug, onDone }: { l: AdminLabels; citySlug: string; onDone: (image: LibraryImage) => void }) {
  const [info, setInfo] = useState({ ref: "", credit: "", license: "", licenseUrl: "", sourceUrl: "" });
  const [file, setFile] = useState<File | null>(null);
  const [state, setState] = useState<"idle" | "busy" | string>("idle");
  const ready = file && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(info.ref) && info.credit.trim() && info.license.trim();
  const submit = async () => {
    if (!file) return;
    setState("busy");
    try {
      onDone(await uploadPhoto(file, { citySlug, ...info }));
      setInfo({ ref: "", credit: "", license: "", licenseUrl: "", sourceUrl: "" });
      setFile(null);
      setState("idle");
    } catch (error) {
      setState(errorMessage(error, l));
    }
  };
  return (
    <details className="rounded-2xl border border-line bg-paper p-4">
      <summary className="cursor-pointer text-sm font-semibold">{l.upload}</summary>
      <p className="mt-2 text-xs text-ink/65">{l.uploadHelp}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          aria-label={l.photo}
          className={`${INPUT} sm:col-span-2`}
          onChange={(event) => {
            const next = event.target.files?.[0] ?? null;
            setFile(next);
            if (next && !info.ref) setInfo({ ...info, ref: slugOf(next.name.replace(/\.[^.]+$/, "")) });
          }}
        />
        <TextInput label="ID" value={info.ref} onChange={(ref) => setInfo({ ...info, ref })} />
        <TextInput label={l.credit} value={info.credit} onChange={(credit) => setInfo({ ...info, credit })} />
        <TextInput label={l.license} value={info.license} onChange={(license) => setInfo({ ...info, license })} />
        <TextInput label={l.licenseUrl} value={info.licenseUrl} onChange={(licenseUrl) => setInfo({ ...info, licenseUrl })} />
        <TextInput label={l.sourceUrl} value={info.sourceUrl} onChange={(sourceUrl) => setInfo({ ...info, sourceUrl })} className="sm:col-span-2" />
      </div>
      <button type="button" className={`${PRIMARY} mt-3`} disabled={!ready || state === "busy"} onClick={submit}>
        {state === "busy" ? l.saving : l.upload}
      </button>
      {state !== "idle" && state !== "busy" ? <p className="mt-2 text-sm text-stamp">{state}</p> : null}
    </details>
  );
}

function PhotoFields({ doc, l, citySlug, library, set }: { doc: GuideDocument; l: AdminLabels; citySlug: string; library: LibraryImage[]; set: (patch: Partial<GuideDocument>) => void }) {
  const [extra, setExtra] = useState<LibraryImage[]>([]);
  const all = [...library.filter((image) => !extra.some((item) => item.ref === image.ref)), ...extra];
  const add = ({ ref, files, width, height, credit, license, licenseUrl, sourceUrl }: LibraryImage) =>
    set({ images: { ...doc.images, [ref]: { files, width, height, credit, license, licenseUrl, sourceUrl, alt: doc.images[ref]?.alt ?? "" } } });
  const free = all.filter((image) => !doc.images[image.ref]);
  return (
    <>
      <ul className="space-y-3">
        {Object.entries(doc.images).map(([id, image]) => (
          <li key={id} className="flex items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {image.files[0] ? <img src={`/guide-images/${image.files[0].file}`} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" loading="lazy" /> : <span className="h-16 w-24 shrink-0 rounded-lg bg-sand" />}
            <div className="min-w-0 flex-1">
              <TextInput label={`${id} · ${l.alt}`} value={image.alt} onChange={(alt) => set({ images: { ...doc.images, [id]: { ...image, alt } } })} note={`${image.credit} · ${image.license} · ${image.width} px`} />
            </div>
            <button
              type="button"
              className="mt-6 text-xs font-semibold text-stamp hover:underline"
              onClick={() => {
                const { [id]: gone, ...rest } = doc.images;
                void gone;
                set({ images: rest });
              }}
            >
              {l.delete}
            </button>
          </li>
        ))}
      </ul>
      {free.length > 0 ? (
        <Select label={l.addImage} value="" options={[{ value: "", label: "–" }, ...free.map((image) => ({ value: image.ref, label: image.ref }))]} onChange={(ref) => { const image = free.find((item) => item.ref === ref); if (image) add(image); }} />
      ) : null}
      <PhotoForm l={l} citySlug={citySlug} onDone={(image) => { setExtra((list) => [...list, image]); add(image); }} />
    </>
  );
}

function PreviewFrame({ l, path, version }: { l: AdminLabels; path: string; version: string }) {
  const [mode, setMode] = useState<"mobile" | "desktop">("mobile");
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const width = mode === "mobile" ? 390 : 1280;
  const height = 760;
  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    const fit = () => setScale(Math.min(1, node.clientWidth / width));
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(node);
    return () => watcher.disconnect();
  }, [width]);
  const tab = (value: typeof mode, label: string, Icon: typeof Monitor) => (
    <button type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold ${mode === value ? "bg-sea-night text-paper" : "text-ink/75 hover:bg-sand"}`}>
      <Icon className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
  return (
    <div className="rounded-3xl border border-line bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center gap-1">
        {tab("mobile", l.mobile, Smartphone)}
        {tab("desktop", l.desktop, Monitor)}
        <a href={path} target="_blank" rel="noopener" className="ml-auto text-sm font-semibold text-sea underline underline-offset-4">
          {l.openTab}
        </a>
      </div>
      <div ref={holder} className="overflow-hidden rounded-xl bg-sand" style={{ height: mode === "desktop" ? Math.max(360, height * scale) : height }}>
        <iframe key={`${mode}-${version}`} src={path} title={l.preview} className="mx-auto block origin-top-left bg-paper" style={{ width, height, transform: scale < 1 ? `scale(${scale})` : undefined, marginLeft: scale < 1 ? 0 : undefined }} />
      </div>
      <p className="mt-2 text-xs text-ink/65">{l.previewSaved}</p>
    </div>
  );
}

export function GuideEditor(props: EditorProps) {
  const { l, id, live } = props;
  const router = useRouter();
  const [doc, setDoc] = useState(props.initial);
  const [changed, setChanged] = useState(false);
  const [version, setVersion] = useState(props.updatedAt);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ good: boolean; text: string; details?: { path: string; message: string }[] } | null>(null);
  const [json, setJson] = useState("");
  const [linkReport, setLinkReport] = useState<{ checked: number; broken: { url: string; status: number }[] } | null>(null);

  // After a refresh from the server (publish, restore, status) show what is stored now.
  // The date tells whether that is a different text, so a refresh alone never throws away typing.
  const stored = useRef(props.initial);
  useEffect(() => {
    stored.current = props.initial;
  }, [props.initial]);
  useEffect(() => {
    setDoc(stored.current);
    setVersion(props.updatedAt);
    setChanged(false);
  }, [props.updatedAt]);
  useEffect(() => {
    if (!changed) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changed]);

  const set = useCallback((patch: Partial<GuideDocument>) => {
    setDoc((current) => {
      const next = { ...current, ...patch };
      for (const key of Object.keys(next) as (keyof GuideDocument)[]) if (next[key] === undefined) delete next[key];
      return next;
    });
    setChanged(true);
    setMessage(null);
  }, []);

  const run = async (body: Record<string, unknown>, done = l.saved) => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await guideApi<{ updatedAt?: string; checked?: number }>({ id, ...body });
      setMessage({ good: true, text: done });
      router.refresh();
      return result;
    } catch (error) {
      setMessage({ good: false, text: errorMessage(error, l), details: errorDetails(error) });
      return null;
    } finally {
      setBusy(false);
    }
  };
  const save = async () => {
    // Empty list lines are only there while typing.
    const document = { ...doc, sections: doc.sections.map((section) => ({ ...section, blocks: section.blocks.map((block) => (block.type === "list" ? { ...block, items: block.items.map((item) => item.trim()).filter(Boolean) } : block)) })) };
    const result = await run({ action: "save", document, expected: version });
    if (result?.updatedAt) {
      setVersion(result.updatedAt);
      setChanged(false);
    }
  };
  const errors = props.issues.filter((issue) => issue.level === "error").length;
  const canPublish = !changed && errors === 0 && ["approved", "published", "update"].includes(props.status) && (!live || props.dirty);
  const step = (label: string, body: Record<string, unknown>, confirmText?: string, done?: string) => (
    <button type="button" className={BUTTON} disabled={busy || changed} onClick={() => (!confirmText || window.confirm(confirmText)) && run(body, done ?? l.saved)}>
      {label}
    </button>
  );
  const count = (value: string, max: number) => fill(l.chars, { count: [...value].length, max });

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_26rem]">
      <div className="min-w-0 space-y-4">
        <div className="sticky top-[4.5rem] z-20 -mx-2 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-paper/95 px-3 py-2.5 backdrop-blur">
          <button type="button" className={PRIMARY} disabled={busy || !changed} onClick={save}>
            {busy ? l.saving : live ? l.saveChanges : l.save}
          </button>
          {props.status === "draft" ? step(l.sendReview, { action: "status", status: "review" }) : null}
          {props.status === "review" || (live && props.dirty && props.status !== "approved") ? step(l.approve, { action: "status", status: "approved" }) : null}
          {!live && props.status !== "draft" ? step(l.backToDraft, { action: "status", status: "draft" }) : null}
          <button type="button" className={PRIMARY} disabled={busy || !canPublish} title={canPublish ? undefined : l.publishBlocked} onClick={() => window.confirm(fill(l.publishConfirm, { url: props.publicPath })) && run({ action: "publish" }, l.liveDelay)}>
            {live ? l.publishAgain : l.publish}
          </button>
          {live ? step(l.unpublish, { action: "unpublish" }, l.unpublishConfirm, l.liveDelay) : null}
          {live && props.status === "published" ? step(l.markUpdate, { action: "status", status: "update" }) : null}
          {live ? (
            <a href={live.path} target="_blank" rel="noopener" className="px-2 text-sm font-semibold text-sea underline underline-offset-4">
              {l.view}
            </a>
          ) : (
            <button
              type="button"
              className="ml-auto px-2 text-sm font-semibold text-stamp hover:underline"
              disabled={busy}
              onClick={async () => {
                if (!window.confirm(l.removeConfirm)) return;
                setChanged(false);
                if (await run({ action: "delete" })) router.push(props.listPath);
              }}
            >
              {l.remove}
            </button>
          )}
          <p role="status" className={`w-full text-sm ${message && !message.good ? "text-stamp" : "text-ink/70"}`}>
            {message?.text ?? (changed ? l.unsaved : !canPublish && !live ? l.publishBlocked : "")}
          </p>
          {message?.details?.length ? (
            <ul className="w-full list-disc pl-5 text-sm text-stamp">
              {message.details.map((row, i) => (
                <li key={i}>
                  <code>{row.path}</code>: {row.message}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <Group title={l.seo} open>
          <TextInput label={l.slug} value={doc.slug} onChange={(slug) => set({ slug })} />
          <TextInput label={l.metaTitle} value={doc.metaTitle} onChange={(metaTitle) => set({ metaTitle })} note={count(doc.metaTitle, 60)} />
          <TextInput label={l.metaDescription} rows={3} value={doc.metaDescription} onChange={(metaDescription) => set({ metaDescription })} note={count(doc.metaDescription, 155)} />
          <TextInput label={l.ogTitle} value={doc.ogTitle ?? ""} onChange={(value) => set({ ogTitle: optional(value) })} />
          <TextInput label={l.ogDescription} rows={2} value={doc.ogDescription ?? ""} onChange={(value) => set({ ogDescription: optional(value) })} />
        </Group>

        <Group title={l.opening} open>
          <TextInput label={l.heading} value={doc.h1} onChange={(h1) => set({ h1 })} />
          <TextInput label={l.kicker} value={doc.kicker ?? ""} onChange={(kicker) => set({ kicker: optional(kicker) })} />
          <TextInput label={l.intro} rows={5} value={doc.intro} onChange={(intro) => set({ intro })} note={l.formatHelp} />
          <Select label={l.hero} value={doc.heroImageId ?? ""} options={[{ value: "", label: l.noPhoto }, ...Object.keys(doc.images).map((value) => ({ value, label: value }))]} onChange={(value) => set({ heroImageId: optional(value) })} />
          <p className="text-sm font-semibold">{l.summary}</p>
          <RowsEditor l={l} rows={doc.summary} columns={[{ key: "label", label: l.label }, { key: "value", label: l.value }]} blank={() => ({ label: "", value: "" })} onChange={(summary) => set({ summary })} />
        </Group>

        <Group title={l.sections} open count={doc.sections.length}>
          {doc.sections.map((section, i) => (
            <SectionFields
              key={i}
              section={section}
              index={i}
              count={doc.sections.length}
              doc={doc}
              l={l}
              onChange={(next) => set({ sections: doc.sections.map((item, n) => (n === i ? next : item)) })}
              onMove={(to) => set({ sections: move(doc.sections, i, to) })}
              onDelete={() => set({ sections: doc.sections.filter((_, n) => n !== i) })}
            />
          ))}
          <button type="button" className={BUTTON} onClick={() => set({ sections: [...doc.sections, { id: `part-${doc.sections.length + 1}`, heading: "", blocks: [{ type: "text", text: "" }] }] })}>
            <Plus className="h-4 w-4" aria-hidden />
            {l.addSection}
          </button>
        </Group>

        <Group title={l.images} count={Object.keys(doc.images).length}>
          <PhotoFields doc={doc} l={l} citySlug={props.citySlug} library={props.library} set={set} />
        </Group>

        <Group title={l.products} count={doc.products.length}>
          <ul className="space-y-1.5 text-sm">
            {[...doc.products.map((slug) => props.products.find((row) => row.slug === slug) ?? { slug, name: slug }), ...props.products.filter((row) => !doc.products.includes(row.slug))].map((product) => {
              const on = doc.products.indexOf(product.slug);
              return (
                <li key={product.slug} className="flex items-center gap-3">
                  <label className="flex min-h-10 flex-1 items-center gap-2">
                    <input type="checkbox" checked={on >= 0} onChange={(event) => set({ products: event.target.checked ? [...doc.products, product.slug] : doc.products.filter((slug) => slug !== product.slug) })} />
                    {product.name} <code className="text-xs text-ink/65">{product.slug}</code>
                  </label>
                  {on > 0 ? (
                    <button type="button" className="text-xs font-semibold text-sea hover:underline" onClick={() => set({ products: move(doc.products, on, on - 1) })}>
                      {l.up}
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </Group>

        <Group title={l.places} count={doc.places.length}>
          <RowsEditor
            l={l}
            rows={doc.places.map((place) => ({ ...place, lat: String(place.lat), lng: String(place.lng) }))}
            columns={[{ key: "id", label: "ID" }, { key: "name", label: l.label }, { key: "lat", label: l.lat }, { key: "lng", label: l.lng }, { key: "note", label: l.note, wide: true }]}
            blank={() => ({ id: `place-${doc.places.length + 1}`, name: "", lat: "", lng: "" }) as { id: string; name: string; lat: string; lng: string; note?: string }}
            onChange={(rows) => set({ places: rows.map((row) => ({ ...row, lat: coordinate(row.lat), lng: coordinate(row.lng) })) as GuideDocument["places"] })}
          />
          <RouteFields doc={doc} l={l} set={set} />
        </Group>

        <Group title={l.practical} count={doc.practical.length}>
          <RowsEditor l={l} rows={doc.practical} columns={[{ key: "label", label: l.label, wide: true }, { key: "text", label: l.text, rows: 3 }]} blank={() => ({ label: "", text: "" })} onChange={(practical) => set({ practical })} />
        </Group>
        <Group title={l.faqs} count={doc.faqs.length}>
          <RowsEditor l={l} rows={doc.faqs} columns={[{ key: "q", label: l.question, wide: true }, { key: "a", label: l.answer, rows: 3 }]} blank={() => ({ q: "", a: "" })} onChange={(faqs) => set({ faqs })} />
        </Group>
        <Group title={l.related} count={doc.related.length}>
          <RowsEditor l={l} rows={doc.related} columns={[{ key: "label", label: l.text }, { key: "to", label: l.linkTo }]} blank={() => ({ label: "", to: "" })} onChange={(related) => set({ related })} />
        </Group>
        <Group title={l.sources} count={doc.sources.length}>
          <RowsEditor
            l={l}
            rows={doc.sources}
            columns={[{ key: "id", label: "ID" }, { key: "lastVerified", label: l.verified, type: "date" }, { key: "title", label: l.label }, { key: "publisher", label: l.publisher }, { key: "url", label: l.url, wide: true }]}
            blank={() => ({ id: "", title: "", publisher: "", url: "https://", lastVerified: new Date().toISOString().slice(0, 10) })}
            onChange={(sources) => set({ sources })}
          />
          <TextInput label={l.reviewBy} type="date" value={doc.reviewBy} onChange={(reviewBy) => set({ reviewBy })} />
        </Group>
        <Group title={l.overlap}>
          <TextInput label={l.overlapPath} value={doc.overlap?.path ?? ""} onChange={(path) => set({ overlap: path ? { decision: "different-intent", note: "", ...doc.overlap, path } : undefined })} />
          {doc.overlap ? (
            <>
              <Select label={l.overlapDecision} value={doc.overlap.decision} options={[{ value: "different-intent", label: l.overlapDifferent }, { value: "redirect-existing", label: l.overlapRedirect }]} onChange={(decision) => set({ overlap: { ...doc.overlap!, decision: decision as "different-intent" } })} />
              <TextInput label={l.overlapNote} rows={2} value={doc.overlap.note} onChange={(note) => set({ overlap: { ...doc.overlap!, note } })} />
            </>
          ) : (
            <p className="text-sm text-ink/70">{l.overlapNone}</p>
          )}
        </Group>
        <Group title={l.advanced}>
          <textarea aria-label={l.advanced} rows={16} className={`${INPUT} font-mono text-xs`} value={json || JSON.stringify(doc, null, 2)} onChange={(event) => setJson(event.target.value)} />
          <button
            type="button"
            className={BUTTON}
            disabled={!json}
            onClick={() => {
              try {
                const next = JSON.parse(json) as GuideDocument;
                if (!Array.isArray(next.sections) || !Array.isArray(next.summary)) throw new Error("sections and summary are lists");
                set({ ...props.initial, ...next });
                setJson("");
              } catch (error) {
                setMessage({ good: false, text: `JSON: ${error instanceof Error ? error.message : ""}` });
              }
            }}
          >
            {l.applyJson}
          </button>
        </Group>
      </div>

      <div className="space-y-4 xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:self-start xl:overflow-y-auto">
        <PreviewFrame l={l} path={props.previewPath} version={props.updatedAt} />
        <section className="rounded-3xl border border-line bg-white p-5">
          <h2 className="font-serif text-lg font-semibold">
            {l.quality} <span className="text-sm font-normal text-ink/65">{errors} {l.errors}</span>
          </h2>
          {props.issues.length === 0 ? <p className="mt-2 text-sm text-ink/70">{l.qualityOk}</p> : null}
          <IssueList issues={props.issues} l={l} />
          <div className="mt-4 flex flex-wrap gap-2">
            {step(l.recheck, { action: "recheck" })}
            <button type="button" className={BUTTON} disabled={busy} onClick={async () => setLinkReport((await run({ action: "links" }, "")) as typeof linkReport)}>
              <RefreshCw className="h-4 w-4" aria-hidden />
              {l.checkLinks}
            </button>
          </div>
          {linkReport ? (
            <div className="mt-3 text-sm">
              {linkReport.broken.length === 0 ? (
                <p>{fill(l.linksOk, { count: linkReport.checked })}</p>
              ) : (
                <>
                  <p>{l.linksBroken}</p>
                  <ul className="mt-1 list-disc pl-5">
                    {linkReport.broken.map((row) => (
                      <li key={row.url} className="break-all">
                        {row.url} ({row.status || "–"})
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ) : null}
        </section>
        <section className="rounded-3xl border border-line bg-white p-5">
          <h2 className="font-serif text-lg font-semibold">{l.history}</h2>
          <ul className="mt-2 divide-y divide-line/70 text-sm">
            {props.revisions.map((row, i) => (
              <li key={row.id} className="flex items-center justify-between gap-3 py-2">
                <span>
                  {row.when} · {l.action[row.action] ?? row.action}
                </span>
                {i > 0 ? (
                  <button type="button" className="font-semibold text-sea hover:underline" disabled={busy} onClick={() => window.confirm(l.restoreConfirm) && run({ action: "restore", revisionId: row.id })}>
                    {l.restore}
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/** Keeps half-typed text such as "51." until it is a number; the server refuses anything else. */
function coordinate(value: string): number | string {
  const clean = value.trim().replace(",", ".");
  return clean !== "" && String(Number(clean)) === clean ? Number(clean) : value;
}

function RouteFields({ doc, l, set }: { doc: GuideDocument; l: AdminLabels; set: (patch: Partial<GuideDocument>) => void }) {
  const [stops, setStops] = useState((doc.route?.placeIds ?? []).join(", "));
  return (
    <>
      <TextInput
        label={l.routeStops}
        rows={2}
        value={stops}
        onChange={(value) => {
          setStops(value);
          const placeIds = value.split(",").map((item) => item.trim()).filter(Boolean);
          set({ route: placeIds.length > 0 ? { ...doc.route, placeIds } : undefined });
        }}
      />
      {doc.route ? <TextInput label={l.routeText} rows={3} value={doc.route.text ?? ""} onChange={(text) => set({ route: { placeIds: doc.route!.placeIds, ...(text ? { text } : {}) } })} /> : null}
    </>
  );
}

export function IssueList({ issues, l }: { issues: EditorProps["issues"]; l: AdminLabels }) {
  const tone = { error: "bg-stamp/15 text-stamp", warning: "bg-brass/30 text-ink", info: "bg-ink/5 text-ink/70" };
  const order = { error: 0, warning: 1, info: 2 };
  return (
    <ul className="mt-3 space-y-2 text-sm leading-6">
      {[...issues].sort((a, b) => order[a.level] - order[b.level]).map((issue, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${tone[issue.level]}`}>{l.level[issue.level]}</span>
          <span>
            {issue.text}
            {issue.where ? <code className="ml-1 text-xs text-ink/65">{issue.where}</code> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
