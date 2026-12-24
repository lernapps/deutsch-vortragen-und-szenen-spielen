// Gedichtlücken, neu für E09 (lernapps/apps#1484), zum Auswendiglernen. Aus den zwei Versen einer Strophe wird mit jedem
// Durchgang mehr gelöscht: 1 die Reimwörter, 2 ein Wort im Inneren jedes Verses, 3 ein ganzer Vers. Je Lücke vier
// Angebote; die falschen passen in Wortart und Silbenzahl. Antwort: je Lücke das gewählte Angebot.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Vers {
  /** @verbatim */
  id: string;
  strophe: number;
  vers: number;
  text: string;
  reim: string;
  reimFalsch: string[];
  innen: string;
  innenFalsch: string[];
  dreh: string;
}

export interface Texte {
  /** Die Aufgabe je Durchgang, mit {strophe}. */
  aufgabe1: string;
  aufgabe2: string;
  aufgabe3: string;
  luecke: string;
  /** Rückmeldung, mit {nr}, {wort}, {davor}. */
  falsch: string;
  falschErster: string;
  loesung: string;
  unbeantwortet: string;
}

export interface Props {
  durchgang: number;
  verse: Vers[];
  texte: Texte;
}

export interface Luecke {
  vers: number;
  richtig: string;
  angebote: string[];
}

export interface Task {
  strophe: number;
  durchgang: number;
  /** Die zwei Verse, jede Lücke als „____ (n)“. */
  zeilen: string[];
  luecken: Luecke[];
}

export type Answer = string[];

const marke = (n: number) => `____ (${n})`;

/** Ersetzt das letzte (reim) oder erste (innen) Vorkommen des Wortes. */
export function ersetze(text: string, wort: string, neu: string, hinten: boolean): string {
  const re = new RegExp(`(?<!\\p{L})${wort}(?!\\p{L})`, "gu");
  const stellen = [...text.matchAll(re)];
  const s = hinten ? stellen.at(-1) : stellen[0];
  if (s === undefined) return text;
  return text.slice(0, s.index) + neu + text.slice(s.index + wort.length);
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const strophen = [...new Set(props.verse.map((v) => v.strophe))];
  const strophe = strophen[Math.floor(next() * strophen.length)] as number;
  const verse = props.verse.filter((v) => v.strophe === strophe);
  const durchgang = Math.min(3, Math.max(1, props.durchgang));
  const vier = (richtig: string, falsch: string[]) => mischen([richtig, ...falsch.slice(0, 3)], next);
  const luecken: Luecke[] = [];
  let zeilen: string[];
  if (durchgang === 3) {
    const k = Math.floor(next() * verse.length);
    const v = verse[k] as Vers;
    const k2 = Math.floor(next() * 3);
    const falsche = [
      ersetze(v.text, v.innen, v.innenFalsch[k2] as string, false),
      ersetze(v.text, v.innen, v.innenFalsch[(k2 + 1) % 3] as string, false),
      v.dreh,
    ];
    zeilen = verse.map((x, i) => (i === k ? marke(1) : x.text));
    luecken.push({ vers: v.vers, richtig: v.text, angebote: vier(v.text, falsche) });
  } else {
    zeilen = verse.map((v, i) => {
      const wort = durchgang === 1 ? v.reim : v.innen;
      luecken.push({
        vers: v.vers,
        richtig: wort,
        angebote: vier(wort, durchgang === 1 ? v.reimFalsch : v.innenFalsch),
      });
      return ersetze(v.text, wort, marke(i + 1), durchgang === 1);
    });
  }
  return { strophe, durchgang, zeilen, luecken };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return Array.isArray(answer) && task.luecken.every((l, i) => answer[i] === l.richtig);
}

export const solution = (task: Task): Answer => task.luecken.map((l) => l.richtig);

export const wrong = (task: Task): Answer => task.luecken.map((l) => l.angebote.find((a) => a !== l.richtig) ?? "");

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!Array.isArray(answer)) return undefined;
  const i = task.luecken.findIndex((l, j) => answer[j] !== l.richtig);
  const l = task.luecken[i];
  if (l === undefined) return undefined;
  const davor = props.verse.find((v) => v.vers === l.vers - 1)?.text;
  return fuellen(davor === undefined ? props.texte.falschErster : props.texte.falsch, {
    nr: i + 1,
    wort: answer[i] ?? "",
    davor: davor ?? "",
  });
}

export const unanswered = (props: Props, _lang?: string): string => props.texte.unbeantwortet;

export function aufgabenText(task: Task, texte: Texte): string {
  const t = task.durchgang === 1 ? texte.aufgabe1 : task.durchgang === 2 ? texte.aufgabe2 : texte.aufgabe3;
  return fuellen(t, { strophe: task.strophe });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [
      aufgabenText(task, props.texte),
      "",
      ...task.zeilen.map((z) => `„${z}“`),
      "",
      ...task.luecken.map((l, i) => `- ${i + 1}: ${l.angebote.join(" / ")}`),
    ].join("\n"),
    solution: fuellen(props.texte.loesung, {
      woerter: task.luecken.map((l, i) => `${i + 1}: ${l.richtig}`).join("; "),
    }),
  };
}

export const about = {
  task: "Gedichtlücken: Das Kind ergänzt in einer Strophe von „Die drei Spatzen“ (Morgenstern) die fehlenden Wörter oder den fehlenden Vers. Je Lücke wählt es eines von vier Angeboten und drückt „Prüfen“.",
  answer: "Je Lücke ein Wort oder ein Vers.",
  correct: "Der Wortlaut des Gedichts.",
  mistakes: ["Ein ähnliches Wort gewählt, das nicht im Gedicht steht.", "Die Wortstellung eines Verses vertauscht."],
};
