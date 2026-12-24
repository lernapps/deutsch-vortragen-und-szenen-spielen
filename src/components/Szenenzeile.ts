// Szenenzeile, neu für E09 (lernapps/apps#1484). Aus einem Erzählsatz wird eine Zeile im Spieltext. Der Satz ist in
// Teile zerlegt; das Kind ordnet jedem Teil zu, was er im Spieltext wird: Rollenname, Regieanweisung, Rede oder „fällt
// weg“. Antwort: je Teil das Ziel. Manche Teile dürfen auf zwei Arten stehen (etwa „flüsterte“: weg oder Regie).

import { fuellen, zufall } from "./Zufall.ts";

export const ZIELE = ["name", "regie", "rede", "weg"] as const;
export type Ziel = (typeof ZIELE)[number];

export interface Teil {
  text: string;
  ziel: Ziel[];
}

export interface Zeile {
  /** @verbatim */
  id: string;
  satz: string;
  teile: Teil[];
  /** Die Zeile im Spieltext, so wie sie gut aussieht. */
  fertig: string;
}

export interface Texte {
  aufgabe: string;
  teil: string;
  name: string;
  regie: string;
  rede: string;
  weg: string;
  /** Rückmeldung je richtigem Ziel, mit {teil}. */
  falschName: string;
  falschRegie: string;
  falschRede: string;
  falschWeg: string;
  /** Lösung, mit {zeile}. */
  loesung: string;
  unbeantwortet: string;
}

export interface Props {
  zeilen: Zeile[];
  texte: Texte;
}

export interface Task {
  id: string;
  satz: string;
  teile: Teil[];
  fertig: string;
}

export type Answer = Ziel[];

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const z = props.zeilen[Math.floor(next() * props.zeilen.length)] as Zeile;
  return { id: z.id, satz: z.satz, teile: z.teile, fertig: z.fertig };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return Array.isArray(answer) && task.teile.every((t, i) => t.ziel.includes(answer[i] as Ziel));
}

export const solution = (task: Task): Answer => task.teile.map((t) => t.ziel[0] as Ziel);

export function wrong(task: Task): Answer {
  const a = solution(task);
  const erster = task.teile[0];
  if (erster) a[0] = ZIELE.find((z) => !erster.ziel.includes(z)) as Ziel;
  return a;
}

const meldung: Record<Ziel, "falschName" | "falschRegie" | "falschRede" | "falschWeg"> = {
  name: "falschName",
  regie: "falschRegie",
  rede: "falschRede",
  weg: "falschWeg",
};

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!Array.isArray(answer)) return undefined;
  const i = task.teile.findIndex((t, j) => !t.ziel.includes(answer[j] as Ziel));
  const t = task.teile[i];
  if (t === undefined) return undefined;
  return fuellen(props.texte[meldung[t.ziel[0] as Ziel]], { teil: t.text });
}

export const unanswered = (props: Props, _lang?: string): string => props.texte.unbeantwortet;

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [
      props.texte.aufgabe,
      "",
      task.satz,
      "",
      ...task.teile.map((t, i) => `- ${props.texte.teil} ${i + 1}: ${t.text}`),
      "",
      ...ZIELE.map((z) => `- ${props.texte[z]}`),
    ].join("\n"),
    solution: fuellen(props.texte.loesung, { zeile: task.fertig }),
  };
}

export const about = {
  task: "Szenenzeile: Ein Satz aus einer Erzählung soll eine Zeile im Spieltext werden. Das Kind ordnet jedem Teil des Satzes zu: Rollenname, Regieanweisung, Rede oder „fällt weg“.",
  answer: "Je Teil ein Ziel.",
  correct:
    "Die sprechende Figur wird der Rollenname, die Rede bleibt wörtlich ohne Anführungszeichen, wie und was die Figur dabei tut wird Regieanweisung, „sagte“ und „fragte“ fallen weg.",
  mistakes: ["Den Begleitsatz als Rede stehen lassen.", "Eine Art zu sprechen (ängstlich) weggestrichen."],
};
