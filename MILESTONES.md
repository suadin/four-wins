# Meilensteine

Die Meilensteine folgen der tatsächlichen Git-Historie. Abgeschlossene Phasen
haben einen eigenen Commit-Bereich; künftige Arbeiten sind ausdrücklich als
Vorschlag gekennzeichnet.

## M1 – Spielgrundlage

**Status:** abgeschlossen  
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
**Commits:** `47d7e2f` bis `6aa2df9`

Wesentliche Commits:

- `47d7e2f` – 2×2-Block als zweite Siegbedingung
- `f189abb` – einmaliger dunkler Power-Stein
- `6aa2df9` – nur eine Scheibe pro Power-Stein umwandeln

**Ergebnis:** Zwei Siegbedingungen und ein kontrollierbar einsetzbarer
Power-Stein.

## M3 – Dokumentation und Testvertrag

**Status:** abgeschlossen  
**Commits:** `20aa961` bis `255754f`

Wesentliche Commits:

- `20aa961` – Dokumentationsansicht, Footer und Engine-Tests
- `2749fa7` – Navigation durch Reader-Abschnitte
- `132f270` – vollständiger Vertragstest mit E2E und Coverage
- `255754f` – Source Maps vor dem Stoppen des Dev-Servers cachen

**Ergebnis:** Dokumentierte Spiel- und Dokumentationsflächen sowie stabile
Engine-, Vertrags- und E2E-Tests.

## M4 – Basic Specs und CI

**Status:** abgeschlossen  
**Commits:** `9e1f9c3` bis `db744f5`

Wesentliche Commits:

- `9e1f9c3` – Basic Specs 1.0.0 und festgepinnte Conformance-Prüfung
- `145b136` – Update-Workflow und Flottenreport
- `5fe345e` – Versionsfooter und Changelog-first-Specs
- `82147db` – Basic Specs 1.1.1
- `85dac59` – Basic Specs 1.2.0 synchronisiert
- `db744f5` – CI-Einstellung kommt aus dem Standard

**Ergebnis:** Gemeinsame Prüfungen, Versionsanzeige und automatisierte
Standard-Updates.

## M5 – Angular Material und Aufräumen

**Status:** abgeschlossen  
**Commits:** `d92b533` bis `b1af523`

Wesentliche Commits:

- `d92b533` – Migration auf das Norm-Paket
- `6d4db9d` – übernommene Norm-Farbpalette
- `fc34436` – Norm-Version fixiert und CI ergänzt
- `2456590` – Norm/Basic-Specs entfernt, Angular Material und Screencast-Journey
- `b1af523` – feste Ordner, Lizenz und Skripte vereinheitlicht

**Ergebnis:** Klare Projektstruktur, Angular-Material-Oberfläche,
Playwright-Videos und einheitliche Veröffentlichung.

## M6 – Barrierefreiheit und Spielpflege

**Status:** Vorschlag, noch keine Commits

Geplante Arbeiten:

- Vollständige Tastaturbedienung und sichtbare Fokuszustände
- Screenreader-taugliche Spielzustände und Meldungen
- Touch-Bedienung auf kleinen Displays verbessern
- KI-Schwierigkeitsgrade und nachvollziehbare Züge ergänzen
- Performance und Offline-Fähigkeit als PWA prüfen

**Abschlusskriterien:** Das Spiel ist ohne Maus bedienbar, Zustände werden
barrierefrei vermittelt und die KI-Stufen sind dokumentiert und getestet.

## Regeln

- Issues und Pull Requests referenzieren `M1`–`M6`.
- Status und Commit-Bereich werden bei einem neuen Meilenstein ergänzt.
- Ein Meilenstein wird erst nach erfüllten Abschlusskriterien geschlossen.
- Repository-Dokumentation und GitHub-Meilensteine werden synchron gehalten.
