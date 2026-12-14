---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 4 }
---

# Plan: biologie-zellkern, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

Lernende (Klasse 9-10) bauen ein DNA-Modell, wickeln es zum Chromosom auf und schieben Chromosomen durch Mitose und Meiose. Sie erklären, wie die Erbinformation gespeichert, verpackt und an neue Zellen weitergegeben wird.

## Key decisions

- Archetyp `explainer` (Format 2, `strand: biologie/zellen`): Seiten mit Erklärung, Modell-Komponenten und Übungen dazwischen; Auftrag und Regeln des Epics schreiben das vor.
- Zoom: statt der Komponente `MikroskopZoom` ein `figure` mit der Zoom-Leiste (`zoom-leiste-nm.svg`, aus #403 abgeleitet, nm aktiv): `prefer-built-in-block`, die Stufen sind Bilder, kein Regler nötig. Entscheidung beim Bau der Musterseite.
- 3D-Doppelhelix und Schema `dna-leiter.svg`: Fable aus Grundformen. Vorlagen geprüft: Servier/Commons-DNA-Zeichnungen passen nicht, weil Farben und Formen der Basen zu `DnaBausatz` und zum 3D-Modell passen müssen (A orange #D95F02, T blau #1F5FBF, G grün #1B7F4A, C violett #8E3FA8; A, G lang mit Zapfen, T, C kurz mit Kerben).
- Quellen Meiose: Lernhelfer (Duden Learnattack) „Meiose“ und DocCheck Flexikon „Meiose“, geöffnet 2026-12-13 (Crossing-over, Reduktionsteilung).
- Welle 3 (9-10): 2 Kapitel, 4 Bausteine (dna-modell, chromosomen, mitose, meiose), dazu je Kapitel eine Sammel-Wiederholung (`recap`).

## Notes

**Strang und Kompetenzen (Karte `biologie.json`, Strang `zellen`, Band 9-10, geöffnet 2026-12-12):**
- Kapitel 1 „Im Zellkern: DNA und Chromosomen“: `dna-modell` (Schritt 1, öffnet 15), `chromosomen` (Schritt 2, öffnet 10).
- Kapitel 2 „Zellteilung: Mitose und Meiose“: `mitose` (Schritt 3, öffnet 8), `meiose` (Schritt 4, öffnet 7; verlangt `befruchtung` aus #413).
- Lücken: alle vier haben `practisedBy` leer. Kein Eintrag an der Karte geändert.
- Sammel-Wiederholung (`recap`) am Anfang Kapitel 1: `tierzelle-pflanzenzelle` (aus #403: Zellkern, Zellmembran, Zellplasma). Am Anfang Kapitel 2: `befruchtung` (aus #413: Ei- und Spermienzelle verschmelzen) und `chromosomen` (aus Kapitel 1). Kein neuer Stoff, keine Übung.

**Wie Lernende dahin kommen (ableiten, nicht nur lesen) und welche Fehlvorstellung die Rückmeldung fängt:**
- dna-modell: Sie bauen die Leiter selbst; die Basenpaarung (A-T, C-G) ergibt sich, weil die Bausteine nur so passen (Form, nicht Auswendiglernen). Sie lesen aus einem Strang den Gegenstrang ab und erklären, warum das Kopieren dadurch möglich ist. Fehlvorstellung: „A paart mit C“, „DNA ist nur im Zellkern von Tieren“, „die Sprossen sind die Gene“, „Gen = Chromosom“.
- chromosomen: Sie folgen dem Zoom (Zellkern → Chromosom → Faden → Leiter) und wickeln selbst auf; sie unterscheiden Ein-Chromatid-, Zwei-Chromatid- und homologe Chromosomen an Bildern und Fällen. Fehlvorstellung: „zwei Chromatiden = homologes Paar“, „X-Form ist der normale Zustand“, „Chromosomen gibt es nur bei der Teilung“ (sie sind immer da, nur dann sichtbar), „mehr Chromosomen = klügeres Lebewesen“.
- mitose: Sie schieben Stäbchen durch die Phasen; Zählaufgaben (Chromosomen, Chromatiden, DNA-Menge je Phase); Zwiebelwurzel-Mikrofoto: Phase erkennen und die Dauer aus Zellanteilen schätzen. Fehlvorstellung: „die DNA wird in der Mitose verdoppelt“ (nein: in der S-Phase vorher), „Tochterzellen haben halb so viel DNA/Chromosomen wie die Mutterzelle“, „Mitose = Meiose“.
- meiose: Mitose und Meiose laufen nebeneinander; sie schieben homologe Paare und zählen Ergebnisse (2 gleiche gegen 4 verschiedene). Zufällige Verteilung → 2^23 Kombinationen. Fehlvorstellung: „Meiose halbiert die Chromatiden-Zahl in einem Schritt“, „Keimzellen sind Kopien der Körperzelle“, „Geschwister sind verschieden wegen Mutation“, „halber Satz = die Hälfte jedes Chromosoms“.

**Didaktischer Ansatz:** Zoom aus #403 geht weiter (Zellkern → Chromosom → DNA; nm wird aktiv). Wo man nichts sieht, übernehmen Modelle zum Bauen und Bewegen. Struktur und Funktion zuerst (Nachtrag 7): je Teil Bau, Funktion, „weil …, darum …“ vor jeder Frage; Tabelle `.vibe/research/struktur-funktion.md`. Figuren: Klasse 6b (Jona, Selin, Mia, Frau Berg) nur für Fälle, ab 9-10 überwiegend Daten und Befunde (Klassenstufe wählt realistische Fälle, keine Kindergeschichte) (guess).

**Übungsmuster (Anwenden/Erklären/Deuten, mindestens die Hälfte):** Basenfolge ergänzen (computed/`generated`); Mikrofoto-Phase bestimmen; Zählaufgaben mit typischen Fehlwerten (`number`); Aussagen prüfen (true-false mit Grund); Vorhersage: was passiert, wenn die Spindelfasern fehlen/die Replikation ausfällt; Fehler in einer Skizze finden; Vergleich Mitose gegen Meiose (matching).

**Umfang:** drin: Bau DNA (Zucker-Phosphat-Gerüst, vier Basen, Paarung, Doppelhelix, Replikation als Prinzip „halb alt, halb neu“), Verpackung (Nukleosom/Histone nur als Stufen: Faden → Chromatin → Chromosom, ohne Feinbau), Chromatid, Zentromer, homologe Chromosomen, Karyotyp, Chromosomensatz (n, 2n), Zellzyklus (Interphase mit G1/S/G2, Mitose, Zytokinese), Mitosephasen, Meiose I und II, Neukombination durch Verteilung und Crossing-over (Prinzip). Draußen: Genexpression, Proteinbiosynthese, Allele, Erbgänge, Mutationen als Variation (#409, #408); Befruchtung (#413); Krebs nur als Hinweis auf Teilungskontrolle (kein Kapitel); Zahlen aus Basenpaaren nur als Größenordnung. Sprache: nur Deutsch.

**Quellen (geöffnet):** Klexikon „DNA“ (klexikon.zum.de/wiki/DNA, CC BY-SA 4.0): Strickleiter, vier Basen, 46 Chromosomen, ca. 2 m DNA je Zelle, Verdopplung vor Teilung. NHGRI Glossar (genome.gov/genetics-glossary: Deoxyribonucleic-Acid, Chromosome, Mitosis, Meiosis): A-T und C-G, Zucker-Phosphat-Gerüst, 22 Paare + XX/XY = 46, Meiose zwei Teilungen → vier haploide Zellen. de.wikipedia „Chromosom“, „Mitose“ (Phasen, Chromatiden; zweite Quelle nötig, siehe NHGRI). **Ungeprüft/offen:** Meiose-Detail (Crossing-over, Zeitpunkt der Paarung) aus einer Hochschul- oder Schulbuchquelle (Wikipedia „Meiose“ antwortete mit 429); Mikrofoto-Maßstäbe der Zwiebelwurzel; DNA-Zahlen (Basenpaare je Zelle) aus einer Primärquelle.

**Bilder (Liste im Checkpoint-Text):** Zwiebelwurzelspitze (Commons, CC BY-SA 4.0/CC0); Mitose-Schema Ali Zifan (CC BY-SA 4.0); Meiose-Schema (Rdbickel CC BY-SA 4.0, NIH gemeinfrei); Zellzyklus Kelvinsong (CC0); Karyotyp NHGRI (gemeinfrei). Lücken: DNA-Bau-Zeichnung, Chromosom-Bau-Zeichnung (nicht gefunden wegen Sperre), 3D: DNA-Doppelhelix (PDB/NIH 3D prüfen, sonst Fable), Chromosom (Fable).

**Komponenten (Plan):** `MikroskopZoom` (aus #403, kopiert) als Zoom bis nm; `DnaBausatz` (Leiter bauen, Basen passen nur paarweise); `ChromosomPacken` (Faden auf Spule, Regler); `PhasenSchieber` (Stäbchen durch Mitose und Meiose, nebeneinander). Jede unter 20 kB gzip, mit Nojs-Form (Bilderfolge).

**Prüfungen (Code-Phase, 2026-12-13):**
- Musterseite: Lernenden-Check und Fachcheck (Funde: Begründung der Basenpaarung, Verdrillung, falscher Faktor „tausendmal kleiner“ bei cm zu mm, Kerngröße ohne Quelle, mehrere Übungen mit längster oder erstplatzierter richtiger Option, Karim-Übung trivial). Alles eingearbeitet; Fachprüfer danach nur über die Übungen, auch eingearbeitet (zwei-a ersetzt, Messung als Tabelle).
- Ganze App: Lernenden-Check und Fachcheck. Fachfunde: Zytokinese bei Pflanzen (Zellplatte), X und Y nicht gleich groß und nur teilweise homolog, „Arme“ statt „Hälften“, fehlende Wörter Reduktions- und Äquationsteilung, Eizelle und Polkörper, Crossing-over nicht im Modell, unscharfe richtige Option bei „ohne kopieren“. Lernendenfunde: Figuren zu spät oder nie vorgestellt, Karten-ID auf den Wiederholungsseiten, Chromatid/Chromatide, Zwei-Chromatid-Chromosom nicht definiert, Karyotyp bei 360 px nicht lesbar, Aufgabennummer des Bausatzes, fehlende Ausblicke, mehrere triviale Übungen. Alles eingearbeitet außer: Selbsttests der Wiederholungsseiten bleiben leicht (Wiederholung, nicht zählend); der Lizenz-Hinweis der Runtime deckt auf 360 px einen Teil der Zoom-Leiste ab (Datei ist die gemeinsame von #414); `explainer-text-load` meldet 358 bis 482 Wörter in Übungen und Rückmeldungen (Hinweis, kein Fehler).
- Skript über alle Übungen: genau eine richtige Option, Fehlwerte der Zahlaufgaben verschieden von der Antwort, Plätze der richtigen Option gleich verteilt (2/2/3/2), richtige Option nie die längste.
- Ungeprüft: 3D auf echten Schul-Tablets; Zellplatte (Wikipedia „Mitose“), Polkörper (DocCheck „Meiose“), Fruchtfliege (Lernhelfer „Drosophila“) und Karyotyp-Lizenz (genome.gov/image-gallery) sind nachträglich mit geöffneter Quelle belegt; Mikrofotos ohne Maßstab.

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
      Creator: Orchestrator: Ja, weiter. Karyotyp normal erlaubt (keine Abweichungen). Mikrofoto-Satz plus geführte Zählaufgabe (Zellen je Phase, relative Dauer). Daten und Befunde, eigene Figuren: Biologie-Kurs der 10, nur wo ein Fall sie braucht. Meiose/Crossing-over mit Hochschul- oder Schulbuchquelle belegen. DNA-Zeichnung zuerst Servier/NIH BioArt, dann Commons per Web-Fetch-Agent. 3D: PDB je Struktur prüfen, vereinfachtes Modell aus Grundformen oft klarer.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn.
  **Antwort:** Orchestrator (Session-Auftrag): Lernende bauen ein DNA-Modell, wickeln zum Chromosom auf und schieben Chromosomen durch die Phasen; Mitose und Meiose laufen nebeneinander. Struktur und Funktion zuerst.
- Learners: subject, school year, prior knowledge.
  **Antwort:** Orchestrator: Klasse 9-10, 14 bis 16 Jahre; Vorwissen aus #403 (Zelle, Zellkern) und #413 (Befruchtung).
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
  **Antwort:** Orchestrator: Muster sind biologie-koerper, -pflanzen, -zelle, -sexualitaet; Schwerpunkt Modelle zum Bauen und Bewegen, Übungen mit Fällen und Daten.
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
  **Antwort:** Orchestrator: Fehler der neun Apps beachten (längste Option richtig, Regel im Aufgabentext, absurde Ablenker, Antwort meist Platz 1). Fehlvorstellungen siehe Notes.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
  **Antwort:** Orchestrator: ich aus Quellen, freie Bilder vor Neuem, Fable nur für Zeichnung/3D.
- Amount: how much content in the first version; what comes later.
  **Antwort:** Orchestrator: nur Stufe 9-10: 2 Kapitel, 4 Bausteine; je Seite lieber vier gute Übungen als sechs schwache.
- Languages: German only, or German and English. Never English only.
  **Antwort:** Nur Deutsch (Regeln).
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  **Antwort:** fixed by the archetype (Look der Runtime; Zoom-Leiste in den Farben cm/mm/µm/nm wie #403).
- Terms: the creator's words for the main things in the app, used everywhere.
  **Antwort:** Fachbegriffe wie KMK 2024: Zellkern, Chromosom, Chromatid, Erbinformation, DNA, Basenpaar, Mitose, Meiose, Keimzelle; Versuchsvokabeln Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: what teachers and parents would search for.
  **Antwort:** Noch offen (Eintrag macht der Orchestrator nach Vorgabe); Suchbegriffe: DNA, Chromosomen, Mitose, Meiose, Zellteilung Klasse 10.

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
      Creator: Orchestrator: Ja zum Plan. Doppelhelix als vereinfachtes Modell aus Grundformen (Fable, CC BY-SA 4.0): Rückgrat, Basenpaare in vier Farben plus Form, jedes Basenpaar und beide Stränge als eigene node, gleiche Farben wie DnaBausatz. Fall Geschwister der 9b: erfundene Geschwister, nur sichtbare Merkmale und Wahrscheinlichkeiten, keine Krankheiten. Meiose-Quelle vor der Seite meiose holen.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

**Figuren (Orchestrator, 2026-12-13, ersetzt „Biologie-Kurs der 10“):** Klasse 9b mit Herrn Okafor; Lernende aus dem Pool Lena, Tarik, Mia, Ida, Karim. Nur dort, wo ein Fall sie braucht, beim ersten Auftritt kurz eingeführt; Namen und Rollen im Inhaltsleitfaden festhalten.

**Seiten (Dateien `src/<kapitel>/<seite>.yaml`):**
- Kapitel `im-zellkern`: `das-brauchst-du` (recap `tierzelle-pflanzenzelle`), `dna-modell` (Kompetenz `dna-modell`), `chromosomen` (Kompetenz `chromosomen`).
- Kapitel `zellteilung`: `das-brauchst-du` (recap `befruchtung` aus #413 und `chromosomen`), `mitose` (`mitose`), `meiose` (`meiose`).
- Gleiche Abschnitts-IDs: `einstieg`, `bau` (Teil, Bau, Funktion, Grund), `modell` (Komponente), `uebung`, `ausblick`.

**Engagement je Seite:**
- dna-modell: Opening = Zoom-Leiste Zelle → Kern → nm und die Frage „Wie passen 2 m DNA in einen Kern?“ (Antwort erst auf `chromosomen`). Change = lesen, `DnaBausatz` (Leiter bauen, Basen passen nur paarweise), 3D-Doppelhelix. Reward = Gegenstrang ablesen und erklären, warum Kopieren dadurch geht („halb alt, halb neu“). Story: Frau/Herr Okafors Klasse 9b bekommt eine Basenfolge als Befund.
- chromosomen: Opening = Rückgriff auf die Frage der 2 m. Change = `ChromosomPacken` (Regler Leiter → Faden → Schleifen → Chromosom), Karyotyp (normal), 3D-Chromosom. Reward = Ein-/Zwei-Chromatid- und homologe Chromosomen an einem Fall unterscheiden.
- mitose: Opening = „Warum muss die DNA vor der Teilung verdoppelt werden?“ als Beobachtung am Zwiebelwurzel-Mikrofoto. Change = Zellzyklus-Kreis, `PhasenSchieber` (Modus Mitose), Mikrofoto-Satz. Reward = geführte Zählaufgabe über einen Bildausschnitt (Zellen je Phase → Anteil, relative Dauer).
- meiose: Opening = „Warum sind Geschwister verschieden?“ (Fall 9b). Change = `PhasenSchieber` (Mitose und Meiose nebeneinander: zwei gleiche gegen vier verschiedene Zellen), Neukombination und Crossing-over als Prinzip. Reward = Vorhersage und Zählen von Kombinationen (2^23).

**Prerequisites ohne Übung in der App:** `tierzelle-pflanzenzelle` (#403) und `befruchtung` (#413) als Recap-Seiten am Kapitelanfang (kompakt, höchstens zwei Kontrollfragen).

**Muster je Kompetenz:**
- dna-modell: Bau = `DnaBausatz` (Exercise-Komponente); Gegenstrang = `generated` (Basenfolge, typische Fehler: A-C, A-G); Erklärung „warum Kopieren geht“ = `single-choice` mit plausiblen falschen Erklärungen; Fehler in einem Modell finden = `multiple-choice`.
- chromosomen: Zuordnen = `matching` (Teil ↔ Funktion, Bild als `material`); Chromatid-/Homologen-Fälle = `single-choice` mit Skizze; Zählaufgabe = `number` (Chromatiden in einer Zelle); `true-false` mit Grund.
- mitose: Phase am Mikrofoto = `single-choice` mit `material`; Reihenfolge = `ordering`; Zählaufgabe DNA/Chromosomen je Phase = `generated` mit `mistakes`; Datenaufgabe Phasenanteile = `number`.
- meiose: Vergleich Mitose/Meiose = `matching`; Fehler in einer Aussage = `multiple-choice`; Kombinationen = `number` (2^n) mit typischen Fehlwerten; Vorhersage (Folgen einer ausgebliebenen Trennung) = `single-choice` mit Begründung. Gilt für alle: mindestens die Hälfte Anwenden/Erklären/Deuten, keine Regel im Aufgabentext, Position der richtigen Option gemischt.

**Komponenten (`prefer-built-in-block`: kein Block kann Bauen und Bewegen mit Regelprüfung):**
- `MikroskopZoom` (kopiert aus #403, Herkunft im Dateikopf, Stufe nm aktiv): Lernende wählen eine Stufe und sehen Größenleiste und Bild; Anzeige, kein Prüfen.
- `DnaBausatz`: Lernende ziehen/wählen Basen für den Gegenstrang; prüft die Paarung; kann Länge und Reihenfolge nicht frei bewerten.
- `ChromosomPacken`: Regler über fünf Stufen, Text je Stufe; reine Anzeige.
- `PhasenSchieber`: Lernende schieben farbige Stäbchen durch die Phasen; prüft Reihenfolge und Zahl je Phase; zeigt Mitose und Meiose nebeneinander.
- Je höchstens 20 kB gzip, Logik in `<Name>.ts`, Test, `nojs`-Text mit Bilderfolge.

**Daten:** `src/data/phasen.yaml` (Phase, Chromosomen, Chromatiden, DNA-Menge), `src/data/basen.yaml` (Base, Partner, Gruppe). Jede Tatsache einmal.

**Bilder und Modelle:** Bilderliste aus dem Checkpoint Recherche; jedes fremde Bild mit `author`, `licence` (SPDX), `source`. 3D: `src/models/<name>.glb` + `.yaml`, `three@0.187.0`, Poster = erste Ansicht, Marker mit `node`. Selbst zu zeichnen nur, was es nicht gibt (DNA-Bau-Schema, Chromosomenbau, Zoom-Stufen nm), mit Fable aus einer Vorlage.

**Neues Kapitel später:** Seiten-YAML kopieren, Abschnitts-IDs behalten, `phasen.yaml` erweitern.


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
- [x] Muster-Seite dna-modell: Recap-Seite des Kapitels, Seite dna-modell mit Zoom bis nm (MikroskopZoom kopiert), DnaBausatz, Struktur-Funktion-Text, 3D-Doppelhelix (Fable oder PDB), 4+ Übungen; Tabelle struktur-funktion.md
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Zoom-Leiste nm von #414 übernehmen (Herkunft nennen). Kerndurchmesser mit geöffneter Quelle belegen. Basenpaare im Modell als eine Gruppe ausblendbar (Rückgrat bleibt). Rückmeldungen auf einen Grund je Option kürzen. Fachprüfer vorab nur über die Übungen dieser Seite. Vorschau-PR darf jetzt angelegt werden.
- [x] Seite chromosomen: ChromosomPacken, Karyotyp (normal), 3D-Chromosom, Übungen zu Chromatid und homologen Chromosomen
- [x] Kapitel zellteilung: Recap-Seite (befruchtung, chromosomen) und Seite mitose: Zellzyklus, PhasenSchieber, Mikrofoto-Satz Zwiebelwurzel, geführte Zählaufgabe
- [x] Seite meiose: PhasenSchieber Mitose und Meiose nebeneinander, Neukombination, Crossing-over, Fall Klasse 9b, Übungen
- [x] Medienübersicht, Glossar, Lizenzdateien (LICENSE, LICENSE-CONTENT.md, README), Selbsteinschätzungen, Zählprüfung aller Übungen per Skript
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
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
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen
- [x] (skipped: Merge und Veröffentlichen machen Mensch und Orchestrator, nicht diese Session) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

Entwurf für `entries/biologie-zellkern.yaml` in lernapps/apps. `commit` ist ein Platzhalter und wird vom Orchestrator beim Eintragen durch die volle Id des veröffentlichten Commits ersetzt. Die Seitenliste kommt aus `lernapps-pages.json` des Builds.

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Im Zellkern: DNA, Chromosomen und Zellteilung"
subject: biologie
strand: biologie/zellen
grades: [9, 10]
summary: >-
  Du baust ein Modell der DNA, wickelst sie zum Chromosom auf und schiebst Chromosomen durch die Phasen der Mitose und der Meiose.
  Dazu gibt es Mikrofotos von der Zwiebelwurzel, ein 3D-Modell und Übungen mit Rückmeldung.
url: https://lernapps.net/biologie-zellkern/
keywords: [DNA, Chromosomen, Mitose, Meiose, Zellteilung, Zellkern, Erbinformation, Klasse 10]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-zellkern
commit: "0000000000000000000000000000000000000000"
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Zuletzt abgeschlossen: Commit (Aufgaben bis zum Katalogentwurf). Checkpoints bestanden: Recherche, Plan, Musterseite, Veröffentlichen (Ja des Menschen über den Orchestrator am 2026-12-14). Merge, Katalogeintrag und Schließen des Issues macht der Orchestrator.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

4 Nachrichten des Orchestrators nach der Planbestätigung: Musterseite (Ja, Zoom-Leiste von #414, Quelle Kerngröße, Gruppe Basenpaare, kürzere Rückmeldungen), Veröffentlichen (Quellen für Zellplatte, Polkörper, Fruchtfliege; Lizenz Karyotyp), Ja zum Veröffentlichen mit den Schritten bis zum Katalogentwurf, dazu der Hinweis auf die neue Figurengruppe vor der Bestätigung.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

(guess) Alter der Figuren 14 oder 15 und Geschwister Ida und Karim; (guess) Mitose-Dauer 3 h in der Rechenaufgabe, mit „erfunden“ gekennzeichnet; (guess) Kerngröße 5 bis 16 µm nach DocCheck; (guess) Beschriftung der Packungsstufen ohne Größenangaben; (guess) Kapitelschnitt: Wiederholung von Befruchtung als Recap statt eigener Seite; (guess) Zoom als Figur statt Komponente MikroskopZoom; Mikrofotos ohne Maßstab, weil die Quelle keinen nennt; Commons drosselte (429), Dateien kamen von upload.wikimedia.org.
