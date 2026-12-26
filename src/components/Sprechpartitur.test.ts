import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/betonung.yaml?raw";
import { aufgabe, check, generate, reason, solution, wrong, type Props, type Satz } from "./SprechpartiturBetonung.ts";

const saetze = parse(daten) as Satz[];
const texte: Props["texte"] = {
  aufgabeFrage: "Frage: „{frage}“",
  aufgabeWiderspruch: "Behauptung: „{frage}“",
  woerter: "Wörter",
  betont: "betont",
  falschFrage: "„{wort}“ beantwortet „{frage}“ nicht.",
  falschBegleiter: "„{wort}“ ist nur der Begleiter.",
  falschWiderspruch: "„{wort}“ stellt „{frage}“ nicht richtig.",
  falschNein: "„Nein“ allein reicht nicht.",
  loesung: "{wort}: {satz}",
  unbeantwortet: "Tippe ein Wort an.",
};
const ball = saetze.find((s) => s.id === "ball") as Satz;

test("Frage: das Glied, nach dem gefragt ist, trägt die Betonung", () => {
  expect(aufgabe(ball, "frage", "s")).toMatchObject({ frage: "Wer hat gestern den Ball geholt?", ziel: 1 });
  expect(aufgabe(ball, "frage", "o")).toMatchObject({ frage: "Was hat der Junge gestern geholt?", ziel: 5 });
  expect(aufgabe(ball, "frage", "zeit")).toMatchObject({ frage: "Wann hat der Junge den Ball geholt?", ziel: 3 });
});

test("Widerspruch: nur ein Glied ist falsch, und „Nein,“ steht davor", () => {
  const task = aufgabe(ball, "widerspruch", "s");
  expect(task.frage).toBe("Der Lehrer hat gestern den Ball geholt.");
  expect(task.woerter.join(" ")).toBe("Nein, der Junge hat gestern den Ball geholt.");
  expect(task.woerter[task.ziel]).toBe("Junge");
});

test("viele Startwerte: Lösung richtig, falsch falsch, jede Stelle kommt vor", () => {
  for (const stufe of ["frage", "widerspruch"] as const) {
    const props: Props = { stufe, saetze, texte };
    const ziele = new Set<number>();
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props);
      ziele.add(task.ziel);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toContain("„");
      for (const i of task.begleiter) expect(reason(task, i, props)).toContain("Begleiter");
    }
    expect(ziele.size).toBe(4);
  }
});

import pausenDaten from "../data/partitur-texte.yaml?raw";
import stellenDaten from "../data/partitur-stellen.yaml?raw";
import {
  checkPausen,
  generatePausen,
  reasonPausen,
  solutionPausen,
  wrongPausen,
  zerlegen,
  type Pausentext,
} from "./SprechpartiturPausen.ts";
import {
  checkStellen,
  generateStellen,
  solutionStellen,
  wrongStellen,
  type Stellentext,
} from "./SprechpartiturStellen.ts";

test("Pausen: Satzzeichen verlangen Pausen, Sinngrenzen erlauben sie, sonst keine", () => {
  const { woerter, regeln } = zerlegen("Am Morgen / lag Schnee. War das wahr? Ja, sehr.");
  expect(woerter).toHaveLength(9);
  expect(regeln).toEqual(["nein", "erlaubt", "nein", "lang", "nein", "nein", "lang", "kurz"]);
  const task = { modus: "pausen" as const, text: "t", woerter, regeln };
  expect(checkPausen(task, ["", "|", "", "||", "", "", "||", "||"])).toBe(true);
  expect(checkPausen(task, ["", "", "", "|", "", "", "||", "|"])).toBe(false);
});

test("Pausen und Stellen: viele Startwerte", () => {
  const pt = parse(pausenDaten) as Pausentext[];
  const st = parse(stellenDaten) as Stellentext[];
  const t = { fehltLang: "„{wort}“ {zeichen}", fehltKurz: "„{wort}“ {zeichen}", zuviel: "„{wort}“" } as never;
  for (let seed = 1; seed <= 100; seed++) {
    const p = generatePausen(seed, pt);
    expect(checkPausen(p, solutionPausen(p))).toBe(true);
    expect(checkPausen(p, wrongPausen(p))).toBe(false);
    expect(reasonPausen(p, wrongPausen(p), t)).toContain("„");
    const s = generateStellen(seed, st);
    expect(checkStellen(s, solutionStellen(s))).toBe(true);
    expect(checkStellen(s, wrongStellen(s))).toBe(false);
  }
});

test("Betonung: jede der vier Stellen, auch das letzte Wort, kommt etwa gleich oft vor", () => {
  for (const stufe of ["frage", "widerspruch"] as const) {
    const anzahl = new Map<number, number>();
    for (let seed = 1; seed <= 4000; seed++) {
      const task = generate(seed, { stufe, saetze, texte });
      anzahl.set(task.ziel, (anzahl.get(task.ziel) ?? 0) + 1);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
    }
    const versatz = stufe === "widerspruch" ? 1 : 0;
    expect([...anzahl.keys()].sort((a, b) => a - b)).toEqual([1, 3, 5, 6].map((i) => i + versatz));
    for (const n of anzahl.values()) expect(Math.abs(n - 1000)).toBeLessThan(120);
  }
});
