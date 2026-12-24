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
#1484 und die gemeinsamen Regeln des Epics (lernapps/apps#488, Nachträge 1 bis 5). Amtliches Regelwerk 2024 für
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

Abschnitte je Seite: `einstieg` (Ziel, erste Aufgabe), `regel` (Prinzip, Beispiel, Gegenbeispiel, typischer Fehler),
`uebung` (mindestens vier Übungen, leicht → schwer, darunter eine Frage), Kapitelende `jetzt-du` (offene Aufgabe mit
Checkliste und Musterlösung) und `bogen` (`ChecklisteAnzeige` bis zur Frage des Kapitels). Jede Sprechaufgabe nennt,
wer zuhört und wie groß der Raum ist. Jede Seite hat `scope`.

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
  `widerspruch` (verbessern). Antwort: das betonte Wort.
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

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten anlegen, in `src/app.yaml` eintragen, Seiten nach „Content structure“ bauen, Daten
nach `src/data/`, `npx --no -- lernapps check`, committen. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie
Skill `lernapps-explainer-self-assessment` sagt (das Gedicht bleibt draußen: Auswendiglernen prüft man beim Vortragen).

## Rules learned from mistakes

- Falsche Optionen sind Fehler, die Kinder wirklich machen: gleich lang, gleich ernst, keine Übertreibungen, die sich
  selbst verraten.
- Die Spielszene „Berta will fliegen“ und die erfundenen Bücher „Die Kuh, die rückwärts flog“ und „Das Licht im Keller“
  kommen auf mehreren Seiten vor: Namen und Handlung überall gleich halten.
