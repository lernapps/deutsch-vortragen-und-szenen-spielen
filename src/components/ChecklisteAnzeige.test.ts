// Test der Anzeige des Feedback-Bogens: Die Fragen wachsen Kapitel für Kapitel, jede hat Text, Fremdfassung und Hinweis.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import checkfragen from "../data/checkfragen.yaml?raw";
import meldungen from "../data/meldungen.yaml?raw";

const fragen = parse(checkfragen) as {
  id: string;
  nr: number;
  text: string;
  textFremd: string;
  kapitel: number;
  hinweis: string;
}[];
const texte = parse(meldungen) as { id: string; text: string }[];

test("die Liste wächst um eine Frage je Kapitel", () => {
  expect(fragen.map((f) => f.nr)).toEqual([1, 2, 3, 4, 5, 6]);
  for (let k = 1; k <= fragen.length; k++) expect(fragen.filter((f) => f.kapitel <= k).length).toBe(k);
});

test("jede Frage hat Text, Fremdfassung und Hinweis", () => {
  for (const f of fragen) {
    expect(f.text.endsWith("?")).toBe(true);
    expect(f.textFremd.endsWith("?")).toBe(true);
    expect(f.hinweis.length).toBeGreaterThan(10);
  }
  for (const id of ["chk.liste", "chk.neu", "chk.hinweis"]) expect(texte.some((t) => t.id === id)).toBe(true);
});
