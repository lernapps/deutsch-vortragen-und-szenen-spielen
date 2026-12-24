// K-10 Argumentationsbaukasten, zuerst gebaut in lernapps/deutsch-miteinander-sprechen-und-ueberzeugen nach
// docs/konzepte/K-10-argumentbaukasten.md (lernapps/app-templates, Branch konzepte/deutsch). Wer kopiert, nennt diese
// Herkunft. Kopie in lernapps/deutsch-vortragen-und-szenen-spielen vom Stand `work` (Commit d0c5522), unverändert bis auf
// diese Zeilen. Er darf Typen, Felder, Modi und Streitfragen ergänzen; die Slots, die Störer, die Waage und die Form von
// Aufgabe und Antwort der Kernmodi bleiben.
//
// Modi: stecken (ein Argument bauen), waage (Argumente auf Pro und Contra legen), pruefen (den fehlerhaften Slot
// finden); Erweiterung sortieren (je Baustein den Typ wählen). Alle Texte für Kinder kommen aus den Props.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Modus = "stecken" | "waage" | "pruefen" | "sortieren";

export interface Baustein {
  /** @verbatim */
  id: string;
  text: string;
  /** these, begruendung, beispiel, beleg, stoerer @verbatim */
  typ: string;
  /** pro oder contra @verbatim */
  seite: string;
  /** Verbindet Begründung und Beispiel oder Beleg. @verbatim */
  argumentId: string;
  /** Art eines Störers: drohung, schmeichelei, versprechen, alle-machen-das, behauptung-ohne-grund. @verbatim */
  art?: string;
  /** 1 bis 3; ohne Angabe 1. */
  gewicht?: number;
  /** Quellenangabe eines Belegs. */
  quelle?: string;
}

export interface Streitfrage {
  /** @verbatim */
  id: string;
  frage: string;
  pro: string;
  contra: string;
  bausteine: Baustein[];
}

export interface Texte {
  aufgabeStecken: string;
  aufgabeSteckenPro: string;
  aufgabeSteckenContra: string;
  aufgabeWaage: string;
  aufgabePruefen: string;
  aufgabeSortieren: string;
  vorrat: string;
  argument: string;
  leer: string;
  gewaehlt: string;
  slotThese: string;
  frageThese: string;
  slotBegruendung: string;
  frageBegruendung: string;
  slotBeispiel: string;
  frageBeispiel: string;
  seiteFuer: string;
  seiteGegen: string;
  waagePro: string;
  waageContra: string;
  waageGleich: string;
  waageNeigt: string;
  typThese: string;
  typBegruendung: string;
  typBeispiel: string;
  typStoerer: string;
  /** Beim Prüfen: diesen Teil wählen. {slot} */
  waehlen: string;
  unbeantwortet: string;
  falschTyp: string;
  falschStoerer: string;
  falschSeite: string;
  falschPaar: string;
  falschWaage: string;
  falschPruefen: string;
  falschSortieren: string;
  /** sortieren ohne Beispiele: Grund oder Druck. */
  falschSortierenDruck: string;
  drohung: string;
  schmeichelei: string;
  versprechen: string;
  alleMachenDas: string;
  behauptungOhneGrund: string;
}

export interface Props {
  modus: Modus;
  streitfragen: Streitfrage[];
  /** Feste Streitfrage, sonst nach dem seed. @verbatim */
  frage?: string | undefined;
  /** stecken: die Seite vorgeben („Du bist dafür.“). */
  seiteVorgeben?: boolean | undefined;
  /** stecken: ein Störer liegt im Vorrat. */
  mitStoerer?: boolean | undefined;
  /** sortieren: die Typen zur Wahl, durch Komma getrennt. @verbatim */
  typen?: string | undefined;
  texte: Texte[];
}

export type Slot = "these" | "begruendung" | "beispiel";
export const SLOTS: readonly Slot[] = ["these", "begruendung", "beispiel"];

export interface Task {
  modus: Modus;
  frage: string;
  /** stecken: die vorgegebene Seite; pruefen: die Seite des Arguments. */
  seite?: string;
  /** Die Bausteine der Aufgabe, in der Reihenfolge der Anzeige. */
  karten: Baustein[];
  /** pruefen: die Belegung der Slots. */
  belegt?: Record<Slot, Baustein>;
  /** pruefen: der fehlerhafte Slot. */
  fehler?: Slot;
  /** sortieren: die Typen zur Wahl. */
  typen?: string[];
}

/** stecken: je Slot eine Baustein-ID. waage: je argumentId die Seite. pruefen: {slot}. sortieren: je Baustein der Typ. */
export type Answer = Record<string, string>;

