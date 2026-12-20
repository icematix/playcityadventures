"use client";

import { useState } from "react";
import type { SampleClue } from "@/content/sample-clue";
import { sampleClueAnswer } from "@/content/sample-clue";

export function SampleClueWidget({
  clue,
  labels,
}: {
  clue: SampleClue;
  labels: {
    tryRiddle: string;
    hint: string;
    hideHint: string;
    reveal: string;
    hideAnswer: string;
    codeLetter: string;
    pick: string;
  };
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const answer = sampleClueAnswer(clue);

  return (
    <div className="rounded-[1.75rem] border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stamp">{labels.tryRiddle}</p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-sea">{clue.checkpoint}</p>
      <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-sea-night">{clue.title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink/75">{clue.story}</p>
      <p className="mt-4 font-serif text-lg font-semibold text-sea-night">{clue.question}</p>
      <p className="mt-1 text-sm text-ink/65">{labels.pick}</p>

      <fieldset className="mt-4 grid gap-2 sm:grid-cols-2">
        <legend className="sr-only">{clue.question}</legend>
        {clue.options.map((option) => {
          const selected = picked === option.id;
          const correct = revealed && option.id === clue.answerId;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setPicked(option.id)}
              aria-pressed={selected}
              className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-left transition ${
                correct
                  ? "border-sea bg-foam"
                  : selected
                    ? "border-sea/40 bg-sand"
                    : "border-line bg-paper hover:border-sea/30"
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sea text-sm font-bold text-paper">
                {option.id}
              </span>
              <span className="min-w-0 flex-1 text-sm font-medium text-ink">{option.label}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brass/80 text-sm font-bold text-sea-night">
                {option.letter}
              </span>
            </button>
          );
        })}
      </fieldset>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setHintOpen((open) => !open)}
          aria-expanded={hintOpen}
          className="inline-flex h-10 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold text-sea transition hover:bg-foam"
        >
          {hintOpen ? labels.hideHint : labels.hint}
        </button>
        <button
          type="button"
          onClick={() => setRevealed((open) => !open)}
          aria-expanded={revealed}
          className="inline-flex h-10 items-center rounded-full bg-sea px-4 text-sm font-semibold text-paper transition hover:bg-sea-deep"
        >
          {revealed ? labels.hideAnswer : labels.reveal}
        </button>
      </div>

      {hintOpen ? (
        <p className="mt-4 rounded-2xl bg-sand px-4 py-3 text-sm leading-6 text-ink/80" role="status">
          {clue.hint}
        </p>
      ) : null}

      {revealed ? (
        <p className="mt-3 rounded-2xl bg-foam px-4 py-3 text-sm leading-6 text-sea-night" role="status">
          <span className="font-semibold">
            {answer.id} — {answer.label}.
          </span>{" "}
          {labels.codeLetter.replace("{letter}", answer.letter)} {clue.instruction}
        </p>
      ) : null}
    </div>
  );
}
