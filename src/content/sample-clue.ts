import type { Locale } from "@/lib/locales";

export type SampleClueOption = {
  id: "A" | "B" | "C" | "D";
  label: string;
  letter: string;
};

export type SampleClue = {
  citySlug: "bruges";
  kind: "kids";
  checkpoint: string;
  title: string;
  story: string;
  question: string;
  hint: string;
  instruction: string;
  options: SampleClueOption[];
  /** Matching piece on the sample page: the pump is crowned with a tall pointed pillar. */
  answerId: "C";
};

/**
 * Free sample riddle from The Secret of the Golden Dragon (Bruges kids),
 * checkpoint 4. Copy is transcribed from public/samples/bruges-kids-<lang>.pdf
 * and the matching preview page. The answer is the printed option that matches
 * the pump on the Vismarkt (a tall pointed pillar / obelisk).
 */
export const SAMPLE_CLUES: Record<Locale, SampleClue> = {
  en: {
    citySlug: "bruges",
    kind: "kids",
    checkpoint: "Checkpoint 4 of 12 · Vismarkt",
    title: "The Fish Market Pump",
    story: "“Sniff, sniff… fish!” sighs Glinster. “The old pump has lost its hat. Which piece fits on top?”",
    question: "Which piece fits on top of the pump?",
    hint: "Look at the very top of the pump.",
    instruction: "Circle the piece that fits. Its letter is your code letter.",
    options: [
      { id: "A", label: "a statue", letter: "R" },
      { id: "B", label: "a ball", letter: "G" },
      { id: "C", label: "a tall pointed pillar", letter: "T" },
      { id: "D", label: "an onion dome", letter: "L" },
    ],
    answerId: "C",
  },
  nl: {
    citySlug: "bruges",
    kind: "kids",
    checkpoint: "Checkpoint 4 van 12 · Vismarkt",
    title: "De pomp op de Vismarkt",
    story: "‘Snuif, snuif… vis!’ zucht Glinster. ‘De oude pomp is zijn hoed kwijt. Welk stuk past erbovenop?’",
    question: "Welk stuk past boven op de pomp?",
    hint: "Kijk naar de bovenkant van de pomp.",
    instruction: "Omcirkel het stuk dat past. De letter ervan is je codeletter.",
    options: [
      { id: "A", label: "een beeld", letter: "R" },
      { id: "B", label: "een bol", letter: "G" },
      { id: "C", label: "een hoge puntige zuil", letter: "N" },
      { id: "D", label: "een uienkoepel", letter: "L" },
    ],
    answerId: "C",
  },
  fr: {
    citySlug: "bruges",
    kind: "kids",
    checkpoint: "Étape 4 sur 12 · Vismarkt",
    title: "La pompe du marché aux poissons",
    story: "« Snif, snif… du poisson ! » soupire Glinster. « La vieille pompe a perdu son chapeau. Quelle pièce va tout en haut ? »",
    question: "Quelle pièce va au sommet de la pompe ?",
    hint: "Regarde tout en haut de la pompe.",
    instruction: "Entoure la pièce qui va. Sa lettre est ta lettre-code.",
    options: [
      { id: "A", label: "une statue", letter: "R" },
      { id: "B", label: "une boule", letter: "G" },
      { id: "C", label: "une haute colonne pointue", letter: "S" },
      { id: "D", label: "un bulbe", letter: "L" },
    ],
    answerId: "C",
  },
  de: {
    citySlug: "bruges",
    kind: "kids",
    checkpoint: "Station 4 von 12 · Vismarkt",
    title: "Die Pumpe am Fischmarkt",
    story: "„Schnupper, schnupper… Fisch!“, seufzt Glinster. „Die alte Pumpe hat ihren Hut verloren. Welches Teil passt obendrauf?“",
    question: "Welches Teil passt oben auf die Pumpe?",
    hint: "Schau ganz oben auf die Pumpe.",
    instruction: "Kreis das passende Teil ein. Sein Buchstabe ist dein Codebuchstabe.",
    options: [
      { id: "A", label: "eine Statue", letter: "R" },
      { id: "B", label: "eine Kugel", letter: "G" },
      { id: "C", label: "eine hohe, spitze Säule", letter: "W" },
      { id: "D", label: "eine Zwiebelkuppel", letter: "L" },
    ],
    answerId: "C",
  },
};

export function sampleClue(locale: string): SampleClue {
  return SAMPLE_CLUES[(locale as Locale) in SAMPLE_CLUES ? (locale as Locale) : "en"];
}

export function sampleClueAnswer(clue: SampleClue): SampleClueOption {
  return clue.options.find((option) => option.id === clue.answerId) ?? clue.options[2];
}
