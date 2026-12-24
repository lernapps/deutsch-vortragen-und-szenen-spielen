---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 10 }
---

# Plan: deutsch-vortragen-und-szenen-spielen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Kinder üben, Stimme und Körper beim Vorlesen, Vortragen, Vorstellen eines Buchs und Spielen einer Rolle bewusst einzusetzen, und prüfen Vorträge mit einem Feedback-Bogen (Issue lernapps/apps#1484).

## Key decisions

- Archetyp: `explainer`, Format 2, Einheiten-App (`subject: deutsch`): Das Issue verlangt Erklärseiten mit Übungen über zwei Stränge.
- Kein Audio, kein Mikrofon (Vorgabe des Orchestrators; das Issue nannte noch Hörbeispiele). Unterschiede der Stimme stehen als Zeichen und Beschreibung da.
- Nur Deutsch, keine Klassenstufe in Titeln und Texten (Regeln des Epics).

## Notes

Quellen (geöffnet): Issue #1484, Überblick #488, gemeinsame Regeln mit Nachträgen 1–5 (Spiegel in app-templates, Branch `konzepte/deutsch`, Stand 2026-12-23), Konzepte K-01, K-02, K-05, K-10; Lernlandkarte https://lernapps.net/apps/map/deutsch.json; Amtliches Regelwerk 2024 (https://www.rechtschreibrat.com/media/dummy_files/rfdr_amtliches-regelwerk_2024.pdf, § zur wörtlichen Rede und Großschreibung nach Doppelpunkt).

Stränge und Bausteine (alle 8 sind auf der Karte, `practisedBy` leer):
- `sprechen-zuhoeren`: koerpersprache-und-stimme, vorlesen-und-vortragen, kurzvortrag, feedback-geben, buch-vorstellen, szenisch-spielen
- `texte-medien`: spielszene-untersuchen, szene-schreiben
- Voraussetzung von außen: figuren-untersuchen (texte-medien) als kompakte Wiederholung.

