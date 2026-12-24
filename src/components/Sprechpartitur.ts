// Sprechpartitur, neu für E09 (lernapps/apps#1484), kein gemeinsames Konzept. Die Logik von Sprechpartitur.vue: reine
// Funktionen, die der Build über feste Startwerte testet. Drei Modi: betonung (SprechpartiturBetonung.ts), pausen
// (SprechpartiturPausen.ts) und stellen (SprechpartiturStellen.ts).

import * as B from "./SprechpartiturBetonung.ts";
import * as P from "./SprechpartiturPausen.ts";
import * as S from "./SprechpartiturStellen.ts";
import { fuellen } from "./Zufall.ts";

export type Modus = "betonung" | "pausen" | "stellen";

export interface Props {
  /** @verbatim */
  modus?: Modus | undefined;
  stufe?: B.Stufe | undefined;
  saetze?: B.Satz[] | undefined;
  pausentexte?: P.Pausentext[] | undefined;
  stellentexte?: S.Stellentext[] | undefined;
  texte?: B.Texte | undefined;
  pausenTexte?: P.PausenTexte | undefined;
  stellenTexte?: S.StellenTexte | undefined;
}

export type Task = (B.Task & { modus: "betonung" }) | P.PausenTask | S.StellenTask;
export type Answer = number | string[];

export function generate(seed: number, props: Props): Task {
  if (props.modus === "pausen") return P.generatePausen(seed, props.pausentexte ?? []);
  if (props.modus === "stellen") return S.generateStellen(seed, props.stellentexte ?? []);
  return {
    modus: "betonung",
    ...B.generate(seed, { stufe: props.stufe ?? "frage", saetze: props.saetze ?? [], texte: props.texte as B.Texte }),
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (task.modus === "pausen") return P.checkPausen(task, answer as string[] | undefined);
  if (task.modus === "stellen") return S.checkStellen(task, answer as string[] | undefined);
  return B.check(task, answer as number | undefined);
}

export function solution(task: Task): Answer {
  if (task.modus === "pausen") return P.solutionPausen(task);
  if (task.modus === "stellen") return S.solutionStellen(task);
  return B.solution(task);
}

export function wrong(task: Task): Answer {
  if (task.modus === "pausen") return P.wrongPausen(task);
  if (task.modus === "stellen") return S.wrongStellen(task);
  return B.wrong(task);
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (task.modus === "pausen")
    return P.reasonPausen(task, answer as string[] | undefined, props.pausenTexte as P.PausenTexte);
  if (task.modus === "stellen")
    return S.reasonStellen(task, answer as string[] | undefined, props.stellenTexte as S.StellenTexte);
  return B.reason(task, answer as number | undefined, { stufe: task.stufe, saetze: [], texte: props.texte as B.Texte });
}

export function unanswered(props: Props, _lang?: string): string {
  if (props.modus === "pausen") return props.pausenTexte?.unbeantwortetPausen ?? "";
  if (props.modus === "stellen") return props.stellenTexte?.unbeantwortetStellen ?? "";
  return props.texte?.unbeantwortet ?? "";
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  if (task.modus === "pausen") {
    const t = props.pausenTexte as P.PausenTexte;
    return {
      task: [t.aufgabePausen, "", task.woerter.join(" ")].join("\n"),
      solution: fuellen(t.loesungPausen, { text: P.textMitZeichen(task, P.solutionPausen(task)) }),
    };
  }
  if (task.modus === "stellen") {
    const t = props.stellenTexte as S.StellenTexte;
    const zeile = (a: { text: string }) => `- ${a.text.replaceAll(" / ", " ")}`;
    return {
      task: [t.aufgabeStellen, "", ...task.abschnitte.map(zeile)].join("\n"),
      solution: [
        t.loesungStellen,
        "",
        ...task.abschnitte.map((a) => `${zeile(a)}: ${a.richtig.map((r) => t[r as S.Art]).join(" oder ")}`),
      ].join("\n"),
    };
  }
  return B.describe(task, { stufe: task.stufe, saetze: [], texte: props.texte as B.Texte });
}

export const about = {
  task: "Sprechpartitur: Das Kind bereitet das laute Sprechen vor. Je nach Aufgabe tippt es das betonte Wort an, setzt Pausen (| kurz, || lang) zwischen die Wörter oder wählt je Abschnitt, ob man lauter, leiser, schneller, langsamer oder wie sonst liest. Dann „Prüfen“.",
  answer: "Betonung: ein Wort. Pausen: je Lücke ein Zeichen. Stellen: je Abschnitt eine Lesart.",
  correct:
    "Betonung: das Wort mit der Auskunft. Pausen: an allen Satzzeichen, an Sinngrenzen erlaubt. Stellen: eine Lesart, die das Signal im Text verlangt.",
  mistakes: [
    "Aus Gewohnheit das letzte Wort betont oder den Begleiter statt des Nomens.",
    "Die Pause am Punkt vergessen oder mitten in eine Wortgruppe eine Pause gesetzt.",
    "Das Signalwort im Text übersehen, etwa „flüsterte“ oder „so schnell sie konnten“.",
  ],
};
