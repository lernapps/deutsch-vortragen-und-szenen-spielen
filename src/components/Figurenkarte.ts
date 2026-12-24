// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen (Commit 5ca4f5c), src/components/Figurenkarte.ts. Zuerst gebaut nach K-05
// Figurenkarte und Handlungstreppe (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-05-figurenkarte.md).
// Wer kopiert, nennt diese Herkunft, darf Figuren (Daten) und Modi ergänzen, aber den Kern nicht umbauen. Der Modus
// urteil (Kern, E14, Stufe 3) ist hier noch nicht gebaut; E14 ergänzt ihn nach der Beschreibung.
//
// Die Logik von Figurenkarte.vue: reine Funktionen, die der Build über feste Startwerte testet.
// - felder (Stufe 1): eine Figur mit Textstellen; je Textstelle das Feld Aussehen, Eigenschaften, Wünsche oder
//   Beziehungen. Antwort: je Stelle die id des Feldes.
// - eigenschaft (Stufe 2): eine Handlung der Figur und vier Eigenschaftswörter. Antwort: ein Wort; jedes Wort der
//   Liste `passend` gilt.
// - absicht (neu für E09, lernapps/apps#1484): eine Replik aus einer Spielszene und vier Absichten der Figur, also was
//   sie damit erreichen will. Wie eigenschaft, aber aus `absichten`.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export const FELDER = ["aussehen", "eigenschaften", "wuensche", "beziehungen"] as const;
export type FeldId = (typeof FELDER)[number];

/** Eine Textstelle zur Figur, mit ihrem Feld und dem Satz für die Rückmeldung. */
export interface Stelle {
  /** @verbatim */
  id: string;
  text: string;
  feld: FeldId;
  /** Warum die Stelle in dieses Feld gehört, mit dem Wort, das es zeigt. */
  grund: string;
}

/** Eine Handlung, aus der man eine Eigenschaft erschließt. */
export interface Handlung {
  /** @verbatim */
  id: string;
  text: string;
  /** Eigenschaftswörter, die passen (Synonyme). */
  passend: string[];
  /** Eigenschaftswörter, die sicher nicht passen. */
  falsch: string[];
  /** Was die Handlung über die Figur sagt, für die Rückmeldung. */
  grund: string;
}

export interface Figur {
  /** @verbatim */
  id: string;
  name: string;
  rolle: "haupt" | "neben";
  stellen?: Stelle[] | undefined;
  handlungen?: Handlung[] | undefined;
  /** Modus absicht: Repliken der Figur mit dem, was sie damit will. */
  absichten?: Handlung[] | undefined;
}

export interface Texte {
  /** Die Aufgabe, mit {name}. */
  aufgabe: string;
  /** Die Schilder Haupt- und Nebenfigur. */
  haupt: string;
  neben: string;
  /** Je Feld Überschrift und Frage. */
  felder: { id: FeldId; name: string; frage: string; zeichen: string }[];
  ablegen: string;
  vorrat: string;
  /** Name eines Feldes für Screenreader, mit {feld} und {n}. */
  feld: string;
  gelegt: string;
  zurueck: string;
  /** Rückmeldung felder, mit {stelle}, {grund}. */
  falschFeld: string;
  /** Rückmeldung eigenschaft, mit {handlung}, {wort}, {grund}. */
  falschEigenschaft: string;
  unbeantwortet: string;
}

export type Modus = "felder" | "eigenschaft" | "absicht";

export interface Props {
  modus: Modus;
  figuren: Figur[];
  /** Nur diese Figuren, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  /** felder: wie viele Stellen eine Aufgabe hat (3 bis 8). */
  anzahl?: number | undefined;
  texte: Texte;
}

export type Task =
  | { modus: "felder"; figur: string; stellen: string[]; richtig: Record<string, FeldId> }
  | { modus: "eigenschaft" | "absicht"; figur: string; handlung: string; angebote: string[]; passend: string[] };

export type Answer = Record<string, string> | string;