Kopierquellen: Checkliste (deutsch-satzzeichen, an den Satzbaukasten gekoppelt), Schreibfahrplan und Figurenkarte (deutsch-maerchen-fabeln-sagen), Argumentbaukasten (deutsch-miteinander-sprechen-und-ueberzeugen, nur auf `work`, PR #1). Neu: Sprechpartitur.

Weg je Baustein (Ableiten statt Ablesen; Fehlvorstellung, die die Rückmeldung fängt):
- koerpersprache-und-stimme: aus Raum, Zuhörern und Inhalt die Stimme ableiten; Fehler „lauter/schneller ist immer besser“, Betonung nach Gewohnheit statt nach der Frage.
- vorlesen-und-vortragen: Partitur selbst setzen, Gedicht mit wachsenden Lücken; Fehler „Pause nur am Versende“, Ableiern.
- kurzvortrag: Stichworte aus Sätzen machen, Plakate vergleichen; Fehler „alles aufs Plakat“, ganze Sätze auf dem Zettel.
- feedback-geben: beschriebenen Vortrag am Bogen prüfen; Fehler vages Lob, Du-Vorwurf, Urteil ohne Beobachtung.
- buch-vorstellen: These, Begründung, Beispiel stecken; Fehler Ende verraten, „weil es toll ist“.
- spielszene-untersuchen: Wunsch aus Replik und Regieanweisung erschließen; Fehler Regieanweisung mitsprechen, Wunsch mit Handlung verwechseln.
- szenisch-spielen: vom Wunsch zu Stimme, Mimik, Gestik; Fehler Gefühl nur ansagen.
- szene-schreiben: Erzählsatz in Rollenname, Regieanweisung, Replik zerlegen; Fehler Redebegleitsatz und Anführungszeichen stehen lassen.

Umfang: die sechs Kapitel des Issues mit allen acht Bausteinen. Nicht: Figuren untersuchen als eigene Seite (nur Wiederholung), Gesprächsführung (#1483), Referat (#1499), Drama-Aufbau (#1500), Gedichtanalyse (#1491), Audio und Aufnahme. Daten: eigene Wortlisten, erfundene Personen und Bücher, gemeinfreie Gedichte mit Quelle. Sprache: Deutsch.
Ungeprüft: die einzelnen Gedicht- und Erzähltexte (Auswahl und Quelle folgen beim Plan); KMK-Bildungsstandards nicht selbst geöffnet (die Karte nennt sie als Quelle).

Seiten (Kapitel / Seite: Baustein; fehlende Voraussetzung):
1 stimme-und-koerper: stimme, koerper (koerpersprache-und-stimme)
2 vorlesen-und-vortragen: partitur, gedicht (vorlesen-und-vortragen)
3 kurzvortrag: planen, zettel-und-plakat (kurzvortrag)
4 feedback: vortrag-pruefen, rueckmeldung (feedback-geben)
5 buch-vorstellen: aufbau-und-leseprobe, empfehlung (buch-vorstellen)
6 szenen: wiederholung Figuren (recap figuren-untersuchen), szene-untersuchen (spielszene-untersuchen), szene-spielen (szenisch-spielen), szene-schreiben (szene-schreiben)

Prüfungen über alle Seiten (2026-12-24, je ein Prüfer als Kind der Klasse 5 und als Deutschlehrkraft), behoben:
Antwortangebote bei der Figurenkarte am Komma zerteilt; Widerspruch zwischen Szene und Spielaufgabe (Angst verbergen);
Aufgaben mit zwei richtigen Lösungen (Körper, Partitur, Notizen, Schreibfahrplan, Einleitung); Stachelzahl; zu leichte
Zuordnungen (Reime, Stichwörter); Übungen von leicht zu schwer umgestellt, je mindestens vier; Fachwörter erklärt;
Abschluss am Ende der App. Beim Ansehen der Screenshots: sichtbare Rückstriche in den Partitur-Angeboten behoben.
Offen, nicht in dieser App zu beheben (Laufzeit): schmale Textspalte beim Ordnen auf 360 px trennt Wörter mitten
durch; die Wiederholungsseite zeigt „deutsch/figuren-untersuchen“ als Linktext.
Nicht geprüft: Sachaussagen zur Körpersprache an einer Quelle; Rechtschreibung nicht systematisch am Regelwerk.

Fable-Prüfung (2026-12-24): 2 Muss, beide behoben (Szene steht jetzt auf der Spielseite, die Zeilen mit Rolle und
Klammer; Komma im Muster der Sprechpartitur). Die Sollte-Funde behoben (Signalwörter für „langsamer“, Keine-Gründe-Notiz,
Gegenbeispiele, sinnvolle Ablenker im Gedicht, neue Aufgabe zum Sprechen am Versende, Reihenfolge leicht zu schwer).
Bewusst gelassen: die Notizen im Feedback-Bogen bleiben „über deinen eigenen Vortrag“ (Vorgabe des Orchestrators).
Offen (Kann): kein Verb als betontes Wort, Mimik und Gestik nicht eigens abgefragt, kleine Aufgabenvorräte.

Nachprüfung der geänderten Seiten (Fach und Kind) behoben. GitHub: Repo, `gh-pages` und Vorschau (PR #1) stehen; die
Pages-Einstellung selbst ließ sich nicht abfragen (Proxy), die Vorschau wird ausgeliefert.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, alle drei Punkte passen. Ohne Audio; Markierungen für Pause, Betonung, Tempo. Argumentbaukasten von work mit Commit im Dateikopf. Notizen-Form „Stell dir vor, du hast dir folgende Notizen gemacht“. Sprechpartitur melden. Weiter mit dem Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn. Issue #1484: „Ich setze Stimme und Körper bewusst ein, wenn ich vorlese, vortrage, ein Buch vorstelle oder eine Rolle spiele. Mit einem Bogen prüfe ich meinen Vortrag und gebe anderen eine faire Rückmeldung.“
- Learners: subject, school year, prior knowledge. Issue #1484: Deutsch, Richtstufe 5-6; Vorwissen „figuren-untersuchen“.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel). Auftrag: Vorbild sind die Deutsch-Apps der Welle 1; am wichtigsten sind nicht triviale Übungen von leicht zu schwer mit offenen Aufgaben am Ende (Nachtrag 4).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments. Issue #1484, je Kapitel „Falsche Antwort“.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests). Issue #1484 und eigene Texte; Gedichte und Erzählungen gemeinfrei.
- Amount: how much content in the first version; what comes later. Sechs Kapitel, acht Bausteine (Issue #1484).
- Languages: German only, or German and English. Never English only. Nur Deutsch (Regeln des Epics).
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode. Ruhig wie ein Arbeitsblatt (Runtime).
- Terms: the creator's words for the main things in the app, used everywhere. Feedback-Bogen, Stichwortzettel, Plakat, Sprechpartitur, Figurenkarte (Issue #1484).
- Finding the app: what teachers and parents would search for. (guess) Vorlesen, Kurzvortrag, Buchvorstellung, Feedback geben, Theaterszene.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan E09, mit allen drei Erweiterungen und den vier neuen Komponenten. Morgenstern gemeinfrei, Wortlaut an einer Ausgabe prüfen. Gedichtlücken: erst am Reim, dann im Vers, zuletzt ganze Zeilen; falsche Antworten passen in Silbenzahl und Wortart. Erweiterungen K-01, K-02, K-05 mit Commit melden. Weiter mit der Musterseite stimme.

### Content method

Aufbau je Seite: Einstieg (erste Aufgabe), Erklärung mit Beispiel, Gegenbeispiel und typischem Fehler, Übungen von leicht zu schwer (mindestens vier, eine davon Frage oder `generated`). Letzte Seite jedes Kapitels endet mit offener Aufgabe (Sprech- oder Schreibauftrag, Checkliste, Musterlösung) und dem Feedback-Bogen bis zur Frage des Kapitels. Jede Sprechübung nennt Zuhörer und Raum.

Seiten und Muster (in der Reihenfolge leicht → schwer):
- 1 stimme: Situation → Stimme wählen (single-choice); `Sprechpartitur` betonung (generiert: Frage → betontes Wort); Frage zum Satz wählen (Umkehrung); Sprechauftrag (offen).
- 1 koerper: Haltungen (eigene SVG-Figuren) → Wirkung (matching); Situation → Haltung (single-choice); Fehler im beschriebenen Auftritt (multiple-choice); Sprechauftrag froh/wütend/müde vor dem Spiegel (offen); Bogen Frage 1.
- 2 partitur: `Sprechpartitur` pausen (generiert aus Satzzeichen), stellen (lauter/leiser/schneller/langsamer mit Grund); Begründen (single-choice); Vorlesen nach Partitur (offen).
- 2 gedicht: `Gedichtluecken` (generiert: erst Reimwörter, dann zufällige Wörter); Reihenfolge der Verse (ordering); Vortrag auswendig (offen); Bogen Frage 2. Text: Morgenstern, „Die drei Spatzen“ (gemeinfrei, an der Quelle zu prüfen).
- 3 planen: `SchreibfahrplanAnzeige` und `Schreibfahrplan` zuordnen (Kurzvortrag); Teile ordnen (ordering); Einleitung wählen (single-choice); Gliederung zu eigenem Thema (offen).
- 3 zettel-und-plakat: Stichwort oder Satz (`generated` aus Daten); Stichwort zum Satz wählen (single-choice); `Plakat` (generiert aus Merkmalen: was stört beim Lesen aus drei Metern); Kurzvortrag halten (offen); Bogen Frage 3.
- 4 vortrag-pruefen: Rückmeldung konkret/vage (matching); `Checkliste` pruefen (generiert: Notizen „Stell dir vor, du hast dir folgende Notizen gemacht“, Fragen 1–3); Beobachtung zu Kriterium (single-choice); eigene Notizen zu einem echten Vortrag (offen).
- 4 rueckmeldung: Form bestimmen (`generated`: Ich-Botschaft, vage, Du-Vorwurf); Reihenfolge Lob → Tipp (ordering); was fehlt (single-choice); Rückmeldung formulieren (offen); Bogen Frage 4.
- 5 aufbau-und-leseprobe: Satz → Teil oder „verrät das Ende“ (`generated` aus erfundenen Buchkarten); Teile ordnen; Leseprobe wählen (fest, single-choice); Leseprobe mit Partitur vorlesen (offen).
- 5 empfehlung: These/Begründung erkennen (single-choice); `Argumentbaukasten` stecken und waage (Buchkarten); schwache Begründung verbessern (single-choice); Buch vorstellen (offen); Bogen Frage 5.
- 6 wiederholung: recap figuren-untersuchen (Text, kurzer Selbsttest).
- 6 szene-untersuchen (texte-medien): Rede oder Regieanweisung (matching); `Figurenkarte` felder (Repliken), Modus absicht (neu); Wunsch belegen (single-choice); Deutung in zwei Sätzen (offen).
- 6 szene-spielen: Wunsch → Stimme/Mimik/Gestik (single-choice); Standbild (matching); Rolle mit `Sprechpartitur` stellen; spielen (offen); Bogen Frage 6.
- 6 szene-schreiben: `Szenenzeile` (generiert: Erzählsatz in Rollenname, Regieanweisung, Replik); Regel zu Zeichen (single-choice); `Schreibfahrplan` zuordnen (Spielszene); eigene Szene aus Erzählung schreiben (offen).

Daten: `src/data/*.yaml` (Sätze für Betonung, Partiturtexte, Gedicht, Stichwortzeilen, Plakatmerkmale, Notizenkatalog, Rückmeldungen, Buchkarten, Streitfragen, Figuren, Schreibformen, Szenensätze, Meldungen).

Komponenten: Kopie `Checkliste`(+Anzeige; neuer Generator „Notizen“, Feld `textFremd`), `Schreibfahrplan`(+Anzeige; Zusatzzeile je Station), `Figurenkarte` (Modus `absicht`), `Argumentbaukasten`; neu `Sprechpartitur`, `Gedichtluecken`, `Plakat`, `Szenenzeile`. Grenzen: Die App hört und prüft kein Sprechen; offene Aufgaben prüft das Kind selbst. Abweichung vom Issue: keine Hörbeispiele (Unterschiede als Zeichen und Text, Orchestrator 2026-12-23).

Weiterbauen: neues Kapitel = Ordner mit `chapter.yaml`, Seiten nach dem Aufbau oben, Daten nach `src/data`.

Regeln aus Nachtrag 5: Lösungsstelle wechselt (Test über die Verteilung, in der Vorschau geprüft), je Aufgabe gleich viele Angebote, Ablenker aus demselben Material, Generatoren nehmen jede richtige Lösung an, nichts vormarkiert.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

Je Seite (Einstieg · Wechsel · Ertrag · Geschichte: keine durchgehende, jede Übung nennt Zuhörer und Raum):
- stimme: Satz betonen · wählen, markieren, sprechen · ein Satz klingt nach Absicht.
- koerper: Haltung lesen · schauen, zuordnen, vorspielen · Bogen Frage 1.
- partitur: Pause setzen · markieren, lesen · eigene Partitur.
- gedicht: erste Lücke · füllen, ordnen, aufsagen · ein Gedicht auswendig, Bogen 1–2.
- planen: Schritt zur Station · legen, ordnen, schreiben · eigene Gliederung.
- zettel-und-plakat: Plakat vergleichen · schauen, kürzen, halten · eigener Zettel, Bogen 1–3.
- vortrag-pruefen: Notizen lesen · urteilen, zeigen · Vortrag geprüft.
- rueckmeldung: Sätze vergleichen · sortieren, formulieren · eigene Rückmeldung, Bogen 1–4.
- aufbau-und-leseprobe: Satz verrät das Ende · sortieren, lesen · Gerüst der Vorstellung.
- empfehlung: These stecken · stecken, wiegen, sprechen · eigene Vorstellung, Bogen 1–5.
- wiederholung: Figur ansehen · lesen · Vorwissen geklärt.
- szene-untersuchen: Rede oder Anweisung · sortieren, deuten · Wunsch der Figur.
- szene-spielen: Wunsch wird Stimme · wählen, spielen · Rolle gespielt, Bogen 1–6.
- szene-schreiben: Satz zerlegen · umbauen, schreiben · eigene Spielszene.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite 1 stimme: Sprechpartitur (Modus betonung), Situationen, Umkehraufgabe, Sprechauftrag; Grundgerüst der App und Inhaltsleitfaden. Zeigt Seitenaufbau und Komponentenstil.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die übrigen Seiten folgen diesem Muster. Falsche Optionen sind Fehler, die Kinder wirklich machen, gleich lang und gleich ernst.
- [x] Kapitel 1 koerper: Haltungen als SVG, Sprechauftrag, ChecklisteAnzeige (Kopie) mit Frage 1.
- [x] Kapitel 2: partitur (Sprechpartitur pausen und stellen) und gedicht (Gedichtluecken).
- [x] Kapitel 3: planen (Schreibfahrplan kopiert) und zettel-und-plakat (Plakat).
- [x] Kapitel 4: vortrag-pruefen (Checkliste mit Notizen) und rueckmeldung.
- [x] Kapitel 5: aufbau-und-leseprobe und empfehlung (Argumentbaukasten kopiert).
- [x] Kapitel 6: recap, szene-untersuchen (Figurenkarte), szene-spielen, szene-schreiben (Szenenzeile).
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit, veröffentlicht am 2026-12-24: PR #1 nach `main` gemergt (18b7118), Lauf „Pages“ grün, die App antwortet unter
http://lernapps.net/deutsch-vortragen-und-szenen-spielen/. Checkpoints Recherche, Plan und Musterseite beantwortet (an
Stelle des Creators durch die Orchestrator-Session). Checkpoint Veröffentlichen gemeldet; das Ja kam als Merge, ein
Wortlaut liegt nicht vor, deshalb ist die Aufgabe nicht abgehakt. Katalogeintrag offen (nicht Aufgabe dieser Session).

### Creator turns after the plan

Keine Nachricht des Creators an diese Session. Von der Orchestrator-Session nach dem Plan drei: Musterseite freigegeben
(mit der Vorgabe zu falschen Antworten), Checkpoint Veröffentlichen bestätigt, Bitte um diese Rückschau.

### Where I had to guess

- Suchbegriffe für Lehrkräfte und Eltern: angenommen (im Plan als „(guess)“).
- Erfundene Beispiele, Figuren und Bücher sowie die Szene: selbst gewählt, weder Issue noch Plan gaben sie vor.
- Selbsteinschätzung: zwei Aufgaben je Seite, mehr als die Richtzahl des Skills, damit „Kannst du wahrscheinlich
  schon“ erreichbar ist; das Gedicht bleibt draußen.
- Lösungsstelle: Test über die gemischte Position, weil die Laufzeit mischt und die Reihenfolge in der Datei nichts
  sagt.

Außerdem als Ablauf: Die Aufgabe „jeden Bildschirm ansehen“ war abgehakt, bevor die Screenshots angesehen waren; das
wurde danach nachgeholt und fand sichtbare Rückstriche in Antwortangeboten.
