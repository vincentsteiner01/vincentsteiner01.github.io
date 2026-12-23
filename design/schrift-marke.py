"""
Wortmarken-Schrift: Fraunces Weich, beschnitten auf die Zeichen der Wortmarke.

Seit der Schriftwahl vom 23.12.2026 (Richtung A, Manrope für Überschriften) steht Fraunces nur noch in
der Wortmarke („Fuhlsbüttel“ in Kopfzeile, Fußzeile und Vorschaubild). Statt der ganzen Datei (60 KB)
lädt die Website nur diese Glyphen; Gewicht und optische Größe bleiben variabel.

Aufruf (fontTools, z. B. pip install fonttools brotli):
    python3 design/schrift-marke.py
    python3 design/schrift-marke.py "Fuhlsbüttel"      # anderer Text, z. B. bei neuem Praxisnamen

Quelle: src/assets/schriften/fraunces-weich-normal.woff2 (aus design/schrift-reduzieren.py)
Ziel:   src/assets/schriften/fraunces-marke.woff2
"""
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset

wurzel = Path(__file__).resolve().parent.parent
quelle = wurzel / "src/assets/schriften/fraunces-weich-normal.woff2"
ziel = wurzel / "src/assets/schriften/fraunces-marke.woff2"
text = sys.argv[1] if len(sys.argv) > 1 else "Fuhlsbüttel"

f = TTFont(quelle)
opts = subset.Options()
opts.layout_features = ["kern", "liga", "rvrn", "ccmp", "locl"]
opts.flavor = "woff2"
opts.name_IDs = ["*"]
opts.notdef_outline = True
opts.glyph_names = False
opts.hinting = False
s = subset.Subsetter(opts)
# Leerzeichen dazu, damit der Browser bei Umbrüchen nicht auf eine andere Schrift ausweicht
s.populate(text=text + " ")
s.subset(f)
f.flavor = "woff2"
f.save(ziel)
achsen = [(a.axisTag, a.minValue, a.maxValue) for a in f["fvar"].axes]
print(f"{ziel.relative_to(wurzel)}: {len(f.getGlyphOrder())} Glyphen, {ziel.stat().st_size} Bytes, Achsen {achsen}")
