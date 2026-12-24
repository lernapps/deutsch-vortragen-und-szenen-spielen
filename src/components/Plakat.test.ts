import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/plakate.yaml?raw";
import { check, describe, generate, MAENGEL, reason, solution, wrong, type Props, type Thema } from "./Plakat.ts";

const eintrag = Object.fromEntries(MAENGEL.map((m) => [m, `x-${m}`])) as Record<(typeof MAENGEL)[number], string>;
const props: Props = {
  themen: parse(daten) as Thema[],
  texte: {
    aufgabe: "Was stört?",
    plakat: "Plakat",
    optionen: { ...eintrag, nichts: "Nichts stört" },
    uebersehen: eintrag,
    zuviel: eintrag,
    widerspruch: "beides geht nicht",
    loesung: "{maengel}",
    unbeantwortet: "Kreuze an.",
  },
};

test("viele Startwerte: null bis zwei Mängel, Lösung richtig, falsch falsch und begründet", () => {
  const anzahl = new Set<number>();
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    anzahl.add(task.maengel.length);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeTruthy();
    expect(describe(task, props).task).toContain("Bild:");
  }
  expect([...anzahl].sort((a, b) => a - b)).toEqual([0, 1, 2]);
});

test("alle Kästchen ankreuzen ist nie richtig", () => {
  for (let seed = 1; seed <= 100; seed++) expect(check(generate(seed, props), [...MAENGEL, "nichts"])).toBe(false);
});