const these = (f: Streitfrage, seite: string): Baustein => ({
  id: `these-${seite}`,
  text: seite === "pro" ? f.pro : f.contra,
  typ: "these",
  seite,
  argumentId: "keins",
});

/** Die Kategorie eines Typs beim Sortieren: ein Beleg steht im selben Slot wie ein Beispiel. */
export const kategorie = (typ: string) => (typ === "beleg" ? "beispiel" : typ);

export function frageVon(props: Props, id: string): Streitfrage | undefined {
  return props.streitfragen.find((f) => f.id === id);
}

const waehle = <T>(liste: readonly T[], next: () => number): T => liste[Math.floor(next() * liste.length)] as T;

/** Ein zusammengehöriges Paar aus Begründung und Beispiel einer Seite. */
function paar(f: Streitfrage, seite: string, next: () => number): [Baustein, Baustein] {
  const begr = waehle(
    f.bausteine.filter((b) => b.typ === "begruendung" && b.seite === seite),
    next,
  );
  const bsp = f.bausteine.find((b) => kategorie(b.typ) === "beispiel" && b.argumentId === begr.argumentId);
  return [begr, bsp as Baustein];
}

const andere = (seite: string) => (seite === "pro" ? "contra" : "pro");

const PRUEF_FEHLER = [
  "these-typ",
  "begruendung-seite",
  "begruendung-stoerer",
  "begruendung-beispiel",
  "beispiel-fremd",
  "beispiel-stoerer",
];

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const f = (props.frage === undefined ? undefined : frageVon(props, props.frage)) ?? waehle(props.streitfragen, next);
  const stoerer = f.bausteine.filter((b) => b.typ === "stoerer");
  const seite = next() < 0.5 ? "pro" : "contra";

  if (props.modus === "waage") {
    const begr = mischen(
      f.bausteine.filter((b) => b.typ === "begruendung"),
      next,
    );
    const pro = begr.filter((b) => b.seite === "pro");
    const contra = begr.filter((b) => b.seite === "contra");
    // beide Seiten können überwiegen
    const [p, c] = waehle(
      [
        [2, 1],
        [1, 2],
        [2, 2],
      ] as const,
      next,
    );
    const karten = mischen([...pro.slice(0, p), ...contra.slice(0, c)], next);
    return { modus: "waage", frage: f.id, karten };
  }

  const [begr, bsp] = paar(f, seite, next);
  const [gBegr, gBsp] = paar(f, andere(seite), next);
  // das zweite Argument derselben Seite: Sein Beispiel passt zur These, aber nicht zur Begründung
  const zweite = f.bausteine.find((b) => b.typ === "begruendung" && b.seite === seite && b.id !== begr.id)!;
  const zBsp = f.bausteine.find((b) => kategorie(b.typ) === "beispiel" && b.argumentId === zweite.argumentId)!;

  if (props.modus === "pruefen") {
    // Störer kommen nur vor, wo die Seite sie erklärt hat
    const art = waehle(
      PRUEF_FEHLER.filter((a) => props.mitStoerer === true || !a.endsWith("stoerer")),
      next,
    );
    const belegt: Record<Slot, Baustein> = { these: these(f, seite), begruendung: begr, beispiel: bsp };
    let fehler: Slot = "begruendung";
    if (art === "these-typ") {
      fehler = "these";
      belegt.these = gBsp;
    } else if (art === "begruendung-seite") {
      belegt.begruendung = gBegr;
    } else if (art === "begruendung-stoerer") {
      belegt.begruendung = waehle(stoerer, next);
    } else if (art === "begruendung-beispiel") {
      belegt.begruendung = gBsp;
    } else if (art === "beispiel-fremd") {
      fehler = "beispiel";
      belegt.beispiel = gBsp;
    } else {
      fehler = "beispiel";
      belegt.beispiel = waehle(stoerer, next);
    }
    return { modus: "pruefen", frage: f.id, seite, karten: SLOTS.map((s) => belegt[s]), belegt, fehler };
  }

  if (props.modus === "sortieren") {
    const typen = (props.typen ?? "these,begruendung,beispiel").split(",").map((s) => s.trim());
    const vorrat: Baustein[] = [];
    for (const typ of typen) {
      const passend = mischen(
        [these(f, "pro"), these(f, "contra"), ...f.bausteine].filter((b) => kategorie(b.typ) === typ),
        next,
      );
      vorrat.push(...passend.slice(0, 2));
    }
    return { modus: "sortieren", frage: f.id, karten: mischen(vorrat, next), typen };
  }

  // beide Argumente derselben Seite: Das Beispiel muss zu genau der gewählten Begründung passen
  const karten = [these(f, "pro"), these(f, "contra"), begr, bsp, zweite, zBsp, gBegr, gBsp];
  if (props.mitStoerer === true) karten.push(waehle(stoerer, next));
  const task: Task = { modus: "stecken", frage: f.id, karten: mischen(karten, next) };
  if (props.seiteVorgeben === true) task.seite = seite;
  return task;
}

