# Meilensteine

Die Meilensteine folgen der tatsächlichen Git-Historie. Abgeschlossene Phasen
haben einen eigenen Commit- und Datumsbereich; künftige Arbeiten sind ausdrücklich
als Vorschlag gekennzeichnet.

## M1 – Spielgrundlage

**Status:** abgeschlossen  
**Zeitraum:** 26.09.2026  
**Commits:** `c36f52d` bis `d59ed25`

Die ersten fünf Commits bauen die gleiche Grundlage schrittweise auf:

- Angular 22, Signals und NgRx Signal Store
- 1 gegen 1 am selben Gerät
- Spiel gegen KI
- GitHub-Pages-Veröffentlichung
- OpenAPI-Dokumentation

**Ergebnis:** Lauffähiges Vier-gewinnt-Spiel mit Grundarchitektur und erster
Veröffentlichung.

## M2 – Spielregeln und Power-Stein

**Status:** abgeschlossen  
**Zeitraum:** 26.09.–16.10.2026  
**Commits:** `47d7e2f` bis `6aa2df9`

Wesentliche Commits:

- `47d7e2f` – 2×2-Block als zweite Siegbedingung
- `f189abb` – einmaliger dunkler Power-Stein
- `6aa2df9` – nur eine Scheibe pro Power-Stein umwandeln

**Ergebnis:** Zwei Siegbedingungen und ein kontrollierbar einsetzbarer
Power-Stein.

## M3 – Dokumentation, Testvertrag und Standard-Experiment

**Status:** abgeschlossen  
**Zeitraum:** 26.10.–22.11.2026  
**Commits:** `20aa961` bis `b1af523`

Wesentliche Commits:

- `20aa961` – Dokumentationsansicht, Footer und Engine-Tests
- `2749fa7` – Navigation durch Reader-Abschnitte
- `132f270` – vollständiger Vertragstest mit E2E und Coverage
- `255754f` – Source Maps vor dem Stoppen des Dev-Servers cachen
- `9e1f9c3` – Basic Specs 1.0.0 und festgepinnte Conformance-Prüfung
- `145b136` – Update-Workflow und Flottenreport
- `5fe345e` – Versionsfooter und Changelog-first-Specs
- `85dac59` – Basic Specs 1.2.0 synchronisiert
- `db744f5` – CI-Einstellung kommt aus dem Standard
- `d92b533` – Migration auf das Norm-Paket
- `fc34436` – Norm-Version fixiert und CI ergänzt
- `2456590` – Norm/Basic-Specs entfernt, Angular Material und Screencast-Journey
- `b1af523` – feste Ordner, Lizenz und Skripte vereinheitlicht

**Ergebnis:** Dokumentation und Testvertrag als Grundlage für gemeinsame
Standards angelegt, Basic Specs und Norm erprobt, anschließend wieder entfernt
und die App auf Angular Material mit klarer Projektstruktur zurückgeführt.

**Erkenntnis:** Norm und Basic Specs haben für diese kleine App mehr indirekte
Struktur erzeugt, als sie Nutzen gebracht haben. Dokumentation und Testverträge
bleiben wichtig; die eigene Standard-Schicht nicht.

## M4 – Dokumentation und lokaler Pages-Build

**Status:** abgeschlossen  
**Zeitraum:** 26.11.2026  
**Commit:** `c1d99c2`

- README auf Start, Aufbau, Tests und Veröffentlichung verkürzt
- Lokaler `deploy.sh` für den GitHub-Pages-Build ergänzt
- Dokumentation an die tatsächlichen Skripte angepasst

**Ergebnis:** Veröffentlichung ist lokal kontrollierbar und die README bleibt
kurz und bedienungsnah.

## M5 – Barrierefreiheit und Spielpflege

**Status:** Vorschlag, noch keine Commits  
**Zeitraum:** ab 26.11.2026

Geplante Arbeiten:

- Vollständige Tastaturbedienung und sichtbare Fokuszustände
- Screenreader-taugliche Spielzustände und Meldungen
- Touch-Bedienung auf kleinen Displays verbessern
- KI-Schwierigkeitsgrade und nachvollziehbare Züge ergänzen
- Performance und Offline-Fähigkeit als PWA prüfen

**Abschlusskriterien:** Das Spiel ist ohne Maus bedienbar, Zustände werden
barrierefrei vermittelt und die KI-Stufen sind dokumentiert und getestet.

## Regeln

- Issues und Pull Requests referenzieren `M1`–`M5`.
- Status, Commit-Bereich und Zeitraum werden bei einem neuen Meilenstein ergänzt.
- Ein Meilenstein wird erst nach erfüllten Abschlusskriterien geschlossen.
- Repository-Dokumentation und GitHub-Meilensteine werden synchron gehalten.
