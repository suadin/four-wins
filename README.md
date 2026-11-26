# four-wins

Vier gewinnt im Browser mit Angular und NgRx Signals: 1 gegen 1 am selben Gerät
oder gegen eine KI, inklusive dunklem Power-Stein.

## Start

```sh
./start.sh
```

Danach <http://localhost:4200/> öffnen. Fehlende Abhängigkeiten installiert das
Skript automatisch.

## Aufbau

| Pfad | Zweck |
| --- | --- |
| `site/` | Angular-Quellcode |
| `public/` | Icon und Favicon |
| `tests/` | Unit- und E2E-Tests mit Reports |
| `dist/` | Build-Ergebnis, nicht im Repo |

Die Konfigurationsdateien im Wurzelverzeichnis bleiben dort, weil Angular CLI,
pnpm und TypeScript sie dort suchen.

## Tests

```sh
pnpm install
pnpm unit    # tests/report/unit/index.html
pnpm e2e     # tests/report/e2e/index.html, mit Videos
pnpm check   # beides
pnpm format  # Prettier-Prüfung
```

## Veröffentlichen

Push auf `main` veröffentlicht die Seite inklusive Reports auf GitHub Pages.
`./deploy.sh` baut dieselbe Fassung lokal zur Kontrolle.

Live: <https://suadin.github.io/four-wins/>

## Lizenz

MIT, siehe [LICENSE](LICENSE).
