# Four Wins

Vier gewinnt im Browser (Angular, NgRx Signals) — 1 gegen 1 am selben Gerät oder
gegen eine KI, inklusive dunklem Power-Stein.

## Aufbau

| Pfad | Zweck |
| --- | --- |
| `site/` | Quellcode der App (Angular) |
| `public/` | Unveränderte Dateien, die 1:1 in den Build kopiert werden (Icon, Favicon) |
| `tests/` | Unit- und E2E-Tests, Reports und Report-Übersicht |
| `dist/` | Build-Ergebnis, entsteht bei `pnpm build` (nicht im Repo) |

Die Konfigurationsdateien im Wurzelverzeichnis (`angular.json`, `package.json`,
`pnpm-lock.yaml`, `tsconfig*.json`) gehören dorthin: Angular CLI, pnpm und der
TypeScript-Server suchen sie ausschließlich im Projekt-Wurzelverzeichnis.

## Lokal starten

```sh
./start.sh   # oder: pnpm install && pnpm start
```

Danach <http://localhost:4200> öffnen. `start.sh` installiert die
Abhängigkeiten, wenn `node_modules` noch fehlt.

## Tests

```sh
pnpm install
pnpm unit          # Vitest, Report: tests/report/unit/index.html
pnpm e2e           # Playwright mit Video, Report: tests/report/e2e/index.html
pnpm check         # beides
pnpm format        # Prettier-Prüfung
pnpm pages         # Produktiv-Build für GitHub Pages inklusive Reports
```

## Veröffentlichen

Jeder Push auf `main` lässt die Workflows testen und die Seite nach GitHub Pages
deployen. Die Reports landen im Build unter `test/` und sind im Footer der Seite
verlinkt.

Live: <https://suadin.github.io/four-wins/>

## Lizenz

MIT, siehe [LICENSE](LICENSE).
