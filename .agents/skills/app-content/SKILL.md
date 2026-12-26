---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Vortragen und Szenen spielen“ (Deutsch, Muttersprache), Bauauftrag lernapps/apps#1484 (E09 im Überblick
lernapps/apps#488). Format 2, Einheiten-App `subject: deutsch`. Nur Deutsch. **Keine Klassenstufe in Titeln und
Texten.** Kein Ton, kein Mikrofon: Stimme steht als Zeichen und Beschreibung da, gesprochen wird für sich oder mit
Partner.

## Curriculum

Richtstufe 5-6. Orientierung: Lernlandkarte Deutsch (`https://lernapps.net/apps/map/deutsch.json`), der Bauauftrag
#1484 und die gemeinsamen Regeln des Epics (lernapps/apps#488, Nachträge 1 bis 7). Amtliches Regelwerk 2024 für
Schreibung und Zeichen.

## Competencies

Strang `sprechen-zuhoeren`, außer `texte-medien` (markiert).

1. `stimme-koerper`: `koerpersprache-und-stimme` – Seiten `stimme`, `koerper`.
2. `vorlesen`: `vorlesen-und-vortragen` – `partitur`, `gedicht`.
3. `kurzvortrag`: `kurzvortrag` – `planen`, `zettel-und-plakat`.
4. `rueckmeldung`: `feedback-geben` – `vortrag-pruefen`, `rueckmeldung`.
5. `buch`: `buch-vorstellen` – `aufbau-und-leseprobe`, `empfehlung`.
6. `szenen`: `wiederholung` (recap `deutsch/figuren-untersuchen`), `szene-untersuchen` (`spielszene-untersuchen`,
   texte-medien), `szene-spielen` (`szenisch-spielen`), `szene-schreiben` (`szene-schreiben`, texte-medien).

## Content structure

Jede Seite außer der Wiederholung, in dieser Reihenfolge (Nachtrag 7, Vorbild Kapitel „Wandel“ in
deutsch-sprache-und-wirkung):

1. Erster Block `text` ohne Überschrift: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben des Kindes,
   wozu die Seite da ist. Nie „Nach dieser Seite kannst du …“.
2. `einstieg`: ein Fund als Übung, an dem das Kind selbst etwas bemerkt (keine Definition, keine Tabelle, die die
   Lösung nennt).
3. `regel`: ein Fließtext, der genau diesen Fund erklärt, mit höchstens einem **Merke**-Satz. `definition` nur für ein
   neues Fachwort. Keine Kästen „Beispiel“ oder „Typischer Fehler“, keine Tabelle mit demselben Inhalt. Ausnahmen als
   Werkzeug: die Zeichentabelle der Sprechpartitur, die Grafik des Schreibfahrplans.
4. `uebung`: begründen und anwenden, leicht → schwer, mindestens drei Übungen. Auswahlfragen in dieser Folge: erst
   ein deutliches Signal, dann zwei ähnliche Angebote, zuletzt eine Begründung oder ein Grenzfall.
5. `jetzt-du`: eine `open-task` mit Lage, Adressat und abgedrucktem Material, die mehr verlangt als die Übungen davor
   (Transfer, Unterscheiden, Urteil). 3 bis 4 Checklistenpunkte nennen den Inhalt, der an diesem Material drinstehen
   muss; die Musterlösung erfüllt genau diese. Am Kapitelende danach `ChecklisteAnzeige` bis zur Frage des Kapitels.

Jede Sprechaufgabe nennt, wer zuhört. Jede Seite hat `scope`.

## Komponenten

- `Sprechpartitur` (neu): Modi `betonung`, `pausen`, `stellen` (Daten `betonung`, `partitur-texte`, `partitur-stellen`,
  `szenen-stellen`).
