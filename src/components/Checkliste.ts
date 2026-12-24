// K-02 Wachsende Checkliste, Modus pruefen. Zuerst gebaut in lernapps/deutsch-satzzeichen (Commit 4377148,
// src/components/Checkliste.ts), nach docs/konzepte/K-02-checkliste.md im Branch konzepte/deutsch von
// lernapps/app-templates. Antwortform, Prüfregel und Rückmeldearten wie dort; neu für E09 (lernapps/apps#1484) ist der
// Erzeuger „Notizen“: Statt eines Textes mit Mängeln stehen Notizen nach einem Vortrag da, je Frage eine.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Frage {
  /** @verbatim */
  id: string;
  nr: number;
  text: string;
  textFremd?: string;
  kapitel: number;
  hinweis: string;
}

export interface Notiz {
  /** Die id der Frage, zu der die Notiz etwas sagt. @verbatim */
  frage: string;
  gut: boolean;
  text: string;
}

export interface Texte {
  auftrag: string;
  notiz: string;
  erfuellt: string;
  nichtErfuellt: string;
  zeigen: string;
  /** Rückmeldungen, mit {nr} (Frage), {hinweis}, {notiz} (Nummer). */
  zuviel: string;
  uebersehen: string;
  stelle: string;
  loesungErfuellt: string;
  loesungNicht: string;
  unbeantwortet: string;
}

export interface Props {
  fragen: Frage[];
  notizen: Notiz[];
  /** Die Liste gilt bis zu diesem Kapitel. */
  bisKapitel: number;
  texte: Texte;
}

export interface Task {
  fragen: Frage[];
  notizen: Notiz[];
}

export type Urteil = { urteil: "erfuellt" | "nicht-erfuellt"; stelle?: number | undefined };
export type Answer = Record<string, Urteil>;

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const fragen = props.fragen.filter((f) => f.kapitel <= props.bisKapitel).sort((a, b) => a.nr - b.nr);
  // Meist eine oder zwei Fragen nicht erfüllt, selten alle: „überall nicht erfüllt“ soll selten stimmen.
  const wieviele = Math.min(fragen.length, [1, 1, 2, 2, 3][Math.floor(next() * 5)] as number);
  const schlecht = new Set(
    mischen(
      fragen.map((f) => f.id),
      next,
    ).slice(0, wieviele),
  );
  const notizen = fragen.map((f) => {
    const vorrat = props.notizen.filter((n) => n.frage === f.id && n.gut !== schlecht.has(f.id));
    return vorrat[Math.floor(next() * vorrat.length)] as Notiz;
  });
  return { fragen, notizen: mischen(notizen, next) };
}

/** Die Nummer (ab 1) der Notiz zur Frage und ob sie gut ist. */
export function notizZu(task: Task, frage: string): { nr: number; gut: boolean } {
  const i = task.notizen.findIndex((n) => n.frage === frage);
  return { nr: i + 1, gut: task.notizen[i]?.gut ?? true };
}

const gueltig = (task: Task, answer: Answer | undefined): answer is Answer =>
  typeof answer === "object" &&
  answer !== null &&
  task.fragen.every((f) => {
    const u = answer[f.id];
    return !!u && (u.urteil === "erfuellt" || (u.urteil === "nicht-erfuellt" && typeof u.stelle === "number"));
  });

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!gueltig(task, answer)) return false;
  return task.fragen.every((f) => {
    const n = notizZu(task, f.id);
    const u = answer[f.id] as Urteil;
    return n.gut ? u.urteil === "erfuellt" : u.urteil === "nicht-erfuellt" && u.stelle === n.nr;
  });
}

export const solution = (task: Task): Answer =>
  Object.fromEntries(
    task.fragen.map((f): [string, Urteil] => {
      const n = notizZu(task, f.id);
      return [f.id, n.gut ? { urteil: "erfuellt" } : { urteil: "nicht-erfuellt", stelle: n.nr }];
    }),
  );

/** Die typische falsche Antwort: ein Mangel wird übersehen. */
export function wrong(task: Task): Answer {
  const a = solution(task);
  const f = task.fragen.find((x) => !notizZu(task, x.id).gut);
  if (f) a[f.id] = { urteil: "erfuellt" };
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!gueltig(task, answer)) return undefined;
  for (const f of task.fragen) {
    const n = notizZu(task, f.id);
    const u = answer[f.id] as Urteil;
    const werte = { nr: f.nr, hinweis: f.hinweis, notiz: u.stelle ?? "" };
    if (n.gut && u.urteil === "nicht-erfuellt") return fuellen(props.texte.zuviel, werte);
    if (!n.gut && u.urteil === "erfuellt") return fuellen(props.texte.uebersehen, werte);
    if (!n.gut && u.stelle !== n.nr) return fuellen(props.texte.stelle, werte);
  }
  return undefined;
}

export const unanswered = (props: Props, _lang?: string): string => props.texte.unbeantwortet;

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [
      props.texte.auftrag,
      "",
      ...task.notizen.map((n, i) => `${props.texte.notiz} ${i + 1}: ${n.text}`),
      "",
      ...task.fragen.map((f) => `- ${f.nr}: ${f.text}`),
    ].join("\n"),
    solution: task.fragen
      .map((f) => {
        const n = notizZu(task, f.id);
        return fuellen(n.gut ? props.texte.loesungErfuellt : props.texte.loesungNicht, { nr: f.nr, notiz: n.nr });
      })
      .join(" "),
  };
}

export const about = {
  task: "Feedback-Bogen: Das Kind liest Notizen, die nach einem Vortrag entstanden sind, und urteilt je Frage „erfüllt“ oder „nicht erfüllt“. Bei „nicht erfüllt“ zeigt es die Notiz. Dann drückt es „Prüfen“.",
  answer: "Je Frage ein Urteil, bei „nicht erfüllt“ die Nummer der Notiz.",
  correct: "Jedes Urteil stimmt, und bei „nicht erfüllt“ ist die Notiz gezeigt, die das belegt.",
  mistakes: [
    "Einen Mangel überlesen, weil die Notiz gut klingt.",
    "Eine gelungene Stelle bemängelt, weil ein Wort wie „aufgeregt“ vorkommt.",
    "Die falsche Notiz als Beleg gezeigt.",
  ],
};
