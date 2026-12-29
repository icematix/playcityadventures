"use client";

import { strToU8, zip } from "fflate";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { fill } from "../labels";
import { packageProblems, parsePackage, splitPackage } from "../package-build";
import type { ImportPlan, PlannedChange } from "../import-store";
import type { GuidePackage, Problem } from "../schema";
import { openZip, PackageFileError, parseJsonFile, ZIP_LIMITS } from "../zip";
import { errorDetails, errorMessage, guideApi, uploadPhoto } from "./client";
import { IssueList } from "./editor";
import { BUTTON, INPUT, PRIMARY } from "./fields";
import { issueText, type AdminLabels } from "./labels";

type Context = { cityExists: boolean; products: { id: string; slug: string; sku: string; citySlug: string }[]; images: string[] };
type Loaded = { filename: string; pkg: GuidePackage; images: Map<string, Uint8Array>; ignored: string[]; changes: PlannedChange[] };
type Done = { key: string; locale: string; slug: string; id: string; action: "created" | "updated" | "skipped" | "same" };

const nameOf = (row: { key: string; locale: string }) => `${row.key}/${row.locale}`;

export function Importer({ l, locale }: { l: AdminLabels; locale: string }) {
  const router = useRouter();
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [overwrite, setOverwrite] = useState<string[]>([]);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState<Done[] | null>(null);

  const read = async (file: File) => {
    setLoaded(null);
    setProblems([]);
    setOverwrite([]);
    setDone(null);
    setMessage("");
    setBusy(l.saving);
    try {
      if (file.size > ZIP_LIMITS.zipBytes) throw new PackageFileError("The file is larger than 60 MB.");
      const opened = /\.json$/i.test(file.name) ? { json: parseJsonFile(await file.text()), images: new Map<string, Uint8Array>(), ignored: [] } : await openZip(new Uint8Array(await file.arrayBuffer()));
      const parsed = parsePackage(opened.json);
      if (!parsed.data) return setProblems(parsed.problems);
      const pkg = parsed.data;
      const context = await guideApi<Context>({ action: "import-context", citySlug: pkg.citySlug });
      const inZip = pkg.images.filter((image) => image.file && opened.images.has(image.file)).map((image) => image.id);
      const found: Problem[] = context.cityExists ? [] : [{ path: "citySlug", message: `"${pkg.citySlug}" does not exist in the shop` }];
      for (const image of pkg.images) if (image.file && !opened.images.has(image.file) && !context.images.includes(image.id)) found.push({ path: `images.${image.id}`, message: `${image.file} is not in the ZIP` });
      found.push(...packageProblems(pkg, new Set([...context.images, ...inZip]), context.products));
      if (found.length > 0) return setProblems(found);
      const parts = splitPackage(pkg);
      const together = parts.map(({ key, locale: language, slug }) => ({ key, locale: language, slug }));
      const changes: PlannedChange[] = [];
      for (const [i, part] of parts.entries()) {
        setBusy(fill(l.progress, { done: i + 1, total: parts.length }));
        const plan = await guideApi<ImportPlan>({ action: "import-plan", package: part.pkg, uploaded: inZip, together });
        found.push(...plan.problems);
        changes.push(...plan.changes);
      }
      if (found.length > 0) return setProblems(found);
      setLoaded({ filename: file.name, pkg, images: opened.images, ignored: opened.ignored, changes });
    } catch (error) {
      setMessage(error instanceof PackageFileError ? error.message : errorMessage(error, l));
      setProblems(errorDetails(error));
    } finally {
      setBusy("");
    }
  };

  const apply = async () => {
    if (!loaded) return;
    setMessage("");
    const results: Done[] = [];
    try {
      const wanted = new Set(loaded.changes.filter((row) => row.action === "create" || overwrite.includes(nameOf(row))).map(nameOf));
      const parts = splitPackage(loaded.pkg).filter((part) => wanted.has(nameOf(part)));
      const refs = new Set(parts.flatMap((part) => part.pkg.images.map((image) => image.id)));
      const photos = loaded.pkg.images.filter((image) => refs.has(image.id) && image.file && loaded.images.has(image.file));
      for (const [i, image] of photos.entries()) {
        setBusy(fill(l.importingImages, { done: i + 1, total: photos.length }));
        await uploadPhoto(new Blob([loaded.images.get(image.file!)! as BlobPart]), { citySlug: loaded.pkg.citySlug, ref: image.id, credit: image.credit, license: image.license, licenseUrl: image.licenseUrl ?? "", sourceUrl: image.sourceUrl ?? "" });
      }
      let importId: string | undefined;
      for (const [i, part] of parts.entries()) {
        setBusy(fill(l.progress, { done: i + 1, total: parts.length }));
        const result: { importId: string; done: Done[] } = await guideApi({ action: "import-apply", package: part.pkg, overwrite, filename: loaded.filename, importId });
        importId = result.importId;
        results.push(...result.done);
      }
      // Now that they all exist, the links between the guides can be judged.
      for (const row of results) if (row.action !== "skipped") await guideApi({ action: "recheck", id: row.id });
      setLoaded(null);
    } catch (error) {
      setMessage(errorMessage(error, l));
      setProblems(errorDetails(error));
    } finally {
      setDone(results.length > 0 ? results : null);
      setBusy("");
      router.refresh();
    }
  };

  const todo = loaded?.changes.filter((row) => row.action === "create" || overwrite.includes(nameOf(row))).length ?? 0;
  return (
    <div className="space-y-5">
      <p className="max-w-2xl text-sm leading-6 text-ink/75">{l.importText}</p>
      <input
        type="file"
        accept=".json,.zip,application/json,application/zip"
        aria-label={l.chooseFile}
        className={`${INPUT} max-w-lg`}
        disabled={busy !== ""}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void read(file);
        }}
      />
      <p role="status" className="text-sm text-ink/75">
        {busy || message}
      </p>
      {problems.length > 0 ? (
        <div className="rounded-2xl border border-stamp/40 bg-stamp/5 p-4 text-sm">
          <p className="font-semibold text-stamp">{l.problems}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {problems.map((row, i) => (
              <li key={i}>
                <code>{row.path}</code>: {row.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {loaded ? (
        <div>
          <h3 className="font-serif text-lg font-semibold">
            {l.changes}: {loaded.pkg.packageId}
          </h3>
          {loaded.ignored.length > 0 ? (
            <p className="mt-1 text-sm text-ink/70">
              {l.ignored}: {loaded.ignored.join(", ")}
            </p>
          ) : null}
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {loaded.changes.map((row) => (
              <li key={nameOf(row)} className="py-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-semibold">{row.title}</span>
                  <code className="text-xs text-ink/65">
                    {row.locale}/{row.slug}
                  </code>
                  <span className="text-sm text-ink/75">{l.change[row.action]}</span>
                  {row.action === "update" ? (
                    <label className="flex items-center gap-2 text-sm font-semibold">
                      <input type="checkbox" checked={overwrite.includes(nameOf(row))} onChange={(event) => setOverwrite(event.target.checked ? [...overwrite, nameOf(row)] : overwrite.filter((name) => name !== nameOf(row)))} />
                      {l.overwrite}
                    </label>
                  ) : null}
                </div>
                {row.action === "update" ? (
                  <p className="mt-1 text-sm text-ink/70">
                    {fill(l.changedFields, { fields: row.changed.join(", ") })}
                    {row.editedByHand ? ` · ${l.editedByHand}` : ""}
                    {row.published ? ` · ${l.onlineStays}` : ""}
                  </p>
                ) : null}
                {row.issues.length > 0 ? (
                  <details className="mt-1 text-sm">
                    <summary className="cursor-pointer py-1 text-ink/75">
                      {l.quality}: {row.errors} {l.errors}, {row.warnings} {l.warnings}
                    </summary>
                    <IssueList l={l} issues={row.issues.map((issue) => ({ level: issue.level, where: issue.where, text: issueText(locale, issue.code, issue.values) }))} />
                  </details>
                ) : null}
              </li>
            ))}
          </ul>
          <button type="button" className={`${PRIMARY} mt-4`} disabled={todo === 0 || busy !== ""} onClick={apply}>
            {l.importButton} ({todo})
          </button>
        </div>
      ) : null}
      {done ? (
        <div className="rounded-2xl border border-line bg-white p-4 text-sm">
          <p className="font-semibold">{l.imported}</p>
          <ul className="mt-2 space-y-1">
            {done.map((row) => (
              <li key={row.id}>
                <a href={`/${locale}/admin/guides/pages/${row.id}`} className="font-semibold text-sea underline underline-offset-4">
                  {row.locale}/{row.slug}
                </a>{" "}
                {l.importDone[row.action]}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function RollbackButton({ l, importId }: { l: AdminLabels; importId: string }) {
  const router = useRouter();
  const [state, setState] = useState("");
  return (
    <span className="text-sm">
      <button
        type="button"
        className="font-semibold text-stamp hover:underline"
        disabled={state !== ""}
        onClick={async () => {
          if (!window.confirm(l.rollbackConfirm)) return;
          setState(l.saving);
          try {
            const result = await guideApi<{ removed: number; restored: number; kept: string[] }>({ action: "import-rollback", importId });
            setState(fill(l.rollbackResult, { removed: result.removed, restored: result.restored, kept: result.kept.length }));
            router.refresh();
          } catch (error) {
            setState(errorMessage(error, l));
          }
        }}
      >
        {l.rollback}
      </button>
      {state ? <span role="status" className="ml-2 text-ink/70">{state}</span> : null}
    </span>
  );
}

export function ExportButton({ l, cities }: { l: AdminLabels; cities: { slug: string; name: string }[] }) {
  const [city, setCity] = useState(cities[0]?.slug ?? "");
  const [state, setState] = useState("");
  const run = async () => {
    setState(l.saving);
    try {
      const response = await fetch(`/api/admin/guides/export?city=${encodeURIComponent(city)}`);
      if (!response.ok) throw new Error(String(response.status));
      const { pkg, files } = (await response.json()) as { pkg: GuidePackage; files: { path: string; file: string }[] };
      const content: Record<string, Uint8Array | [Uint8Array, { level: 0 }]> = { [`${pkg.packageId}.json`]: strToU8(JSON.stringify(pkg, null, 2)) };
      for (const { path, file } of files) {
        const image = await fetch(`/guide-images/${file}`);
        if (!image.ok) throw new Error(file);
        content[path] = [new Uint8Array(await image.arrayBuffer()), { level: 0 }];
      }
      const data = await new Promise<Uint8Array>((resolve, reject) => zip(content, (error, result) => (error ? reject(error) : resolve(result))));
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([data as BlobPart], { type: "application/zip" }));
      link.download = `${pkg.packageId}.zip`;
      link.click();
      URL.revokeObjectURL(link.href);
      setState("");
    } catch {
      setState(l.failed);
    }
  };
  if (cities.length === 0) return <p className="text-sm text-ink/70">{l.empty}</p>;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select aria-label={l.city} value={city} onChange={(event) => setCity(event.target.value)} className={`${INPUT} max-w-56`}>
        {cities.map((row) => (
          <option key={row.slug} value={row.slug}>
            {row.name}
          </option>
        ))}
      </select>
      <button type="button" className={BUTTON} onClick={run} disabled={state === l.saving}>
        {l.exportButton}
      </button>
      <span role="status" className="text-sm text-ink/70">
        {state}
      </span>
    </div>
  );
}
