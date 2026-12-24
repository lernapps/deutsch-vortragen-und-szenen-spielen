// Sprechpartitur, Modus pausen (E09): Das Kind setzt zwischen die Wörter eines Textes Pausen (| kurz, || lang). Die
// Pflichtpausen liest der Generator aus den Satzzeichen: nach . ! ? eine lange, nach , : ; mindestens eine kurze. An den
// Sinngrenzen, die in den Daten mit „/“ stehen, ist eine Pause erlaubt. Antwort: je Lücke "", "|" oder "||".

import { fuellen, zufall } from "./Zufall.ts";

export interface Pausentext {
  /** @verbatim */
  id: string;
  text: string;
}

export interface PausenTexte {
  aufgabePausen: string;
  luecke: string;
  keine: string;
  kurz: string;
  lang: string;
  /** Rückmeldung, mit {wort}, {zeichen}. */
  fehltLang: string;
  fehltKurz: string;
  zuviel: string;
  loesungPausen: string;
  unbeantwortetPausen: string;
}

export interface PausenTask {
  modus: "pausen";
  text: string;
  woerter: string[];
  /** Je Lücke nach Wort i (ohne die letzte): lang, kurz oder erlaubt oder verboten. */
  regeln: ("lang" | "kurz" | "erlaubt" | "nein")[];
}

export type PausenAnswer = string[];

export function zerlegen(text: string): { woerter: string[]; regeln: PausenTask["regeln"] } {
  const woerter: string[] = [];
  const sinn = new Set<number>();
  for (const stueck of text.split(/\s+/u)) {
    if (stueck === "/") sinn.add(woerter.length - 1);
    else woerter.push(stueck);
  }
  const regeln = woerter.slice(0, -1).map((w, i) => {
    if (/[.!?][“"]?$/u.test(w)) return "lang" as const;
    if (/[,:;]$/u.test(w) || /[“"],$/u.test(w)) return "kurz" as const;
    return sinn.has(i) ? ("erlaubt" as const) : ("nein" as const);
  });
  return { woerter, regeln };
}

export function generatePausen(seed: number, texte: Pausentext[]): PausenTask {
  const next = zufall(seed);
  const t = texte[Math.floor(next() * texte.length)] as Pausentext;
  return { modus: "pausen", text: t.id, ...zerlegen(t.text) };
}

const passt = (regel: PausenTask["regeln"][number], zeichen: string) => {
  if (regel === "lang") return zeichen === "||";
  if (regel === "kurz") return zeichen === "|" || zeichen === "||";
  if (regel === "erlaubt") return zeichen !== "||";
  return zeichen === "";
};

export function checkPausen(task: PausenTask, answer: PausenAnswer | undefined): boolean {
  if (!Array.isArray(answer) || answer.length !== task.regeln.length) return false;
  return task.regeln.every((r, i) => passt(r, answer[i] ?? ""));
}

export const solutionPausen = (task: PausenTask): PausenAnswer =>
  task.regeln.map((r) => (r === "lang" ? "||" : r === "kurz" ? "|" : ""));

export const wrongPausen = (task: PausenTask): PausenAnswer => task.regeln.map(() => "");

export function reasonPausen(task: PausenTask, answer: PausenAnswer | undefined, t: PausenTexte): string | undefined {
  if (!Array.isArray(answer)) return undefined;
  const i = task.regeln.findIndex((r, j) => !passt(r, answer[j] ?? ""));
  if (i < 0) return undefined;
  const wort = task.woerter[i] ?? "";
  const regel = task.regeln[i];
  const werte = { wort: wort.replace(/[.,:;!?“”„]+$/u, ""), zeichen: wort.match(/[.,:;!?]/gu)?.at(-1) ?? "" };
  if (regel === "lang") return fuellen(t.fehltLang, werte);
  if (regel === "kurz") return fuellen(t.fehltKurz, werte);
  return fuellen(t.zuviel, werte);
}

export const textMitZeichen = (task: PausenTask, zeichen: PausenAnswer): string =>
  task.woerter.map((w, i) => (zeichen[i] ? `${w} ${zeichen[i]}` : w)).join(" ");
