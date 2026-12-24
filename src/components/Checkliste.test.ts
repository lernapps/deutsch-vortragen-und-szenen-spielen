// Herkunft: K-02, Modus pruefen; Erzeuger „Notizen“ (E09).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import fragenText from "../data/checkfragen.yaml?raw";
import notizenText from "../data/notizen.yaml?raw";
import { check, generate, reason, solution, wrong, type Frage, type Notiz, type Props } from "./Checkliste.ts";

const props: Props = {
  fragen: parse(fragenText) as Frage[],
  notizen: parse(notizenText) as Notiz[],
  bisKapitel: 3,
  texte: {
    auftrag: "a",
    notiz: "Notiz",
    erfuellt: "erfüllt",
    nichtErfuellt: "nicht erfüllt",
    zeigen: "z",
    zuviel: "zuviel {nr}",
    uebersehen: "übersehen {nr}",
    stelle: "stelle {notiz}",
    loesungErfuellt: "{nr} ja",
    loesungNicht: "{nr} nein {notiz}",
    unbeantwortet: "u",
  },
};

test("je Frage eine Notiz, ein bis drei Mängel, Lösung richtig", () => {
  let alleNicht = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(task.notizen.map((n) => n.frage).sort()).toEqual(["sinn", "stimme", "zettel"]);
    const schlecht = task.notizen.filter((n) => !n.gut).length;
    expect(schlecht).toBeGreaterThan(0);
    if (schlecht === 3) alleNicht++;
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toMatch(/übersehen/);
  }
  expect(alleNicht).toBeLessThan(60);
});
