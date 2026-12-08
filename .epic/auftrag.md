# Auftrag: lernapps/apps#404

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Im Zellkern: DNA, Chromosomen und Zellteilung

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, dass im Zellkern die Erbinformation als DNA liegt, wie sie in Chromosomen verpackt ist und wie sie bei Mitose und Meiose an neue Zellen weitergegeben wird.

| | |
|---|---|
| Explainer | Strang-App `biologie/zellen` (Strang „Lebewesen bestehen aus Zellen“) |
| Stufen | 9-10 |
| Kapitel · Bausteine | 2 · 4 |

## Didaktik
Der **Zoom** aus #403 geht weiter, jetzt unter die Grenze des Lichtmikroskops: Zellkern → Chromosom → DNA-Faden → Strickleiter. Wo man nichts mehr sieht, übernehmen **Modelle zum Bauen und Bewegen**: eine DNA-Leiter zum Zusammensetzen, Chromosomen als farbige Stäbchen, die man selbst durch die Phasen der Teilung schiebt. Mitose und Meiose laufen nebeneinander, damit der Unterschied sichtbar wird.

## Abgrenzung
Hier geht es um Bau und Weitergabe der Erbinformation in der Zelle. Nicht hier: wie Gene über Proteine Merkmale bestimmen und wie Merkmale vererbt werden (#409, Strang Vielfalt), Mutation als Quelle der Variation (#408), Befruchtung (#413). Ein eigener Explainer statt weiterer Kapitel von #403, weil die Meiose auf der Befruchtung aufbaut: So kommt #404 nach #413, #403 davor.

## Kapitel

### 1 · Im Zellkern: DNA und Chromosomen (9-10)
Ich kann den Bau der DNA mit einem Modell beschreiben und erklären, wie sie in Chromosomen verpackt ist.

*Führt die Modelle ein und greift den Zoom aus #403 auf: Zellkern → Chromosom → DNA-Faden → Strickleiter mit Basenpaaren. Ein Bau-Modell der DNA (Leiter, Basen passen nur paarweise) wird interaktiv zusammengesetzt; das Aufwickeln zum Chromosom zeigt eine Animation (Faden auf Spule).*

Bausteine: [DNA-Modell](https://lernapps.net/apps/map/biologie/c/dna-modell/) · [Bau der Chromosomen](https://lernapps.net/apps/map/biologie/c/chromosomen/)

### 2 · Zellteilung: Mitose und Meiose (9-10)
Ich kann den Ablauf von Mitose und Meiose beschreiben und erklären, warum Körperzellen gleiche und Keimzellen halbe Chromosomensätze bekommen.

*Erweitert das Modell zu einem Film: Die Chromosomen aus dem vorigen Kapitel werden zu farbigen Stäbchen, die man selbst durch die Phasen schiebt. Mitose und Meiose laufen nebeneinander, damit der Unterschied sichtbar wird (zwei gleiche Zellen gegen vier Keimzellen mit halbem Satz).*

Bausteine: [Zellzyklus und Mitose](https://lernapps.net/apps/map/biologie/c/mitose/) · [Meiose](https://lernapps.net/apps/map/biologie/c/meiose/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/zellen`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 4 Bausteine.
- `lernapps check` meldet keine Fehler.
