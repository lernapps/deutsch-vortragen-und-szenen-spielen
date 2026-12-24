// Plakat, neu für E09 (lernapps/apps#1484). Ein gezeichnetes Plakat mit null bis zwei Mängeln; das Kind kreuzt an, was
// beim Lesen aus drei Metern stört, oder „Nichts stört“. Antwort: die angekreuzten Mängel.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const MAENGEL = ["ueberschrift", "schrift", "textmenge", "bild", "ordnung"] as const;
export type Mangel = (typeof MAENGEL)[number];

export interface Thema {
  /** @verbatim */
  id: string;
  titel: string;
  stichwoerter: string[];
  saetze: string;
  bild: string;
  bildBeschreibung: string;
  fremdbild: string;
  fremdBeschreibung: string;
}

export interface Texte {
  aufgabe: string;
  plakat: string;
  optionen: Record<Mangel | "nichts", string>;
  /** Rückmeldung je Mangel, den das Kind übersehen hat. */
  uebersehen: Record<Mangel, string>;
  /** Rückmeldung je Mangel, der gar nicht da ist. */
  zuviel: Record<Mangel, string>;
  /** Rückmeldung, wenn „Nichts stört“ zusammen mit einem Mangel angekreuzt ist. */
  widerspruch: string;
  /** Die Lösung, mit {maengel}. */
  loesung: string;
  unbeantwortet: string;
}

export interface Props {
  themen: Thema[];
  texte: Texte;
}

export interface Task {
  thema: string;
  maengel: Mangel[];
}

export type Answer = (Mangel | "nichts")[];

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const thema = props.themen[Math.floor(next() * props.themen.length)] as Thema;
  // Null, ein oder zwei Mängel; ein fehlender ist so häufig wie zwei.
  const anzahl = Math.floor(next() * 4);
  const n = anzahl === 3 ? 2 : anzahl;
  const maengel = mischen([...MAENGEL], next).slice(0, n);
  return { thema: thema.id, maengel: MAENGEL.filter((m) => maengel.includes(m)) };
}

export const solution = (task: Task): Answer => (task.maengel.length === 0 ? ["nichts"] : [...task.maengel]);

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!Array.isArray(answer)) return false;
  const soll = solution(task);
  return answer.length === soll.length && soll.every((m) => answer.includes(m));
}

export const wrong = (task: Task): Answer => (task.maengel.length === 0 ? ["schrift"] : ["nichts"]);

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!Array.isArray(answer) || check(task, answer)) return undefined;
  if (answer.includes("nichts") && answer.length > 1) return props.texte.widerspruch;
  const zuviel = MAENGEL.find((m) => answer.includes(m) && !task.maengel.includes(m));
  if (zuviel !== undefined) return props.texte.zuviel[zuviel];
  const fehlt = task.maengel.find((m) => !answer.includes(m));
  return fehlt === undefined ? undefined : props.texte.uebersehen[fehlt];
}

export const unanswered = (props: Props, _lang?: string): string => props.texte.unbeantwortet;

export function themaVon(props: Props, id: string): Thema | undefined {
  return props.themen.find((t) => t.id === id);
}

/** Das Plakat in Worten, für die Tutor-Seite. */
export function inWorten(task: Task, props: Props): string {
  const t = themaVon(props, task.thema) as Thema;
  const hat = (m: Mangel) => task.maengel.includes(m);
  return [
    hat("ueberschrift") ? "Ohne Überschrift." : `Überschrift: ${t.titel}.`,
    hat("schrift") ? "Sehr kleine Schrift." : "Große Schrift.",
    hat("textmenge") ? `Langer Text: ${t.saetze}` : `Stichwörter: ${t.stichwoerter.join(", ")}.`,
    `Bild: ${hat("bild") ? t.fremdBeschreibung : t.bildBeschreibung}.`,
    hat("ordnung") ? "Die Teile liegen schief und durcheinander." : "Die Teile stehen ordentlich untereinander.",
  ].join(" ");
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [
      props.texte.aufgabe,
      "",
      inWorten(task, props),
      "",
      ...[...MAENGEL, "nichts" as const].map((m) => `- ${props.texte.optionen[m]}`),
    ].join("\n"),
    solution: fuellen(props.texte.loesung, {
      maengel: solution(task)
        .map((m) => props.texte.optionen[m])
        .join("; "),
    }),
  };
}

export const about = {
  task: "Plakat prüfen: Das Kind sieht ein Plakat für einen Kurzvortrag und kreuzt an, was aus drei Metern beim Lesen stört (Überschrift fehlt, Schrift zu klein, zu viel Text, Bild passt nicht, durcheinander) oder „Nichts stört“.",
  answer: "Die angekreuzten Punkte.",
  correct: "Genau die Mängel des Plakats; ein Plakat ohne Mangel braucht „Nichts stört“.",
  mistakes: ["Ein gutes Plakat bemängelt.", "Nur den auffälligsten Mangel angekreuzt und den zweiten übersehen."],
};
