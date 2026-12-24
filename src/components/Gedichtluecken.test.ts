import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/gedicht.yaml?raw";
import { check, ersetze, generate, reason, solution, wrong, type Props, type Vers } from "./Gedichtluecken.ts";

const verse = parse(daten) as Vers[];
const texte: Props["texte"] = {
  aufgabe1: "{strophe}",
  aufgabe2: "{strophe}",
  aufgabe3: "{strophe}",
  luecke: "Lücke",
  falsch: "Lücke {nr}: „{wort}“ passt nicht. Davor: {davor}",
  falschErster: "Lücke {nr}: „{wort}“ passt nicht.",
  loesung: "{woerter}",
  unbeantwortet: "Fülle jede Lücke.",
};

test("die Wörter stehen im Vers, die Ablenker sind nicht darunter", () => {
  for (const v of verse) {
    expect(ersetze(v.text, v.reim, "X", true)).toContain("X");
    expect(ersetze(v.text, v.innen, "X", false)).toContain("X");
    expect(v.reimFalsch).not.toContain(v.reim);
    expect(v.innenFalsch).not.toContain(v.innen);
    expect(v.dreh).not.toBe(v.text);
  }
});

test("drei Durchgänge: immer vier verschiedene Angebote, Lösung richtig", () => {
  for (const durchgang of [1, 2, 3]) {
    const props: Props = { durchgang, verse, texte };
    for (let seed = 1; seed <= 100; seed++) {
      const task = generate(seed, props);
      expect(task.luecken).toHaveLength(durchgang === 3 ? 1 : 2);
      for (const l of task.luecken) expect(new Set(l.angebote).size).toBe(4);
      expect(task.zeilen.join(" ")).toContain("(1)");
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).toContain("passt nicht");
    }
  }
});