- `Gedichtluecken` (neu, `gedicht.yaml`), `Plakat` (neu, `plakate.yaml`), `Szenenzeile` (neu, `szenen-zeilen.yaml`).
- `ChecklisteAnzeige`, `Checkliste` (K-02, Erzeuger „Notizen“, `checkfragen`, `notizen`), `Schreibfahrplan` und
  `SchreibfahrplanAnzeige` (K-01, mit `zusatz`), `Figurenkarte` (K-05, Modus `absicht`, `figuren.yaml`),
  `Argumentbaukasten` (K-10, unverändert, `streitfragen`, `baukasten-texte`).

## Terminology

„du“. Lautstärke, Tempo, Betonung, Pause, Blickkontakt, Mimik (Gesicht), Gestik (Hände und Arme), Haltung,
Feedback-Bogen, Stichwortzettel, Plakat, Sprechpartitur (`|` kurze Pause, `||` lange Pause, Betonung fett),
Rückmeldung, Figurenkarte, Regieanweisung, Replik (Figurenrede). Fachwörter beim ersten Auftreten erklären und als
`definition` ins Glossar.

## Exercise patterns

- Situation → Sprechweise (`single-choice`, drei bis vier Angebote, gleich viele je Aufgabe).
- `Sprechpartitur` (`betonung`): generierte Sätze aus `src/data/betonung.yaml`; Stufe `frage` (W-Frage), Stufe
  `widerspruch` (verbessern). Antwort: das betonte Wort. Gefragt wird nach Subjekt, Zeit, Objekt oder Partizip, gleich
  verteilt: Die Betonung liegt auch auf dem letzten Wort.
- Hinweise nach falschen Antworten (auch `grund` in `partitur-stellen`, `szenen-stellen`, `figuren`, Meldungen der
  `Szenenzeile`) zeigen auf das Signal im Text und nennen die Lösung nicht.
- Zuordnungen: rechte Seiten neutral und gleich gebaut, die Begründung steht in `explanation`.
- Feste Fragen: Ablenker aus demselben Satz oder derselben Lage; die richtige Stelle wechselt
  (`src/components/Loesungsstellen.test.ts` prüft die Verteilung).
- `open-task` für jeden Sprech- und Schreibauftrag am Ende.

Daten liegen in `src/data/`, Komponenten in `src/components/`; kopierte Komponenten nennen die Herkunft im Kopf.

## Figures

Haltungen als eigene Strichfiguren (`src/images/haltungen.svg`, CC0-1.0, eigene Zeichnung), `alt` beschreibt die
Haltung, nie ihre Wirkung.

## Sources

Lernlandkarte Deutsch; Amtliches Regelwerk 2024 (rechtschreibrat.com). Gedicht: Christian Morgenstern, „Die drei
Spatzen“ (gemeinfrei), Wortlaut an einer Ausgabe geprüft. Alle anderen Texte für diese App geschrieben (CC BY 4.0).
Doppelte Verneinung im Gedicht („hats niemand nicht“: kein Fehler, früher und regional üblich): Duden-Sprachratgeber
https://www.duden.de/sprachwissen/sprachratgeber/Doppelte-und-leere-Negation (nicht Wikipedia; den Vers selbst nennt
die Seite nicht). Der Wortlaut des Gedichts: de.wikisource.org/wiki/Die_drei_Spatzen.

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten anlegen, in `src/app.yaml` eintragen, Seiten nach „Content structure“ bauen, Daten
nach `src/data/`, `npx --no -- lernapps check`, committen. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie
Skill `lernapps-explainer-self-assessment` sagt (das Gedicht bleibt draußen: Auswendiglernen prüft man beim Vortragen).

## Rules learned from mistakes

- Falsche Optionen sind Fehler, die Kinder wirklich machen: gleich lang, gleich ernst, keine Übertreibungen, die sich
  selbst verraten.
- Die Szene „Der Drachen“ (Ole, Sam) steht wortgleich auf `szene-untersuchen` und `szene-spielen`.
- Die Spielszene „Berta will fliegen“ und die erfundenen Bücher „Die Kuh, die rückwärts flog“ und „Das Licht im Keller“
  kommen auf mehreren Seiten vor: Namen und Handlung überall gleich halten.
