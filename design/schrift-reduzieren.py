import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

src_dir = sys.argv[1]
out_dir = sys.argv[2]
# Zeichen: Basic Latin, Latin-1, deutsche Typografie
unicodes = list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + [
    0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2022, 0x2026,
    0x2009, 0x202F, 0x2039, 0x203A, 0x20AC, 0x2212, 0x2192, 0x2190, 0x00D7, 0x2032, 0x2033, 0x1E9E,
]
for stil in ("normal", "italic"):
    f = TTFont(f"{src_dir}/fraunces-latin-full-{stil}.woff2")
    print(stil, [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in f["fvar"].axes], len(f.getGlyphOrder()), 'Glyphen')
    if 'GSUB' in f:
        print('  GSUB-Features:', sorted({fr.FeatureTag for fr in f['GSUB'].table.FeatureList.FeatureRecord}))
    neu = instancer.instantiateVariableFont(f, {"SOFT": 100, "WONK": 0})
    opts = subset.Options()
    opts.layout_features = ['rvrn', 'kern', 'liga', 'calt', 'locl', 'lnum', 'tnum', 'pnum', 'onum', 'ccmp', 'mark', 'mkmk', 'case', 'frac']
    opts.flavor = 'woff2'
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    opts.glyph_names = False
    opts.hinting = False
    opts.desubroutinize = True
    for g in neu.getGlyphOrder():
        neu['gvar'].variations.setdefault(g, [])
    s = subset.Subsetter(opts)
    s.populate(unicodes=unicodes)
    s.subset(neu)
    print(" ->", [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in neu["fvar"].axes], len(neu.getGlyphOrder()), 'Glyphen')
    neu.flavor = "woff2"
    ziel = f"{out_dir}/fraunces-weich-{stil}.woff2"
    neu.save(ziel)
    print(" gespeichert", ziel)