const karte = (task: Task, id: string | undefined) => task.karten.find((b) => b.id === id);

/** Die argumentIds einer Waage-Aufgabe. */
export const argumente = (task: Task) => task.karten.map((b) => b.argumentId);

/** Der erste Slot, der nicht passt, mit dem Grund; `undefined`, wenn alles passt. */
function steckFehler(
  task: Task,
  answer: Answer,
): { slot: Slot; grund: "typ" | "stoerer" | "seite" | "paar"; b: Baustein } | undefined {
  const t = karte(task, answer["these"]);
  const b = karte(task, answer["begruendung"]);
  const e = karte(task, answer["beispiel"]);
  const falsch = (slot: Slot, x: Baustein, grund: "typ" | "seite" | "paar") => ({
    slot,
    b: x,
    grund: x.typ === "stoerer" ? ("stoerer" as const) : grund,
  });
  if (t === undefined || b === undefined || e === undefined) return undefined;
  if (t.typ !== "these") return falsch("these", t, "typ");
  if (task.seite !== undefined && t.seite !== task.seite) return falsch("these", t, "seite");
  if (b.typ !== "begruendung") return falsch("begruendung", b, "typ");
  if (b.seite !== t.seite) return falsch("begruendung", b, "seite");
  if (kategorie(e.typ) !== "beispiel") return falsch("beispiel", e, "typ");
  if (e.argumentId !== b.argumentId) return falsch("beispiel", e, "paar");
  return undefined;
}

const vollstaendig = (task: Task, answer: Answer): boolean => {
  if (task.modus === "stecken") return SLOTS.every((s) => karte(task, answer[s]) !== undefined);
  if (task.modus === "waage") return task.karten.every((b) => answer[b.argumentId] !== undefined);
  if (task.modus === "pruefen") return answer["slot"] !== undefined;
  return task.karten.every((b) => answer[b.id] !== undefined);
};

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return false;
  if (task.modus === "stecken") return steckFehler(task, answer) === undefined;
  if (task.modus === "waage") return task.karten.every((b) => answer[b.argumentId] === b.seite);
  if (task.modus === "pruefen") return answer["slot"] === task.fehler;
  return task.karten.every((b) => answer[b.id] === kategorie(b.typ));
}

export function solution(task: Task): Answer {
  if (task.modus === "waage") return Object.fromEntries(task.karten.map((b) => [b.argumentId, b.seite]));
  if (task.modus === "pruefen") return { slot: task.fehler ?? "begruendung" };
  if (task.modus === "sortieren") return Object.fromEntries(task.karten.map((b) => [b.id, kategorie(b.typ)]));
  const seite = task.seite ?? "pro";
  const begr = task.karten.find((b) => b.typ === "begruendung" && b.seite === seite);
  const bsp = task.karten.find((b) => kategorie(b.typ) === "beispiel" && b.argumentId === begr?.argumentId);
  return { these: `these-${seite}`, begruendung: begr?.id ?? "", beispiel: bsp?.id ?? "" };
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  if (task.modus === "waage") {
    const b = task.karten[0] as Baustein;
    antwort[b.argumentId] = andere(b.seite);
  } else if (task.modus === "pruefen") {
    antwort["slot"] = SLOTS.find((s) => s !== task.fehler) ?? "these";
  } else if (task.modus === "sortieren") {
    const b = task.karten[0] as Baustein;
    antwort[b.id] = (task.typen ?? []).find((t) => t !== kategorie(b.typ)) ?? "";
  } else {
    [antwort["begruendung"], antwort["beispiel"]] = [antwort["beispiel"] ?? "", antwort["begruendung"] ?? ""];
  }
  return antwort;
}

export const slotName = (t: Texte, s: Slot) =>
  s === "these" ? t.slotThese : s === "begruendung" ? t.slotBegruendung : t.slotBeispiel;
export const slotFrage = (t: Texte, s: Slot) =>
  s === "these" ? t.frageThese : s === "begruendung" ? t.frageBegruendung : t.frageBeispiel;
export const typName = (t: Texte, typ: string) =>
  typ === "these"
    ? t.typThese
    : typ === "begruendung"
      ? t.typBegruendung
      : typ === "beispiel"
        ? t.typBeispiel
        : t.typStoerer;

const artText = (t: Texte, art: string | undefined) =>
  art === "drohung"
    ? t.drohung
    : art === "schmeichelei"
      ? t.schmeichelei
      : art === "versprechen"
        ? t.versprechen
        : art === "alle-machen-das"
          ? t.alleMachenDas
          : t.behauptungOhneGrund;

