---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Biologie, Klasse 9-10, alle Länder. Orientierung: KMK-Bildungsstandards Biologie (MSA, 2024) und die Lernlandkarte `biologie` (Strang `zellen`, Band 9-10). Kein Lehrplan eines Landes (nicht geprüft). Die App folgt der Karte; sie ändert sie nicht, Funde gehen an den Orchestrator (lernapps/apps#679).

## Competencies

Strang `biologie/zellen`. Seiten in `src/<kapitel>/<seite>.yaml`; Kapitel `im-zellkern` und `zellteilung`.
- Kapitel `im-zellkern`: `das-brauchst-du` (recap `tierzelle-pflanzenzelle`); `dna-modell`: „Ich kann mit einem einfachen DNA-Modell erklären, wie die Erbinformation in der DNA gespeichert ist.“; `chromosomen`: „Ich kann den Bau eines Chromosoms beschreiben und Ein-Chromatid-, Zwei-Chromatid- und homologe Chromosomen unterscheiden.“
- Kapitel `zellteilung`: `das-brauchst-du` (recap `befruchtung`, `chromosomen`); `mitose`: „Ich kann den Zellzyklus mit der Mitose beschreiben und erklären, warum dabei erbgleiche Tochterzellen entstehen.“; `meiose`: „Ich kann das Prinzip der Meiose beschreiben und erklären, warum Keimzellen einen einfachen Chromosomensatz haben und Geschwister verschieden sind.“
- Übungs-IDs je Seite: `dna-modell`: gegenstrang-bauen (Komponente DnaBausatz), anteil-g, fehler-finden, gleiche-anteile, kopie-erklaeren, messung-pruefen. `chromosomen`: dna-molekuele, paare-zaehlen, x-form-paar, ohne-zentromer, begriffe-zuordnen. `mitose`: phasen-bestimmen, tochterzellen, zaehlen-anaphase, dauer, ohne-kopieren. `meiose`: meiose-reihenfolge, kombinationen, chromatiden-meiose-1, geschwister, zweimal-kopiert.
- Selbsteinschätzung je Kapitel in `chapter.yaml`: je Seite drei Übungen (Zahl- und Komponentenaufgaben, die ohne die Seite verständlich sind).

## Content structure

Abschnitts-IDs auf jeder Seite gleich: `einstieg` (Frage/Beobachtung, Ziel in Lernendenworten), `bau` (je Teil: Bau, Funktion, „weil …, darum …“), `modell` (Komponente oder 3D), `uebung`, `ausblick`. Höchstens 350 Wörter Lesetext je Seite. Erst die ganze Erklärung, dann die Übungen (Nachtrag 7). Tabelle `.vibe/research/struktur-funktion.md` je Seite führen. Figuren: Klasse 9b, Herr Okafor; Lernende aus Lena, Tarik, Mia, Ida, Karim; nur wo ein Fall sie braucht, beim ersten Auftritt kurz eingeführt.

## Terminology

Zellkern, Chromosom, Chromatid, Erbinformation, DNA (Desoxyribonukleinsäure), Basenpaar, Doppelhelix, Mitose, Meiose, Keimzelle, Körperzelle, Chromosomensatz (einfach/doppelt), homologe Chromosomen. Nicht verwenden: „Gen“ als Ersatz für Chromosom (Gene sind #409), „Anpassung“ für ein Merkmal. Einheiten mit Leerzeichen (2 m, 10 µm), Dezimalkomma. Ansprache „du“. Versuchswörter Vermutung, Variable, Kontrolle, Ergebnis. Fachwörter beim ersten Vorkommen auf jeder Seite erklären und ins Glossar (`definition`).

## Exercise patterns

Siehe Plan, Abschnitt Content method. `generated` (Gegenstrang, Zählaufgaben), `single-choice` mit Mikrofoto als `material`, `matching`, `ordering`, `true-false` mit Grund, `number` mit typischen Fehlwerten, Komponente `DnaBausatz` als Übung (Gegenstrang bauen); `PhasenSchieber`, `ChromosomPacken` zeigen nur an (kein `answer`). Daten stehen in den Logikmodulen der Komponenten (`DnaBausatz.ts`, `PhasenSchieber.ts`), keine Datenordner nötig. Mindestens die Hälfte je Seite Anwenden, Erklären oder Deuten; richtige Option nicht die längste, Position gemischt, keine Regel im Aufgabentext, falsche Optionen = echte Fehlvorstellungen mit eigenem Hinweis (Beispiel-ID folgt mit der Musterseite).

## Figures

Zoom-Leiste aus #403 (`images/zoom-leiste-*.svg`, Farben cm #B85400, mm #1F6FB2, µm #7A3E9D, nm #1A7F54; nm aktiv). Basen in vier Farben plus Form (A, T, G, C), gleich in `DnaBausatz` und 3D. 3D: `src/models/*.glb` mit `.yaml`; Poster = erste Ansicht; Marker mit `node`. Fotos: Maßstab angeben, mindestens 1200 px, unter etwa 300 kB. Jedes Bild mit `author`, `licence` (SPDX), `source`; Alternativtext sagt, was zu sehen ist. Eigene Zeichnungen: CC-BY-SA-4.0, Urheber Oliver Jägle, unten rechts Platz für das Lizenz-Abzeichen. Kein Text im SVG.

## Sources

Klexikon „DNA“ (CC BY-SA 4.0); NHGRI-Glossar (genome.gov/genetics-glossary: Deoxyribonucleic-Acid, Chromosome, Mitosis, Meiosis); de.wikipedia „Chromosom“, „Mitose“. Meiose, Crossing-over, Chromosom: Lernhelfer (Duden Learnattack) „Meiose“ und „Chromosomen“, DocCheck Flexikon „Meiose“, „Chromosom“, „Zellkern“ (Kerndurchmesser 5 bis 16 µm bei Säugetierzellen), alle am 2026-12-13 geöffnet. Zellplatte bei Pflanzen: de.wikipedia „Mitose“ (Phragmoplast, scheidende Platte). Polkörper: DocCheck Flexikon „Meiose“ (eine Eizelle und 2–3 Polkörper). Fruchtfliege 4 Chromosomenpaare: Lernhelfer „Drosophila – Modellorganismus der Genetik“. Karyotyp-Bild: NHGRI-Bildergalerie (genome.gov/image-gallery: Bilder gemeinfrei, wenn nicht anders vermerkt; Credit National Human Genome Research Institute), geöffnet 2026-12-13. Nur Fakten übernommen, keine Sätze. Ungeprüft: DNA-Zahlen aus einer Primärquelle.

## Adding a chapter or round

1. Kompetenz in der Karte `biologie.json` wählen (ID und „Ich kann“ unverändert). 2. Ordner `src/<kapitel>/` mit `chapter.yaml` anlegen, in `src/app.yaml` unter `chapters` eintragen. 3. Seiten-YAML einer bestehenden Seite kopieren, Abschnitts-IDs behalten. 4. Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung ausfüllen. 5. Übungen nach den Mustern, `phasen.yaml`/`basen.yaml` erweitern. 6. `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Nachträge 4 und 7 des Epics: keine triviale Übung; Struktur und Funktion vor jeder Frage dazu.
- Zoom: kein MikroskopZoom, sondern `figure` mit `images/zoom-leiste-nm.svg` (aus #414).
- Mikrofotos: Commons-API drosselt (429); Dateien von upload.wikimedia.org holen, Lizenz je Datei prüfen, Maßstab fehlt bei der Quelle (so im Alt-/Bildtext sagen).
- Antwortoptionen: richtige Option nie die längste, Plätze gleichmäßig verteilt (Skript prüft das).
- `lernapps create` bricht ab, wenn `.epic/` im Ordner liegt: kurz wegschieben.
