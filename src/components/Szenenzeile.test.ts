import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import daten from "../data/szenen-zeilen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props, type Zeile } from "./Szenenzeile.ts";

const props: Props = {
  zeilen: parse(daten) as Zeile[],
  texte: {
    aufgabe: "a",
    teil: "Teil",
    name: "Rollenname",
    regie: "Regie",
    rede: "Rede",
    weg: "weg",
    falschName: "name {teil}",
    falschRegie: "regie {teil}",
    falschRede: "rede {teil}",
    falschWeg: "weg {teil}",
    loesung: "{zeile}",
    unbeantwortet: "u",
  },
};

test("jede Zeile: Teile stehen im Satz, genau ein Rollenname und eine Rede", () => {
  for (const z of props.zeilen) {
    for (const t of z.teile) expect(z.satz).toContain(t.text);
    expect(z.teile.filter((t) => t.ziel[0] === "name")).toHaveLength(1);
    expect(z.teile.filter((t) => t.ziel[0] === "rede")).toHaveLength(1);
  }
});

test("Lösung richtig, falsch falsch mit Grund, Varianten gelten", () => {
  for (let seed = 1; seed <= 60; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(
      check(
        task,
        task.teile.map((t) => t.ziel.at(-1)!),
      ),
    ).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toBeTruthy();
    expect(describe(task, props).solution).toBe(task.fertig);
  }
});
