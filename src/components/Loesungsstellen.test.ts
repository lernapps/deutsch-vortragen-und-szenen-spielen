// Die richtige Antwort steht bei den Auswahlfragen nicht immer an derselben Stelle (Nachtrag 5 der Regeln des Epics):
// Die Laufzeit mischt die Angebote je Frage-id; hier wird die gemischte Stelle über alle Seiten gezählt.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { choiceOrder } from "../../node_modules/@lernapps/app-templates/runtime/shared/questions/question.ts";

interface Frage {
  id: string;
  options: { correct: boolean }[];
}

function fragen(wert: unknown): Frage[] {
  if (Array.isArray(wert)) return wert.flatMap(fragen);
  if (typeof wert !== "object" || wert === null) return [];
  const o = wert as Record<string, unknown>;
  if (o["type"] === "single-choice") return [o as unknown as Frage];
  return Object.values(o).flatMap(fragen);
}

const seiten = import.meta.glob<string>(["../*/*.yaml", "!../data/*.yaml"], {
  eager: true,
  query: "?raw",
  import: "default",
});

const alle = Object.values(seiten).flatMap((text) => fragen(parse(text)));

test("die richtige Antwort steht an keiner Stelle häufiger als bei der Hälfte der Fragen", () => {
  expect(alle.length).toBeGreaterThan(10);
  const stellen = alle.map((f) => choiceOrder(f.options.length, f.id).findIndex((i) => f.options[i]?.correct));
  const zahl = [0, 1, 2].map((s) => stellen.filter((x) => x === s).length);
  for (const n of zahl) expect(n).toBeGreaterThan(0);
  expect(Math.max(...zahl)).toBeLessThanOrEqual(Math.ceil(alle.length / 2));
});
