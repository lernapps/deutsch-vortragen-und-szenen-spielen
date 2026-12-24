// Sprechpartitur, Modus stellen (E09): Ein kurzer Text in Abschnitten; je Abschnitt wählt das Kind, wie man ihn liest
// (lauter, leiser, schneller, langsamer oder wie sonst). Jede Lesart, die der Text trägt, gilt. Antwort: je Abschnitt
// eine Lesart.

import { fuellen, zufall } from "./Zufall.ts";

export const ARTEN = ["normal", "lauter", "leiser", "schneller", "langsamer"] as const;
export type Art = (typeof ARTEN)[number];

export interface Stellentext {
  /** @verbatim */
  id: string;
  titel: string;
  abschnitte: { text: string; richtig: string[]; grund: string }[];
}

export interface StellenTexte {
  aufgabeStellen: string;
  abschnitt: string;
  normal: string;
  lauter: string;
  leiser: string;
  schneller: string;
  langsamer: string;
  /** Rückmeldung, mit {satz}, {grund}. */
  falschStelle: string;
  loesungStellen: string;
  unbeantwortetStellen: string;
}

export interface StellenTask {
  modus: "stellen";
  text: string;
  titel: string;
  abschnitte: { text: string; richtig: string[]; grund: string }[];
}

export type StellenAnswer = string[];

export function generateStellen(seed: number, texte: Stellentext[]): StellenTask {
  const next = zufall(seed);
  const t = texte[Math.floor(next() * texte.length)] as Stellentext;
  return { modus: "stellen", text: t.id, titel: t.titel, abschnitte: t.abschnitte };
}

export function checkStellen(task: StellenTask, answer: StellenAnswer | undefined): boolean {
  if (!Array.isArray(answer) || answer.length !== task.abschnitte.length) return false;
  return task.abschnitte.every((a, i) => a.richtig.includes(answer[i] ?? ""));
}

export const solutionStellen = (task: StellenTask): StellenAnswer =>
  task.abschnitte.map((a) => a.richtig[0] ?? "normal");

export const wrongStellen = (task: StellenTask): StellenAnswer =>
  task.abschnitte.map((a) => ARTEN.find((x) => !a.richtig.includes(x)) ?? "normal");

export function reasonStellen(
  task: StellenTask,
  answer: StellenAnswer | undefined,
  t: StellenTexte,
): string | undefined {
  if (!Array.isArray(answer)) return undefined;
  const i = task.abschnitte.findIndex((a, j) => !a.richtig.includes(answer[j] ?? ""));
  const a = task.abschnitte[i];
  return a ? fuellen(t.falschStelle, { satz: a.text.replaceAll(" / ", " "), grund: a.grund }) : undefined;
}
