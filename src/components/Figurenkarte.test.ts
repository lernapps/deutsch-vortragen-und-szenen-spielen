// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen (Commit 5ca4f5c), src/components/Figurenkarte.test.ts (K-05).
import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Figur, type Props } from "./Figurenkarte.ts";

const fuchs: Figur = {
  id: "fuchs",
  name: "Der Fuchs",
  rolle: "haupt",
  stellen: [
    { id: "s1", text: "hat ein rotes Fell", feld: "aussehen", grund: "Das Fell kann man sehen." },
    { id: "s2", text: "lobt den Raben, um an den Käse zu kommen", feld: "eigenschaften", grund: "Er ist listig." },
    { id: "s3", text: "will den Käse haben", feld: "wuensche", grund: "„will“ zeigt einen Wunsch." },
    {
      id: "s4",
      text: "kennt den Raben vom Sehen",
      feld: "beziehungen",
      grund: "Es geht darum, wie er zum Raben steht.",
    },
    { id: "s5", text: "hat einen buschigen Schwanz", feld: "aussehen", grund: "Den Schwanz kann man sehen." },
  ],
  handlungen: [
    {
      id: "h1",
      text: "Der Fuchs lobt die Stimme des Raben, damit der den Käse fallen lässt.",
      passend: ["listig", "schlau", "gerissen"],
      falsch: ["ehrlich", "hilfsbereit", "ängstlich", "faul"],
      grund: "Der Fuchs lobt nicht ehrlich. Er trickst, um etwas zu bekommen.",
    },
  ],
};

const texte: Props["texte"] = {
  aufgabe: "Wohin gehört jede Stelle über {name}?",
  haupt: "Hauptfigur",
  neben: "Nebenfigur",
  felder: [
    { id: "aussehen", name: "Aussehen", frage: "Was kann man sehen?", zeichen: "◼" },
    { id: "eigenschaften", name: "Eigenschaften", frage: "Wie ist die Figur?", zeichen: "●" },
    { id: "wuensche", name: "Wünsche", frage: "Was will sie?", zeichen: "★" },
    { id: "beziehungen", name: "Beziehungen", frage: "Zu wem steht sie wie?", zeichen: "⇄" },
  ],
  ablegen: "hier ablegen",
  vorrat: "Textstellen",
  feld: "Feld {feld}, {n} Kärtchen",
  gelegt: "„{karte}“ liegt in {ziel}",
  zurueck: "„{karte}“ liegt wieder oben",
  falschFeld: "„{stelle}“: {grund}",
  falschEigenschaft: "„{wort}“ passt nicht zu: {handlung} {grund}",
  unbeantwortet: "Leg jede Stelle in ein Feld.",
};

const felder: Props = { modus: "felder", figuren: [fuchs], anzahl: 4, texte };
const eigenschaft: Props = { modus: "eigenschaft", figuren: [fuchs], texte };

test("felder: viele Startwerte, jedes Feld kommt vor, Lösung richtig, falsch falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, felder);
    if (task.modus !== "felder") throw new Error("Modus");
    expect(task.stellen.length).toBe(4);
    expect(new Set(Object.values(task.richtig)).size).toBe(4);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), felder)).toMatch(/^„/);
    expect(check(task, undefined)).toBe(false);
  }
});

test("felder: Aussehen statt Eigenschaft wird erklärt", () => {
  const task = { modus: "felder" as const, figur: "fuchs", stellen: ["s1"], richtig: { s1: "aussehen" as const } };
  expect(reason(task, { s1: "eigenschaften" }, felder)).toBe("„hat ein rotes Fell“: Das Fell kann man sehen.");
});

test("eigenschaft: vier Angebote, jedes passende Wort gilt", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, eigenschaft);
    if (task.modus !== "eigenschaft") throw new Error("Modus");
    expect(task.angebote.length).toBe(4);
    expect(new Set(task.angebote).size).toBe(4);
    for (const w of task.passend) expect(check(task, w)).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, "ehrlich", eigenschaft)).toContain("Er trickst");
    expect(describe(task, eigenschaft, "de").task).toContain("Der Fuchs lobt");
  }
});

test("absicht: Repliken statt Handlungen, Lösung richtig, falsche Wahl mit Grund", () => {
  const figur: Figur = {
    id: "gans",
    name: "die Gans",
    rolle: "neben",
    absichten: [
      {
        id: "a1",
        text: "„Du kannst gar nicht fliegen!“",
        passend: ["Sie will Berta verunsichern."],
        falsch: ["Sie will helfen.", "Sie will Futter.", "Sie will schlafen."],
        grund: "Sie zweifelt laut.",
      },
    ],
  };
  const props: Props = { modus: "absicht", figuren: [figur], texte };
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toContain("Sie zweifelt laut.");
    expect(describe(task, props, "de").solution).toContain("verunsichern");
  }
});
