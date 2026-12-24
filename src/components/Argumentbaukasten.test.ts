// Herkunft: lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (Commit d0c5522), K-10.
// K-10 Argumentationsbaukasten: Tests über viele seeds mit den echten Daten.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import streitfragenYaml from "../data/streitfragen.yaml?raw";
import texteYaml from "../data/baukasten-texte.yaml?raw";
import {
  check,
  describe,
  generate,
  kategorie,
  reason,
  solution,
  wrong,
  type Modus,
  type Props,
  type Streitfrage,
} from "./Argumentbaukasten.ts";

const streitfragen = parse(streitfragenYaml) as Streitfrage[];
const texte = parse(texteYaml) as Props["texte"];
const props = (modus: Modus, extra: Partial<Props> = {}): Props => ({ modus, streitfragen, texte, ...extra });
const seeds = Array.from({ length: 300 }, (_, i) => i + 1);

test("jede Streitfrage hat je Seite zwei Begründungen mit eigenem Beispiel und mehrere Störer", () => {
  for (const f of streitfragen) {
    for (const seite of ["pro", "contra"]) {
      const begr = f.bausteine.filter((b) => b.typ === "begruendung" && b.seite === seite);
      expect(begr.length, f.id).toBeGreaterThanOrEqual(2);
      for (const b of begr)
        expect(f.bausteine.filter((x) => x.typ === "beispiel" && x.argumentId === b.argumentId)).toHaveLength(1);
    }
    expect(f.bausteine.filter((b) => b.typ === "stoerer").length).toBeGreaterThanOrEqual(3);
  }
});

for (const modus of ["stecken", "waage", "pruefen", "sortieren"] as const) {
  test(`${modus}: Lösung besteht, falsche Antwort fällt durch und bekommt eine Meldung`, () => {
    for (const seed of seeds) {
      for (const extra of [{}, { seiteVorgeben: true, mitStoerer: true }, { typen: "begruendung,stoerer" }]) {
        const p = props(modus, extra);
        const task = generate(seed, p);
        expect(task).toEqual(generate(seed, p));
        expect(new Set(task.karten.map((b) => b.id)).size).toBe(task.karten.length);
        expect(check(task, solution(task)), `seed ${seed}`).toBe(true);
        expect(check(task, wrong(task))).toBe(false);
        expect(reason(task, wrong(task), p)).toBeTruthy();
        expect(describe(task, p).task).not.toContain("{");
      }
    }
  });
}

test("stecken: jedes passende Argument gilt, auch das der Gegenseite, wenn keine Seite vorgegeben ist", () => {
  for (const seed of seeds) {
    const task = generate(seed, props("stecken"));
    for (const seite of ["pro", "contra"]) {
      const begr = task.karten.find((b) => b.typ === "begruendung" && b.seite === seite)!;
      const bsp = task.karten.find((b) => b.typ === "beispiel" && b.argumentId === begr.argumentId)!;
      expect(check(task, { these: `these-${seite}`, begruendung: begr.id, beispiel: bsp.id })).toBe(true);
    }
  }
});

test("pruefen: genau ein Teil passt nicht, und jede Stelle kommt vor", () => {
  const fehler = new Set<string>();
  for (const seed of seeds) {
    const task = generate(seed, props("pruefen"));
    const { these, begruendung, beispiel } = task.belegt!;
    const passt = [
      these.typ === "these",
      begruendung.typ === "begruendung" && begruendung.seite === task.seite,
      kategorie(beispiel.typ) === "beispiel" && beispiel.argumentId === begruendung.argumentId,
    ];
    expect(passt[["these", "begruendung", "beispiel"].indexOf(task.fehler!)]).toBe(false);
    fehler.add(task.fehler!);
  }
  expect([...fehler].sort()).toEqual(["begruendung", "beispiel", "these"]);
});

test("sortieren: jeder Typ kommt vor, und die Lösung verteilt sich nicht nach der Position", () => {
  const erster: Record<string, number> = {};
  for (const seed of seeds) {
    const task = generate(seed, props("sortieren"));
    for (const typ of task.typen!) expect(task.karten.some((b) => kategorie(b.typ) === typ)).toBe(true);
    const k = kategorie(task.karten[0]!.typ);
    erster[k] = (erster[k] ?? 0) + 1;
  }
  for (const n of Object.values(erster)) expect(n / seeds.length).toBeLessThan(0.5);
});
