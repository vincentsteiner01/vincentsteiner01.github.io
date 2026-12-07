#!/bin/bash
# Screenshot-Helfer (Headless-Chrome über das DevTools-Protokoll, parallel nutzbar).
#   design/shot.sh <url> <ausgabe.png> [breite] [hoehe] [optionen]
# Optionen:
#   --full              ganze Seite aufnehmen
#   --mobile            Touch-/Mobil-Emulation (echte schmale Breiten, z. B. 390)
#   --scroll=<css|y>    vor der Aufnahme zu einem Element (CSS-Selektor) oder einer Y-Position scrollen
#   --eval=<js>         JavaScript vor der Aufnahme ausführen (z. B. Menü öffnen)
#   --tab=<n>           n-mal Tab drücken (Fokuszustände prüfen)
#   --info=<js>         JavaScript auswerten und Ergebnis als JSON ausgeben
#   --wait=<ms>         zusätzliche Wartezeit nach dem Laden
#   --settle=<ms>       Wartezeit nach dem Scrollen (Standard 1200)
# Robust bei vielen parallelen Läufen: wartet auf load, Schriften und zwei Animation-Frames;
# --scroll springt ohne sanftes Scrollen und prüft, ob die Position erreicht ist (sonst neuer Versuch).
DIR="$(cd "$(dirname "$0")" && pwd)"
exec /Users/vincent/.nvm/versions/node/v24.22.0/bin/node "$DIR/shot.mjs" "$@"
