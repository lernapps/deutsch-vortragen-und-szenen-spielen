import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/betonung.yaml?raw";
import { aufgabe, check, generate, reason, solution, wrong, type Props, type Satz } from "./Sprechpartitur.ts";

const saetze = parse(daten) as Satz[];
const texte: Props["texte"] = {
  aufgabeFrage: "Frage: „{frage}“",
  aufgabeWiderspruch: "Behauptung: „{frage}“",
  woerter: "Wörter",
  betont: "betont",
  falschFrage: "„{wort}“ beantwortet „{frage}“ nicht.",
  falschBegleiter: "„{wort}“ ist nur der Begleiter.",
  falschWiderspruch: "„{wort}“ stellt „{frage}“ nicht richtig.",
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
  expect(task.frage).toBe("Hat der Lehrer gestern den Ball geholt?");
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
    expect(ziele.size).toBe(3);
  }
});