const textVon = (props: Props): Texte => props.texte[0] as Texte;

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return undefined;
  const t = textVon(props);
  if (task.modus === "waage") {
    const b = task.karten.find((x) => answer[x.argumentId] !== x.seite);
    return b === undefined ? undefined : fuellen(t.falschWaage, { text: b.text });
  }
  if (task.modus === "pruefen") {
    const slot = answer["slot"] as Slot;
    if (slot === task.fehler) return undefined;
    return fuellen(t.falschPruefen, { slot: slotName(t, slot), frage: slotFrage(t, slot) });
  }
  if (task.modus === "sortieren") {
    const b = task.karten.find((x) => answer[x.id] !== kategorie(x.typ));
    if (b === undefined) return undefined;
    // Grund oder Druck: Die Meldung nennt die Art nicht, sie verriete die Lösung
    if (task.typen?.includes("stoerer") === true && !task.typen.includes("beispiel")) {
      return fuellen(t.falschSortierenDruck, { text: b.text });
    }
    const meldung = fuellen(t.falschSortieren, { text: b.text });
    return b.typ === "stoerer" ? `${meldung} ${fuellen(t.falschStoerer, { art: artText(t, b.art) })}` : meldung;
  }
  const fehler = steckFehler(task, answer);
  if (fehler === undefined) return undefined;
  const werte = { slot: slotName(t, fehler.slot), frage: slotFrage(t, fehler.slot), text: fehler.b.text };
  if (fehler.grund === "stoerer") return fuellen(t.falschStoerer, { ...werte, art: artText(t, fehler.b.art) });
  return fuellen(fehler.grund === "typ" ? t.falschTyp : fehler.grund === "seite" ? t.falschSeite : t.falschPaar, werte);
}

export function unanswered(props: Props, _lang?: string): string {
  return textVon(props).unbeantwortet;
}

export function aufgabenText(task: Task, props: Props): string {
  const t = textVon(props);
  const frage = frageVon(props, task.frage)?.frage ?? "";
  const vorlage =
    task.modus === "waage"
      ? t.aufgabeWaage
      : task.modus === "pruefen"
        ? task.seite === "pro"
          ? `${t.seiteFuer} ${t.aufgabePruefen}`
          : `${t.seiteGegen} ${t.aufgabePruefen}`
        : task.modus === "sortieren"
          ? t.aufgabeSortieren
          : task.seite === "pro"
            ? t.aufgabeSteckenPro
            : task.seite === "contra"
              ? t.aufgabeSteckenContra
              : t.aufgabeStecken;
  return fuellen(vorlage, { frage });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = textVon(props);
  const loesung = solution(task);
  const zeilen = task.karten.map((b) => `- „${b.text}“`);
  let sol: string[];
  if (task.modus === "waage") {
    sol = task.karten.map((b) => `- „${b.text}“ → ${b.seite === "pro" ? t.waagePro : t.waageContra}`);
  } else if (task.modus === "sortieren") {
    sol = task.karten.map((b) => `- „${b.text}“ → ${typName(t, kategorie(b.typ))}`);
  } else if (task.modus === "pruefen") {
    sol = [slotName(t, task.fehler ?? "begruendung")];
  } else {
    sol = SLOTS.map((s) => `- ${slotName(t, s)}: „${karte(task, loesung[s])?.text ?? ""}“`);
  }
  const aufgabe =
    task.modus === "pruefen" ? SLOTS.map((s) => `- ${slotName(t, s)}: „${task.belegt?.[s].text ?? ""}“`) : zeilen;
  return { task: [aufgabenText(task, props), "", ...aufgabe].join("\n"), solution: sol.join("\n") };
}

export const about = {
  task: "Argumentationsbaukasten: Zu einer Streitfrage baut das Kind ein Argument aus These, Begründung und Beispiel, legt Gründe auf die Waage Pro oder Contra, sucht den Teil eines Arguments, der nicht passt, oder sortiert Sätze nach ihrem Typ. Dann drückt es „Prüfen“.",
  answer: "Je nach Aufgabe: ein Satz je Slot, eine Seite je Grund, ein Slot oder ein Typ je Satz.",
  correct:
    "Die Begründung beantwortet „Warum?“ für die Seite der These, das Beispiel zeigt genau diese Begründung. Überredung passt in keinen Slot.",
  mistakes: [
    "Ein Beispiel als Begründung genommen oder umgekehrt.",
    "Eine Begründung der Gegenseite zur These gelegt.",
    "Einen Störer (Drohung, Versprechen, „alle machen das“) als Grund gezählt.",
  ],
};