const liste = (text: string | undefined) =>
  (text ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

function auswahl(props: Props): Figur[] {
  const nur = liste(props.auswahl);
  const alle = nur.length === 0 ? props.figuren : props.figuren.filter((f) => nur.includes(f.id));
  return alle.filter((f) =>
    props.modus === "felder" ? (f.stellen?.length ?? 0) > 0 : wahlen(f, props.modus).length > 0,
  );
}

const wahlen = (f: Figur | undefined, modus: Modus): Handlung[] =>
  (modus === "absicht" ? f?.absichten : f?.handlungen) ?? [];

export function figurVon(props: Props, id: string): Figur | undefined {
  return props.figuren.find((f) => f.id === id);
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const figuren = auswahl(props);
  const figur = figuren[Math.floor(next() * figuren.length)] ?? figuren[0];
  if (props.modus === "felder") {
    const n = Math.min(8, Math.max(3, Math.round(props.anzahl ?? 5)));
    const alle = mischen(figur?.stellen ?? [], next);
    // je Feld eine Stelle zuerst, dann der Rest
    const gewaehlt: Stelle[] = [];
    for (const feld of FELDER) {
      const s = alle.find((x) => x.feld === feld && !gewaehlt.includes(x));
      if (s !== undefined && gewaehlt.length < n) gewaehlt.push(s);
    }
    for (const s of alle) if (gewaehlt.length < n && !gewaehlt.includes(s)) gewaehlt.push(s);
    const stellen = mischen(gewaehlt, next);
    return {
      modus: "felder",
      figur: figur?.id ?? "",
      stellen: stellen.map((s) => s.id),
      richtig: Object.fromEntries(stellen.map((s) => [s.id, s.feld])),
    };
  }
  const handlungen = wahlen(figur, props.modus);
  const h = handlungen[Math.floor(next() * handlungen.length)] ?? handlungen[0];
  const passend = h?.passend ?? [];
  // ein oder zwei passende Wörter, der Rest falsche, zusammen vier
  // das erste passende Wort ist das, das die Seite lehrt: Es ist immer dabei, dazu manchmal ein Synonym
  const erstes = passend.slice(0, 1);
  const weitere = next() < 0.5 ? mischen(passend.slice(1), next).slice(0, 1) : [];
  const richtige = [...erstes, ...weitere];
  const falsche = mischen(h?.falsch ?? [], next).slice(0, 4 - richtige.length);
  return {
    modus: props.modus,
    figur: figur?.id ?? "",
    handlung: h?.id ?? "",
    angebote: mischen([...richtige, ...falsche], next),
    passend: richtige,
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null) return false;
  if (task.modus === "felder") {
    if (typeof answer !== "object") return false;
    return task.stellen.every((id) => answer[id] === task.richtig[id]);
  }
  return typeof answer === "string" && task.passend.includes(answer);
}

export function solution(task: Task): Answer {
  if (task.modus === "felder") return { ...task.richtig };
  return task.passend[0] ?? "";
}

export function wrong(task: Task): Answer {
  if (task.modus === "felder") {
    const antwort: Record<string, string> = { ...task.richtig };
    const erste = task.stellen[0];
    if (erste !== undefined) antwort[erste] = FELDER.find((f) => f !== task.richtig[erste]) ?? "aussehen";
    return antwort;
  }
  return task.angebote.find((w) => !task.passend.includes(w)) ?? "";
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  const figur = figurVon(props, task.figur);
  if (task.modus === "felder") {
    if (typeof answer !== "object") return undefined;
    const id = task.stellen.find((s) => answer[s] !== task.richtig[s]);
    const stelle = figur?.stellen?.find((s) => s.id === id);
    if (stelle === undefined) return undefined;
    const gewaehlt = props.texte.felder.find((f) => f.id === answer[stelle.id])?.name ?? "";
    return fuellen(props.texte.falschFeld, { stelle: stelle.text, grund: stelle.grund, gewaehlt });
  }
  if (typeof answer !== "string" || task.passend.includes(answer)) return undefined;
  const h = wahlen(figur, task.modus).find((x) => x.id === task.handlung);
  return fuellen(props.texte.falschEigenschaft, { handlung: h?.text ?? "", wort: answer, grund: h?.grund ?? "" });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const figur = figurVon(props, task.figur);
  const name = figur?.name ?? "";
  const aufgabe = fuellen(props.texte.aufgabe, { name });
  const feldName = (id: string) => props.texte.felder.find((f) => f.id === id)?.name ?? id;
  if (task.modus === "felder") {
    const text = (id: string) => figur?.stellen?.find((s) => s.id === id)?.text ?? id;
    return {
      task: [aufgabe, "", ...task.stellen.map((id) => `- „${text(id)}“`)].join("\n"),
      solution: task.stellen.map((id) => `- „${text(id)}“ → ${feldName(task.richtig[id] ?? "")}`).join("\n"),
    };
  }
  const h = wahlen(figur, task.modus).find((x) => x.id === task.handlung);
  return {
    task: [aufgabe, "", h?.text ?? "", "", ...task.angebote.map((w) => `- ${w}`)].join("\n"),
    solution: task.passend.join(" oder "),
  };
}

export const about = {
  task: "Figurenkarte: Im Modus „Felder“ legt das Kind Textstellen über eine Figur in die Felder Aussehen, Eigenschaften, Wünsche und Beziehungen (Kärtchen antippen, dann Feld). Im Modus „Eigenschaft“ liest es eine Handlung der Figur und wählt das Eigenschaftswort, das sie zeigt. Dann drückt es „Prüfen“.",
  answer: "Felder: je Textstelle das Feld. Eigenschaft: ein Eigenschaftswort.",
  correct: "Felder: jede Stelle im Feld des Bauplans. Eigenschaft: jedes Wort, das zur Handlung passt.",
  mistakes: [
    "Aussehen und Eigenschaft verwechselt: Was man sehen kann, als Eigenschaft gelegt.",
    "Ein Eigenschaftswort gewählt, das zur Lage passt, aber nicht zur Figur, etwa „hungrig“ statt „listig“.",
  ],
};
