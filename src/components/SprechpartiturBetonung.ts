// Sprechpartitur, neu für E09 (lernapps/apps#1484), kein gemeinsames Konzept. Modus betonung: ein Satz aus den Daten (Satzbau Subjekt, hat, Zeit, Objekt, Partizip) und das Wort, das betont wird.
// - stufe frage: Jemand stellt eine W-Frage; betont wird das Wort, das die Antwort trägt.
// - stufe widerspruch: Jemand behauptet etwas Falsches; betont wird das Wort, das es richtigstellt.
// Antwort: der Index des Wortes.

import { fuellen, zufall } from "./Zufall.ts";

export interface Satz {
  /** @verbatim */
  id: string;
  sArtikel: string;
  sNomen: string;
  hilfsverb: string;
  zeit: string;
  oArtikel: string;
  oNomen: string;
  partizip: string;
  oFrage: string;
  /** Das Objekt nach „mit“, z. B. „mit dem Ball“. */
  oMit: string;
  /** Ein anderes Partizip für die Nachfrage, die du verbesserst. */
  altPartizip: string;
  altSArtikel: string;
  altSNomen: string;
  altZeit: string;
  altOArtikel: string;
  altONomen: string;
  absurd: boolean;
}

export interface Texte {
  /** Aufgabe der Stufe frage, mit {frage}. */
  aufgabeFrage: string;
  /** Aufgabe der Stufe widerspruch, mit {frage}. */
  aufgabeWiderspruch: string;
  woerter: string;
  betont: string;
  /** Rückmeldung, mit {frage}, {wort}. */
  falschFrage: string;
  /** Rückmeldung bei einem Begleiter (Artikel), mit {wort}. */
  falschBegleiter: string;
  falschWiderspruch: string;
  /** Rückmeldung, wenn „Nein,“ angetippt ist, mit {frage}. */
  falschNein: string;
  /** Die Lösung als Text, mit {wort}, {satz}. */
  loesung: string;
  unbeantwortet: string;
}

export type Stufe = "frage" | "widerspruch";

export interface Props {
  stufe: Stufe;
  saetze: Satz[];
  texte: Texte;
}

export interface Task {
  satz: string;
  stufe: Stufe;
  /** Die Frage oder Behauptung, auf die der Satz antwortet. */
  frage: string;
  woerter: string[];
  /** Index des Wortes, das betont wird. */
  ziel: number;
  /** Indizes der Artikel im Satz. */
  begleiter: number[];
}

export type Answer = number;

type Glied = "s" | "zeit" | "o" | "tat";
export const GLIEDER: Glied[] = ["s", "zeit", "o", "tat"];

const klein = (wort: string) => wort.toLowerCase();
const gross = (wort: string) => wort.charAt(0).toUpperCase() + wort.slice(1);

export function satzWoerter(s: Satz, vorn = false): string[] {
  const erstes = vorn ? klein(s.sArtikel) : s.sArtikel;
  return [erstes, s.sNomen, s.hilfsverb, s.zeit, s.oArtikel, s.oNomen, s.partizip];
}

const wfrage = (s: Satz, glied: Glied): string => {
  const subjekt = `${klein(s.sArtikel)} ${s.sNomen}`;
  const objekt = `${s.oArtikel} ${s.oNomen}`;
  if (glied === "s") return `Wer ${s.hilfsverb} ${s.zeit} ${objekt} ${s.partizip}?`;
  if (glied === "o") return `${s.oFrage} ${s.hilfsverb} ${subjekt} ${s.zeit} ${s.partizip}?`;
  if (glied === "tat") return `Was ${s.hilfsverb} ${subjekt} ${s.zeit} ${s.oMit} gemacht?`;
  return `Wann ${s.hilfsverb} ${subjekt} ${objekt} ${s.partizip}?`;
};

const behauptung = (s: Satz, glied: Glied): string => {
  const subjekt = glied === "s" ? `${klein(s.altSArtikel)} ${s.altSNomen}` : `${klein(s.sArtikel)} ${s.sNomen}`;
  const zeit = glied === "zeit" ? s.altZeit : s.zeit;
  const objekt = glied === "o" ? `${s.altOArtikel} ${s.altONomen}` : `${s.oArtikel} ${s.oNomen}`;
  const partizip = glied === "tat" ? s.altPartizip : s.partizip;
  return `${gross(subjekt)} ${s.hilfsverb} ${zeit} ${objekt} ${partizip}.`;
};

/** Die Aufgabe zu Satz s und dem Glied, nach dem gefragt ist. */
export function aufgabe(s: Satz, stufe: Stufe, glied: Glied): Task {
  const vorn = stufe === "widerspruch";
  const woerter = vorn ? ["Nein,", ...satzWoerter(s, true)] : satzWoerter(s);
  const versatz = vorn ? 1 : 0;
  woerter[woerter.length - 1] = `${woerter[woerter.length - 1]}.`;
  const stelle: Record<Glied, number> = { s: 1, zeit: 3, o: 5, tat: 6 };
  return {
    satz: s.id,
    stufe,
    frage: stufe === "frage" ? wfrage(s, glied) : behauptung(s, glied),
    woerter,
    ziel: stelle[glied] + versatz,
    begleiter: [0 + versatz, 4 + versatz],
  };
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const s = props.saetze[Math.floor(next() * props.saetze.length)] as Satz;
  const glied = GLIEDER[Math.floor(next() * GLIEDER.length)] as Glied;
  return aufgabe(s, props.stufe, glied);
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return answer === task.ziel;
}

export function solution(task: Task): Answer {
  return task.ziel;
}

/** Die typische falsche Antwort: Betonung aus Gewohnheit am Ende des Satzes; ist das Ende richtig, der Artikel. */
export function wrong(task: Task): Answer {
  const letztes = task.woerter.length - 1;
  return task.ziel === letztes ? (task.begleiter[0] as number) : letztes;
}

const nackt = (wort: string) => wort.replace(/[.,]$/u, "");

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (typeof answer !== "number" || answer === task.ziel) return undefined;
  const wort = nackt(task.woerter[answer] ?? "");
  if (wort === "Nein") return fuellen(props.texte.falschNein, { frage: task.frage });
  if (task.begleiter.includes(answer)) return fuellen(props.texte.falschBegleiter, { wort, frage: task.frage });
  const vorlage = task.stufe === "frage" ? props.texte.falschFrage : props.texte.falschWiderspruch;
  return fuellen(vorlage, { wort, frage: task.frage });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function aufgabenText(task: Task, texte: Texte): string {
  return fuellen(task.stufe === "frage" ? texte.aufgabeFrage : texte.aufgabeWiderspruch, { frage: task.frage });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const satz = task.woerter.join(" ");
  return {
    task: [aufgabenText(task, props.texte), "", satz].join("\n"),
    solution: fuellen(props.texte.loesung, { wort: nackt(task.woerter[task.ziel] ?? ""), satz }),
  };
}

export const about = {
  task: "Sprechpartitur, Betonung: Das Kind liest eine Frage oder eine falsche Behauptung und einen Antwortsatz. Es tippt das Wort an, das beim Sprechen betont wird, und drückt „Prüfen“.",
  answer: "Ein Wort des Antwortsatzes.",
  correct: "Das Wort, das die Antwort auf die Frage trägt oder die Behauptung richtigstellt (nicht der Artikel davor).",
  mistakes: [
    "Aus Gewohnheit das letzte Wort betont, obwohl nach etwas anderem gefragt ist.",
    "Den Artikel statt des Nomens betont.",
  ],
};
