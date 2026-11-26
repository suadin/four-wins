#!/bin/sh
# Baut die GitHub-Pages-Fassung lokal: Production-Build plus Test-Reports.
# Veröffentlicht wird automatisch — jeder Push auf main läuft
# .github/workflows/deploy.yml und legt dist/ auf GitHub Pages ab.
# Dieses Skript ist die lokale Kontrolle davor.
set -e
cd "$(dirname "$0")"
pnpm pages
echo "Gebaut nach dist/four-wins/browser/ — Push auf main veröffentlicht."
