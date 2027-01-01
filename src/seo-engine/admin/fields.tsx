"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useId, type ReactNode } from "react";
import type { AdminLabels } from "./labels";

export const INPUT = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-sea focus:ring-2 focus:ring-sea/20";
export const BUTTON = "inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:border-sea disabled:opacity-50";
export const PRIMARY = "inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-sea px-5 text-sm font-semibold text-paper transition hover:bg-sea-deep disabled:opacity-50";

export function Field({ label, note, children, className = "" }: { label: string; note?: ReactNode; children: (id: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-xs font-semibold text-ink/75">
        {label}
      </label>
      {children(id)}
      {note ? <p className="mt-1 text-xs text-ink/65">{note}</p> : null}
    </div>
  );
}

export function TextInput({ label, value, onChange, note, rows, className, type = "text" }: { label: string; value: string; onChange: (value: string) => void; note?: ReactNode; rows?: number; className?: string; type?: string }) {
  return (
    <Field label={label} note={note} className={className}>
      {(id) =>
        rows ? (
          <textarea id={id} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} className={`${INPUT} leading-6`} />
        ) : (
          <input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} className={INPUT} />
        )
      }
    </Field>
  );
}

export function Select({ label, value, onChange, options, className }: { label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string }[]; className?: string }) {
  return (
    <Field label={label} className={className}>
      {(id) => (
        <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={INPUT}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

export function RowTools({ index, count, l, onMove, onDelete }: { index: number; count: number; l: AdminLabels; onMove: (to: number) => void; onDelete: () => void }) {
  const cls = "grid h-9 w-9 place-items-center rounded-full text-ink/65 transition hover:bg-sand hover:text-ink disabled:opacity-30";
  return (
    <div className="flex shrink-0">
      <button type="button" className={cls} aria-label={l.up} title={l.up} disabled={index === 0} onClick={() => onMove(index - 1)}>
        <ArrowUp className="h-4 w-4" aria-hidden />
      </button>
      <button type="button" className={cls} aria-label={l.down} title={l.down} disabled={index === count - 1} onClick={() => onMove(index + 1)}>
        <ArrowDown className="h-4 w-4" aria-hidden />
      </button>
      <button type="button" className={`${cls} hover:text-stamp`} aria-label={l.delete} title={l.delete} onClick={onDelete}>
        <Trash2 className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}

export type Column<T> = { key: keyof T & string; label: string; rows?: number; type?: string; options?: { value: string; label: string }[]; wide?: boolean };

/** A list of small records, one row each, that can be reordered. */
export function RowsEditor<T extends object>({ rows, columns, onChange, blank, l }: { rows: T[]; columns: Column<T>[]; onChange: (rows: T[]) => void; blank: () => T; l: AdminLabels }) {
  const set = (index: number, key: string, value: string) =>
    onChange(rows.map((row, i) => {
      if (i !== index) return row;
      const next = { ...row, [key]: value } as Record<string, unknown>;
      // An empty optional field is left out, as in an import file.
      if (value === "" && !(key in blank())) delete next[key];
      return next as T;
    }));
  return (
    <div className="space-y-3">
      {rows.map((row, index) => (
        <div key={index} className="flex items-start gap-2 border-b border-line/70 pb-3">
          <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
            {columns.map((column) => {
              const value = String((row as Record<string, unknown>)[column.key] ?? "");
              return column.options ? (
                <Select key={column.key} label={column.label} value={value} onChange={(next) => set(index, column.key, next)} options={column.options} />
              ) : (
                <TextInput key={column.key} label={column.label} value={value} rows={column.rows} type={column.type} onChange={(next) => set(index, column.key, next)} className={column.wide || column.rows ? "sm:col-span-2" : ""} />
              );
            })}
          </div>
          <RowTools index={index} count={rows.length} l={l} onMove={(to) => onChange(move(rows, index, to))} onDelete={() => onChange(rows.filter((_, i) => i !== index))} />
        </div>
      ))}
      <button type="button" className={BUTTON} onClick={() => onChange([...rows, blank()])}>
        <Plus className="h-4 w-4" aria-hidden />
        {l.add}
      </button>
    </div>
  );
}
