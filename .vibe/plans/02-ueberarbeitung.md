---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder wissen auf jeder Seite, wozu sie da ist und wie ihre Teile zusammenhängen, und prüfen jede offene Aufgabe an einem konkreten Material (Nachtrag 7 der Regeln des Epics, Issue lernapps/apps#1484).

## Key decisions

- Archetyp, Kapitel, Seiten, Bausteine und Komponenten bleiben. Umgebaut werden 13 Seiten, die Wiederholung bekommt nur einen neuen Einstieg.
- Branch `ueberarbeitung` statt `increment/02-…` (Auftrag des Orchestrators).
- Keine neuen Tatsachen. Alle neuen Texte sind ausgedacht (CC BY 4.0). Der unbelegte Satz „Oft glauben die Zuhörer eher dem, was sie sehen“ fällt weg.
- Rückmeldungen, die die Lösung nennen (`grund` in Partitur-Stellen und Figurenkarte, Meldungen der Szenenzeile), werden zu Hinweisen auf das Signal im Text.

## Notes

Quellen (geöffnet): Nachtrag 7 und die Überarbeitungs-Anweisung (app-templates, Branch `konzepte/deutsch`), Vorbild Kapitel „Wandel“ (deutsch-sprache-und-wirkung, Branch `work`). Fachliche Quellen unverändert aus Plan 01.

Bestand: Jede Seite beginnt mit „Nach dieser Seite kannst du …“ ohne Anschluss und Wozu. Tabelle, Beispiel und „Typischer Fehler“ sagen dasselbe mehrfach. Die offenen Aufgaben haben weder Adressat noch Material (Ausnahme Partitur: Material, kein Auftrag an jemanden).

Umfang: keine neuen Bausteine, keine neuen Komponenten, nur Deutsch.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] (skipped: Auftrag, Zielgruppe und Umfang stehen in der Anweisung des Orchestrators (Nachtrag 7); kein Interview) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: gleiche Muster und Komponenten) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Die Funde sind gut gewählt, besonders die Pause, die ändert, wer das Fernglas hat. Bei 4 erklärt die Checkliste, dass die doppelte Verneinung im Gedicht kein Fehler, sondern alte oder mundartliche Sprache ist, mit der Quelle des Gedichts. Weiter bis „Fertig“ ohne Zwischenstopp.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Art von Aufgabe) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter bis „Fertig“ ohne Zwischenstopp.

### Content method

Jede Seite: erster Absatz (Anschluss und Wozu) → Einstieg mit Fund als Übung → eine Erklärung im Fließtext mit höchstens einem Merksatz (Definition nur für ein neues Fachwort) → Übungen → offene Aufgabe mit Adressat, Material, inhaltlicher Checkliste, Musterlösung. Tabellen und Kästen „Beispiel“, „Typischer Fehler“ fallen weg; als Werkzeug bleiben die Zeichentabelle der Partitur und die Grafik des Schreibfahrplans.

| Seite | Fund | Offene Aufgabe (Adressat, Material) |
|---|---|---|
| stimme | ein Satz, drei Betonungen, welche Frage passt | Durchsage an die Klasse aus einem Zettel mit geändertem Treffpunkt |
| koerper | vier Haltungen lesen | Neles Auftritt (beschrieben): zwei Tipps, ein Verhalten ist in Ordnung |
| partitur | eine Pause ändert, wer das Fernglas hat | Sams Partitur mit Fehlern verbessern, sechs Kindern vorlesen |
| gedicht | warum man das Reimwort errät | einem jüngeren Kind vortragen und „hats niemand nicht“ erklären |
| planen | Vortrag, dessen Thema erst am Ende kommt | Schulgarten für neue Kinder: aus Notizen auswählen, ordnen, Anfang und Schluss |
| zettel-und-plakat | Satzkarte gegen Stichwortkarte | Jannis' Karte und Plakat zum Aquarium neu machen |
| vortrag-pruefen | „War gut“ gegen eine Beobachtung | abgedruckter Vortrag mit Spielangaben: drei Fragen des Bogens mit Stelle |
| rueckmeldung | zweimal dieselbe Kritik | Pias Nachricht „Wie war ich?“ mit deinen Notizen beantworten |
| aufbau-und-leseprobe | welcher Satz nimmt die Lust | erfundenes Buch: Inhalt mit Ende, zwei Stellen; Vorstellung für die Klasse |
| empfehlung | welcher Satz hilft beim Entscheiden | Noor will Lustiges ohne lange Sätze: Empfehlung aus Notizen zu beiden Büchern |
| wiederholung | (nur erster Absatz) | – |
| szene-untersuchen | die Klammer ändert die Bedeutung | neue Szene „Der Drachen“: einer Mitspielerin erklären, was die Figur will |
| szene-spielen | Standbilder ohne Worte | dieselbe Szene: Regieplan und Standbild für die Mitspielerin |
| szene-schreiben | wohin verschwindet „sagte … ängstlich“ | Erzählung in eine Szene für zwei Mitschüler umschreiben |

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch heißt ueberarbeitung (Auftrag des Orchestrators) und besteht schon) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] (skipped: scope besteht schon in app.yaml und auf jeder Seite) Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel 1 und 2 nach Nachtrag 7: stimme, koerper, partitur, gedicht (ohne Sub-Agent)
- [x] Kapitel 3 und 4: planen, zettel-und-plakat, vortrag-pruefen, rueckmeldung (ohne Sub-Agent)
- [x] Kapitel 5 und 6: aufbau-und-leseprobe, empfehlung, wiederholung, szene-untersuchen, szene-spielen, szene-schreiben (ohne Sub-Agent)
<!-- tasks: slices (3 added): one per competency, as written in Plan -->
- [x] (skipped: keine neue Art von Aufgabe; der Seitenaufbau wird im Check der ganzen App geprüft) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter bis „Fertig“ ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Die gewählten Aufgaben bestehen weiter und sind ohne ihre Seite verständlich; der Build prüft die Verweise) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator-Session an Stelle des Creators: Gemergt (PR #4). Weitergegebene Worte des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert: Titel, Schuljahre und Zusammenfassung bleiben) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Nie auf main pushen (Auftrag): der Plan geht als kleiner PR) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

### Phases reached

Commit: PR #4 von der Orchestrator-Session gemergt, `Pages` grün, neue Fassung online. Recherche, Plan und Veröffentlichen wurden von der Orchestrator-Session beantwortet (an Stelle des Creators).

### Creator turns after the plan

Keine direkte Nachricht des Creators. Von der Orchestrator-Session: Ja zu Recherche und Plan, drei Nacharbeitspunkte mit Zusätzen vor dem Merge (Betonung, Reihenfolge der Auswahlfragen, Luca-Partitur, Linktext, Beleg zur doppelten Verneinung), dann Merge und der Auftrag für diesen Nachtrag; darin das Wort des Creators zum Mergen.

### Where I had to guess

- Alle neuen Lagen, Figuren, Texte und Materialien der offenen Aufgaben: selbst erfunden.
- Branchname `ueberarbeitung` (Auftrag) statt `increment/02-…` (Planvorlage).
- Doppelte Verneinung: mit dem Duden-Sprachratgeber belegt (geöffnet), nicht mit der gedruckten Duden-Grammatik.
- Welche neue Frage je Seite als „Begründung oder Grenzfall“ taugt: selbst gewählt, von keinem Prüfer gelesen.
