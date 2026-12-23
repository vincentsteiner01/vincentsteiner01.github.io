# Bausteine – Referenz

Designsystem der Website „Internistische Hausarztpraxis Fuhlsbüttel“: Sand als Grund, Dunkelblau für Text und ruhige Flächen, Petrol/Türkis für Aktionen. Überschriften in Manrope, Text in Figtree, die Wortmarke „Fuhlsbüttel“ in Fraunces (weich). Alles Vanilla-CSS und Astro-Bausteine, keine externen Anfragen.

**Live ansehen:** `/entwurf/bausteine/` (alle Bausteine, Formular, Tabellen, Prosa) · `/entwurf/logos/` (Signets)

```
src/styles/tokens.css      Farben, Schriftgrade, Abstände, Radien, Schatten, Bewegung
src/styles/basis.css       Reset, Typografie, Hilfsklassen, .prosa
src/styles/bausteine.css   Knopf, Chip, Karte, Hinweis, Pruefen, Formular, Tabellen
src/layouts/Basis.astro    HTML-Gerüst mit Kopfzeile, Fußzeile, Aktionsleiste
src/components/*.astro     Bausteine (unten)
src/lib/                   ginkgo.ts · icons.ts · zeiten.ts · schema.ts · aerztinnen.ts · text.ts · recht.ts
src/scripts/seite.ts       Menü, „Heute“, Kopieren, Dateiliste, Einblenden, Prüf-Marken,
                           Akkordeon-Anker, Sprungmarken, Trennhilfe für Überschriften
src/scripts/einwilligung.ts  Einwilligung für die Google-Karte (localStorage, Ereignisse)
src/data/praxis.ts         Praxisdaten (einzige Quelle für Name, Adresse, Zeiten, Links)
src/inhalte/               Texte (nur lesen)
```

## Regeln in Kürze

- Jede Seite beginnt mit `<Basis titel beschreibung>` und einem `<SeitenKopf>`; danach folgen `<Abschnitt>`e. Die Seite endet in der Regel mit `<TerminBand />`.
- Genau eine `h1` pro Seite (kommt aus `SeitenKopf`). Abschnitte tragen `h2`, darin `h3`. Schriftgrad und Ebene sind getrennt: `.titel-1` bis `.titel-4` setzen nur das Aussehen.
- Betonung (aufrecht, in Petrol) höchstens einmal pro Überschrift (Prop `betonung`). Keine Kursive in der Titelschrift: Manrope hat keine, `font-synthesis-style: none` verhindert eine künstliche. `h2` stehen ohne Schlusspunkt.
- Praxisdaten nie abtippen – immer aus `praxis.ts` lesen. Zeitspannen mit `spanne()` aus `lib/zeiten.ts` oder in `<span class="zeit">` setzen (bricht nie um).
- Unbestätigtes nur über `<Pruefen text={…} />` zeigen. `offen`-Listen aus den Inhaltsmodulen nie ausgeben.
- Texte aus `src/inhalte/` sind reiner Text mit geschützten Leerzeichen – einfach ausgeben: `{absaetze.map((a) => <p>{a}</p>)}`. Bausteine schützen ihre Texte selbst vor schlechten Umbrüchen (`fest()`, `titelText()` aus `lib/text.ts`); in eigenem Seiten-Markup diese Helfer selbst benutzen.
- Überschriften trennen nicht automatisch (`hyphens: manual`). Lange Wörter in eigenen Überschriften mit `titelText()` ausgeben – dann trennen sie an der Wortfuge („Eignungs-/untersuchungen“).
- Lesetext nie kleiner als 17 px (`.klein`), Hilfstext 16 px (`.mini`). Klickflächen mindestens 44 px hoch. Zeilenlänge 45–75 Zeichen: Fließtext in `.prosa`, `.vorspann` oder mit `max-width: 36–40em`.
- Bewegung: eine Dauer `var(--dauer)` (240 ms), eine Kurve `var(--kurve)`. Nur Farbe, Unterstreichung, leichte Verschiebung.
- Eigene Stile in `<style>` der Seite sind in Ordnung; Farben, Abstände und Radien immer über die Tokens.
- Achtung Astro-Scoping: Um das Wurzelelement eines Bausteins aus der Seite heraus zu gestalten, `:global(.klasse)` benutzen oder den Baustein in ein eigenes Element setzen.

## Layout `Basis.astro`

```astro
---
import Basis from '../layouts/Basis.astro';
---
<Basis titel="Leistungen" beschreibung="120–155 Zeichen …">
  …
</Basis>
```

| Prop | Typ | Zweck |
|---|---|---|
| `titel` | string | Seitentitel; „ \| Hausarztpraxis Fuhlsbüttel“ wird angehängt – außer „Fuhlsbüttel“ steht schon im Titel. Höchstens 60 Zeichen (gerendert; Ausnahme /leistungen/eignung-atteste/ mit 61, die Build-Prüfung meldet ab 65) |
| `beschreibung` | string | Meta-Description |
| `pfad?` | string | Pfad für Canonical und aktiven Navigationspunkt (Standard: aktuelle Adresse) |
| `noindex?` | boolean | Seite nicht indexieren (404, Danke, Fehler) – dann auch ohne Canonical und `og:url` |
| `schema?` | Objekt oder Array | JSON-LD aus `lib/schema.ts`, z. B. `[websiteSchema(), ...praxisSchema()]` oder `[seitenSchema({ pfad, name, beschreibung, art?, fragen? }), ...brotkrumenSchema(krumen)]` (`brotkrumenSchema` liefert eine Liste, leer bei `BROTKRUMEN = false`) |
| `servicePille?` | boolean | `false` blendet das Service-Dock unten rechts aus (auf /service/ ohnehin nie) |
| `aktionsleiste?` | boolean | `false` blendet die fixe Leiste (Anrufen · Termin · Rezept) unter 600 px aus. Für Formulare besser `data-leiste-weicht` am Bereich: Die Leiste gleitet weg, solange er im Bild ist |

Enthalten sind Sprunglink, Einwilligungsbanner für die Google-Karte (nur bei `praxis.karten.laden = 'einwilligung'`), Kopfzeile, `<main id="inhalt">`, Fußzeile, Aktionsleiste, ServicePille (ab 600 px, nicht auf /service/), Schriften (vorgeladen), Favicon, Open Graph mit Vorschaubild (`public/og/praxis.png`, 1200 × 630, Vorlage `/entwurf/vorschaubild/`). Bei `ENTWURF === true` tragen alle Seiten `noindex, nofollow` und `<html data-entwurf>` (kein sichtbares Banner mehr).

## Tokens (Auszug)

| Farbe | Wert | Einsatz |
|---|---|---|
| `--sand-50` / `-100` / `-200` | #FBF8F2 / #F6F0E6 / #EDE3D2 | helle Fläche / Seitengrund / tiefes Band |
| `--sand-300` / `-400` / `-600` | #DCCDB4 / #C4B08D / #857863 | Dekor / Dekor / Feldränder |
| `--blau-900` / `-800` / `-700` / `-500` | #14263F / #1D3350 / #2A4263 / #45566F | Text und Tafel / Flächen auf Blau / Hover / Sekundärtext |
| `--petrol-800` / `-700` / `-600` | #124B54 / #176B6D / #1F7F80 | Hover / Knopf und Links / Grafik |
| `--tuerkis-500` … `-50` | #2F8F92 · #3FA7A3 · #8CCFCB · #BFE1DC · #D5ECE8 · #E6F2EE | Grafik … zarte Flächen |
| `--ok` `--warn` `--fehler` (+ `-grund`) | | Zustände |

Bedeutungen, die sich auf dunklem Grund automatisch umstellen (Klasse `.auf-dunkel`): `--text`, `--text-weich`, `--akzent`, `--akzent-stark`, `--linie`, `--linie-zart`, `--fokus`, `--flaeche`.

Kontraste (WCAG 2.2, gerechnet): Text auf Sand 12,0–14,4 · Sekundärtext 5,9–7,0 · Petrol-700 auf Sand/Türkis 4,9–5,9 · Weiß auf Petrol-700 6,25 · Sand auf Dunkelblau 13,4 · Türkis-300 auf Dunkelblau 8,6 · Sekundärtext auf Dunkelblau 8,9. Nicht kombinieren: Petrol auf Dunkelblau, Türkis-500 als Text.

Schrift: `--fs-display` (Startseiten-H1) · `--fs-h1` … `--fs-h4` · `--fs-vorspann` · `--fs-text` 18 px · `--fs-klein` 17 px · `--fs-mini` 16 px · `--fs-label` 14 px (Versalien).
Raum: `--rand` (Seitenrand) · `--breite` 80rem · `--breite-schmal` 60rem · `--breite-text` 44rem · `--spalt` (Raster) · `--abschnitt` / `--abschnitt-klein` · `--raum-1…8` · `--kopf-h`.
Form: `--r-s` 10 px · `--r-m` 18 px · `--r-l` 28 px · `--r-xl` 40 px · `--r-pille` · `--schatten-weich` · `--schatten-karte`.

## CSS-Hilfsklassen

| Klasse | Wirkung |
|---|---|
| `.huelle`, `.huelle--schmal`, `.huelle--text` | zentrierte Inhaltsbreite mit Seitenrand |
| `.titel-display`, `.titel-1` … `.titel-4` | Überschriften-Stil unabhängig vom Element |
| `.dachzeile` (`--ohne-strich`) | kleine Zeile in Versalien über Überschriften (Petrol, mit Strich). Raster statt Flex: lange Wörter laufen nie über; unter 380 px kürzerer Strich und Trennung erlaubt |
| `.etikett` | Beschriftung in Versalien (Sekundärfarbe), z. B. über Blöcken |
| `.vorspann` | Einleitung, größer, Sekundärfarbe, max. 36em |
| `.klein` · `.mini` · `.weich` · `.zaehler` · `.mitte` | 17 px · 16 px · Sekundärfarbe · leise Zählzeile („12 Fragen“; bis 23.12.2026 `.kursiv-serif`) · zentriert |
| `.zeit` · `.ziffern` · `.nicht-umbrechen` | Zeitspanne (nowrap, Tabellenziffern) · Tabellenziffern · nowrap |
| `.link` · `.textlink` | Link im Text · eigenständiger Link mit Pfeil (`<Icon name="pfeil" />` dahinter) |
| `.stapel` (`--eng`, `--weit`, `--gestreckt`) | Kinder untereinander mit gleichem Abstand |
| `.reihe` | Kinder nebeneinander, brechen um (Knopfgruppen) |
| `.raster-2` · `.raster-3` · `.raster-4` | gleich breite Spalten, mobil einspaltig |
| `.haelften` (`--gleich`) | zwei Spalten 5:6 bzw. 1:1 ab 900 px |
| `.mit-seitenleiste` + `.seitenleiste` | Inhalt links, klebende Seitenleiste rechts ab 960 px |
| `.strich-liste` · `.haken-liste` · `.nummern-liste` | Listen mit Strich (2 px, am Pixelraster – überall gleich kräftig), Haken, nummerierten Kreisen |
| `.faktenliste` | `<dl>` mit `<div><dt>…</dt><dd>…</dd></div>`: Begriff links, Wert rechts. Alle Zeilen teilen eine Begriffsspalte (Subgrid), die mindestens so breit ist wie das längste Wort – Begriffe trennen nie mitten im Wort. Die `dl` ist Container `faktenliste`: unter 26rem (und unter 480 px Bildschirm) stehen Begriff und Wert untereinander |
| `.punktliste` | Kurzliste mit Punktlinie: `__name`, `__punkte`, `__wert` |
| `.karte` (`--link`, `--schatten`, `--sand`, `--tuerkis`) | Karte; Teile `__icon`, `__titel`, `__text`, `__fuss` |
| `.chips` | Reihe aus Chips |
| `.chip--link` | Chip als Link (Klickfläche 44 px über `::after`, Hover Dunkelblau) – am besten über `<Chip href>` |
| `.hinweis--gross` | große Hinweisbox – am besten über `<Hinweis groesse="gross">` |
| `.trennt` | setzt `seite.ts` an Überschriften, in denen ein Wort ohne weiche Trennstelle nicht in die Zeile passt: nur dort trennt der Browser automatisch |
| `.anruf` | Anruf-Link mit rundem Icon (`__icon`, `__text`, `__wort`, `__nummer`) |
| `.prosa` | Fließtext für Markdown: h2, h3, p, ul, ol, a, table, blockquote, `mark`. Zeilenlänge 37rem (65–75 Zeichen); automatische Trennung nur unter 768 px; Links trennen nie, lange Adressen dürfen umbrechen (`overflow-wrap: anywhere`), `tel:`-Links nie |
| `.nur-vorlesen` | nur für Screenreader |
| `.auf-dunkel` | stellt Farben für dunklen Grund um |
| `data-einblenden` | sanftes Einblenden beim Scrollen (nur Zugabe, ohne JS sichtbar) |
| `[data-kopieren]` | Kopier-Knöpfe sind ohne JavaScript automatisch unsichtbar (`html:not(.js)`) |

## Bausteine

### Abschnitt
Seitenabschnitt mit Grund, Breite und Rhythmus.
`grund` sand · hell · sandtief · tuerkis · dunkel — `breite` normal · schmal · text — `abstand` normal · klein · kein — `gefasst` (Fläche als gerundete Tafel statt Band) — `id` — `titelId` (id der Überschrift) — `label` — `als` section · div · aside · article — `class`
```astro
<Abschnitt id="ablauf" grund="hell" titelId="ablauf-titel"> … </Abschnitt>
<Abschnitt grund="tuerkis" gefasst> … </Abschnitt>
```
Rhythmus: Gründe abwechseln (sand → hell → sand → sandtief …); höchstens eine Türkis-Fläche und eine dunkle Fläche pro Seite.

### AbschnittsKopf
`dachzeile?` — `titel` — `betonung?` (Wortgruppe aus dem Titel, aufrecht in Petrol) — `text?` — `ebene` h1 · h2 · h3 (Standard h2) — `grad?` display · 1 · 2 · 3 — `anordnung` gestapelt · geteilt · mitte — **`ausrichtung?` unten · oben** (nur geteilt; Standard unten = Text auf Höhe der letzten Titelzeile, oben = kein Loch über dem Text bei langer Einleitung oder Ein-Wort-Titel) — `id?` — `class?` — Slot: Zusätzliches unter dem Text — **Slot `rechts`**: freier Inhalt rechts (z. B. Sprungmarken); Text und Standard-Slot stehen dann links unter dem Titel.
```astro
<AbschnittsKopf dachzeile="Ablauf" titel="So läuft der Check-up ab" betonung="Check-up" text="…" id="ablauf-titel" />
<AbschnittsKopf dachzeile="Team" titel="Wer Sie bei uns erwartet" text="…" anordnung="geteilt" ausrichtung="oben" />
<AbschnittsKopf titel="Voraussichtliche Kosten" text="…" anordnung="geteilt" ausrichtung="oben" id="kosten-titel">
  <Sprungmarken slot="rechts" eintraege={gruppen} ton="hell" />
</AbschnittsKopf>
```
Titel laufen durch `titelText()` (weiche Trennstellen an Wortfugen), Dachzeile und Text durch `fest()`.
Der Kopf bringt unten Abstand mit. Soll er entfallen: `class="x"` und in der Seite `:global(.x) { margin-bottom: 0 }`.

### SeitenKopf
Kopf jeder Unterseite. `brotkrumen?` `{ titel, href? }[]` (ohne „Startseite“, letzter Eintrag = aktuelle Seite) — `dachzeile?` — `titel` — `betonung?` — **`untertitel?`** (leisere Zeile in der Titelschrift direkt unter der H1, z. B. der Claim eines Leistungsbereichs) — `text?` — `deko?` (Ginkgo-Zeichnung, Standard an) — `grund?` sand · sandtief · tuerkis · hell — Slot: Knöpfe, Chips oder `<Sprungmarken>` — **Slot `motiv`**: eigenes Bild statt der Zeichnung (ab 900 px rechts neben dem Text, darunter klein über der Brotkrumen-Zeile) — **`hintergrund?`** (`Bild`, seit 25.11.2026): Foto ganzflächig und sehr zart hinter dem ganzen Kopf (Deckkraft über `--hintergrund-deckkraft`, Standard 0.16, zur Textseite auf etwa ein Drittel auslaufend, multipliziert, alt="") mit `hintergrundFokus?` (object-position) – auf den sechs Leistungsseiten — **`foto?`** (`Bild`): gerundetes Foto rechts neben dem Text (ab 960 px eigene Spalte), darunter nach dem Text in voller Breite – auf `/selbstzahler/`. Je Seite nur eine Bildart; `foto` hat Vorrang vor `motiv`. Die Brotkrumen rendert der Kopf nur bei `BROTKRUMEN = true`.
- Die Zeichnung steht nur ab 900 px im Freiraum rechts (der Text lässt ihr dann Platz, zwischen 900 und ca. 1200 px etwas schmaler); darunter entfällt sie – sie liegt nie hinter Text.
- Brotkrumen: Der Trenner „›“ steht am Ende der Krume – bricht die Zeile um, bleibt er am Zeilenende.
- Titel und Untertitel laufen durch `titelText()`, Dachzeile und Text durch `fest()`.
```astro
<SeitenKopf brotkrumen={[…]} dachzeile={`Leistungen · ${b.nummer}`} titel={b.titel} untertitel={b.claim} />
<SeitenKopf titel="Diese Seite gibt es nicht (mehr)" deko={false}>
  <svg slot="motiv" viewBox="0 0 280 250" aria-hidden="true">…</svg>
  <Knopf href="/" icon="haus">Zur Startseite</Knopf>
</SeitenKopf>
```
```astro
<SeitenKopf brotkrumen={[{ titel: 'Leistungen', href: '/leistungen/' }, { titel: 'Vorsorge' }]}
  dachzeile="Leistungen · 01" titel={vorsorge.titel} betonung="Früherkennung" text={vorsorge.teaser}>
  <Knopf href={termin.href} icon="kalender">{termin.label}</Knopf>
</SeitenKopf>
```

### Knopf
`href?` (Link, sonst Button) — `variante` primaer · sekundaer · ruhig — `groesse` normal · klein · gross — `icon?` — `iconEnde?` — `extern?` (neuer Tab, Kennzeichnung) — `typ?` button · submit · reset — `breit?` — weitere Attribute werden durchgereicht (`id`, `data-…`, `aria-…`, `disabled`).
```astro
<Knopf href={termin.href} extern={termin.extern} iconEnde="pfeil">{termin.label}</Knopf>
<Knopf href="/service/#anfrage" variante="sekundaer">Rezept anfragen</Knopf>
<Knopf variante="sekundaer" icon="kopieren" data-kopieren={praxis.email.rezepte}>Adresse kopieren</Knopf>
```
Pro Abschnitt höchstens ein primärer Knopf. Termin-Knöpfe immer aus `termin` (Ziel, Beschriftung, `extern`) speisen. Klassen ohne Baustein: `class="knopf knopf--primaer knopf--klein"`.
Die Beschriftung läuft durch `fest()` (Telefonnummern, „E-Mail“ brechen nie um). Bis 360 px darf die Beschriftung umbrechen; große Knöpfe (`knopf--gross`, auch im eigenen Markup) werden dort enger gesetzt und verlieren ihr führendes Icon, damit „Anrufen: 040 50 47 50“ einzeilig bleibt. Kopier-Knöpfe (`data-kopieren`) sind ohne JavaScript unsichtbar.

### Icon
`name` — `groesse?` (CSS-Länge) — `titel?` — `class?`. Namen: telefon, kalender, rezept, dokument, upload, uhr, ort, pfeil, pfeil-links, pfeil-unten, pfeil-oben, winkel, plus, minus, mail, kopieren, extern, warnung, haken, auto, parken, bus, rollstuhl, menue, schliessen, info, frage, fax, euro, person, route, herz, lupe, schild, kamera, schloss, papierkorb, **haus** (Startseite). Neue Zeichen in `src/lib/icons.ts` ergänzen (24 × 24, nur Linien).

### Signet
`variante` standard · klein · invers · invers-klein · mono — `groesse?` — `titel?`. Unter ca. 40 px die Kleinform nehmen.

### Chip
`ton` sand · tuerkis · blau · hell · linie — `icon?` — `als` span · li — **`href?`** (Chip als Link, Klickfläche 44 px, Hover Dunkelblau) — **`pfeil?`** (Pfeil am Ende, nur mit href) — **`zusatz?`** (Text nur für Screenreader, z. B. „ – zur Kostenübersicht“). Mehrere Chips in `<div class="chips">`.
Radius = halbe Mindesthöhe: einzeilig eine Pille, zweizeilig ein weich gerundetes Rechteck (keine gedrungene Kapsel). Text läuft durch `fest()`.
```astro
<Chip href="/selbstzahler/" icon="euro" pfeil zusatz=" – zur Kostenübersicht">Selbstzahlerleistung</Chip>
```

### Hinweis
`art` info · warnung · notfall · erfolg · fehler — `titel?` — `ebene?` p · h2 · h3 · h4 — `rolle?` note · alert · status — `icon?` — **`groesse?` normal · gross** (mehr Innenabstand, Titel in Serif, Text 18 px, Listen mit mehr Luft, Icon unter 600 px über dem Text). Slot: Text (Absätze, Links, Listen) – läuft durch `festHtml()`.
```astro
<Hinweis art="notfall" titel="Im Notfall">Bei Lebensgefahr wählen Sie sofort die <a href="tel:112">112</a>.</Hinweis>
<Hinweis titel="Hinweise zur Abrechnung" ebene="h3" groesse="gross"><ul class="strich-liste">…</ul></Hinweis>
```

### Pruefen
Markierung „noch zu bestätigen“, rendert nur bei `ENTWURF === true` und nur, wenn `text` gesetzt ist.
`text?` — `kurz?` (Beschriftung der Pille) — `offen?` (Prüftext sichtbar ausschreiben) — `rechts?` (Aufklapptext rechtsbündig).
```astro
<p>{leistung.kostenHinweis} <Pruefen text={leistung.pruefen} /></p>
<Pruefen text={anfahrt.pruefenParken} offen />
```
Im Fließtext die Pille (Standard), unter Blöcken und in Listen `offen`.
Der Aufklapptext bleibt immer im Bild: höchstens `min(28rem, 100vw − 2rem)` breit, höchstens `min(60vh, 26rem)` hoch (längere Texte scrollen), `seite.ts` verschiebt ihn seitlich und öffnet ihn nach oben, wenn unten kein Platz ist; unter 600 px steht er als Notiz am unteren Rand. Escape schließt ihn, Fokuswechsel ebenso. `rechts` ist nur noch die Startausrichtung.

### Foto
`format` gross · portrait · quer (alle als Kachel: Rechteck mit `--r-l`-Ecken, kein Rundbogen) — `bild?` (Eintrag aus `src/data/fotos.ts`) — `groessen?` (sizes, Standard je Format) — `vorrang?` (nur Hero: sofort laden) — `beschriftung?` (Pille unten links) — `echo?` (feine, versetzte Linie hinter der Kachel). Breite bestimmt das Elternelement.
```astro
<Foto format="gross" echo bild={fotos.hero} groessen="(min-width: 900px) 27rem, min(21rem, 100vw - 3.5rem)" vorrang />
<Foto format="portrait" bild={fotos.portraits[a.slug]} />
<Foto format="quer" motiv={2} beschriftung="Teamfoto folgt" />      ohne bild: Platzhalter
```
- **Mit `bild`**: `<picture>` über astro:assets (AVIF, WebP, JPEG; Breiten je Format bis zur Breite der Datei). Das Foto füllt die Form (`object-fit: cover`); ändert eine Seite die Form (Hero und „Wie wir arbeiten“ sind mobil quadratisch: `--form: 1`), bestimmt `fokus` aus fotos.ts den Ausschnitt. Feine Innenkante, damit helle Fotos auf Sand ihre Form behalten.
- **Symbolbilder** (`symbolbild: true`): Marke „Symbolbild“ unten links, im Alternativtext „Symbolbild: …“. Mit `beschriftung` steht stattdessen die Pille. Leerer `alt` in fotos.ts = schmückendes Bild.
- **Ohne `bild`**: Platzhalter mit Ginkgo-Linienzeichnung auf Sand-Türkis-Verlauf, Pille „Foto folgt“ (oder `beschriftung`), `alt?` für Screenreader, `motiv?` 1 · 2 · 3 (Anschnitt der Blattzeichnung, bitte abwechseln).
- Neue Fotos: Datei im Seitenverhältnis des Platzes (4:5 bzw. 3:2) nach `src/assets/fotos/`, Eintrag in `src/data/fotos.ts`. Der Bildnachweis im Impressum entsteht daraus von selbst.

### GinkgoSplit (neu)
Bildschirmbreite Fläche „Zwei Hälften, ein Blatt“: genau in der Mitte geteilt (2 × 50vw), auf der Naht das Ginkgoblatt auf einer Sandscheibe. Maus oder Fokus in einer Hälfte: Die zugehörige Blatthälfte leuchtet, diese Hälfte kommt nach vorn, die andere wird ruhiger. Unter 760 px untereinander, das Blatt liegt quer auf der Naht; auf Touch-Geräten ist die Hälfte in der Bildschirmmitte vorn (Antippen wählt ebenfalls).
`variante` bild · farbe — `links`, `rechts` (`{ titel, text: string | string[], id?, href?, linkLabel?, bild?, pruefen? }`) — `mitte?` (ein kurzer Satz unter dem Blatt) — `hintergrund?` (nur farbe: Foto als Hauch, Graustufen, soft-light, 32 %) — `ebene?` h2 · h3 — `class?`.
```astro
<GinkgoSplit variante="bild" mitte={t.haltung.stiel}
  links={{ ...t.haltung.haelften[0], bild: fotos.split.innere, href: '/praxis/#innere-medizin', linkLabel: 'Mehr zur Inneren Medizin' }}
  rechts={{ ...t.haltung.haelften[1], bild: fotos.split.natur, href: '/praxis/#naturheilverfahren', linkLabel: 'Mehr zur Naturheilkunde' }} />
<GinkgoSplit variante="farbe" hintergrund={fotos.teamPraxis}
  links={{ id: 'innere-medizin', ...t.innereMedizin }} rechts={{ id: 'naturheilverfahren', ...t.naturheilkunde }} />
```
- Direkt in `<main>` setzen (nicht in einen Abschnitt mit Innenabstand); die Fläche tritt selbst aus jeder Inhaltsbreite heraus.
- bild: ohne Foto ruhige Farbfläche mit Blattzeichnung; mit `href` ist die ganze Hälfte klickbar. Symbolbilder tragen oben außen die Marke „Symbolbild“.

### LeistungsKacheln (neu)
Die sechs Leistungsbereiche als Bildkacheln (ersetzt die Leistungsliste, gleiche Daten). `bereiche` (`{ slug, nummer, titel, claim, stichworte, verweis? }[]`) — `basis?` (Standard `/leistungen/`) — `ebene?` h2 · h3 (Standard h3) — `bilder?` (Fotos je slug, Standard `fotos.leistungen`) — `ton?` hell · sand (Kartenfläche: hell = Sand-50 für Abschnitte auf Sand/Sandtief/Türkis, sand = Sand-100 für helle Abschnitte) — `anker?` (jede Kachel bekommt den slug als id, z. B. für /leistungen/#akut ohne Skript) — `class?` (weitere Attribute werden durchgereicht) — Slot `deko`.
```astro
<LeistungsKacheln bereiche={bereiche} ton="sand" />
<LeistungsKacheln bereiche={bereiche}>
  <GinkgoWachstum slot="deko" variante="stiel" seite="links" />
</LeistungsKacheln>
```
- Raster 1 Spalte, ab 600 px 2, ab 1024 px 3. Foto 4:3 eingerückt auf heller Karte, darauf Nummer (01–06) und Marke „Symbolbild“; runder Pfeil auf der Bildkante. Titel über `titelText()`, Claim und Stichworte über `fest()`.
- Die ganze Kachel ist ein Link (Titel-Link mit Fläche über `::after`, ein Tab-Halt); `verweis` bleibt ein eigener Link darüber. Fokusring um die ganze Karte.
- Hover/Fokus: Karte hebt sich (`--schatten-karte`), Foto zoomt 1.04, Pfeil füllt sich. Touch: Pfeil gefüllt, Antippen gibt nach. „Bewegung reduzieren“: keine Verschiebung, kein Zoom.
- Ohne Foto: Fläche Sand → Türkis mit feiner Ginkgo-Linie (drei Anschnitte im Wechsel), rein schmückend.
- Stichworte: höchstens zwei Zeilen, nur ganze Stichworte, am Ende „· …“ (Skript, misst bei Breitenänderung neu); Ausgeblendetes bleibt für Screenreader lesbar. Ohne Skript schneidet `max-height` ab.
- Haken für Dekor: Wurzel `.leistungskacheln` ist `position: relative` mit eigenem Stapelkontext; Slot `deko` liegt absolut über der ganzen Fläche unter den Kacheln (aria-hidden, ohne Klicks); CSS-Variablen `--kacheln-einzug` (Einzug links), `--kacheln-anzahl`, `--i` je Kachel, `--kachel-grund`.
- Musterseite: `/entwurf/kacheln/`.


### Karussell (neu)
Endlos laufender Bildstreifen über die volle Fensterbreite (z. B. auf /praxis/ unter dem Seitenkopf). Fotos gleich hoch, Breite aus dem Seitenverhältnis, 1rem Abstand, Ecken `--r-l`.
`bilder` (Bild[] aus fotos.ts; fehlende Einträge werden übergangen) — `hoehe?` (CSS-Höhe, Standard `clamp(18rem, 55vw, 37.5rem)` = 600 px am Desktop) — `dauer?` (Sekunden je Umlauf; Standard: gleichmäßiges Tempo, 12 s je Einheit Seitenverhältnis ≈ 50 px/s) — `label?` (Name der Region, Standard „Eindrücke aus der Praxis“) — `vorn?` (Streifen im ersten Bildschirm: erste drei Fotos sofort, das erste mit Vorrang laden) — `class?`.
```astro
<Karussell bilder={fotos.karussell} />
<Karussell bilder={fotos.karussell} hoehe="clamp(14rem, 40vw, 26rem)" label="Unsere Räume" />
```
- Am besten direkt in <main> zwischen zwei Abschnitten; in einer .huelle oder .stapel bricht er selbst auf volle Breite aus (ohne Scrollleiste). Abstand oben/unten setzt die Seite.
- Läuft nur mit JavaScript und ohne „Bewegung reduzieren“. Hält weich an bei Maus darüber oder Fokus darin; der runde Knopf oben rechts hält ihn dauerhaft an (WCAG 2.2.2). Außerhalb des Bildes pausiert er.
- Sonst: ruhiger, waagerecht scrollbarer Streifen ab der Inhaltskante, mit Einrasten, schmaler Scrollleiste, Pfeiltasten (Streifen ist fokussierbar) und – mit Skript – zwei Knöpfen zum Blättern.
- Die zweite Hälfte des Bandes ist eine für Screenreader verborgene Kopie (alt="", lazy). Wenige Fotos werden im Streifen wiederholt, bis er auch auf breiten Bildschirmen lückenlos läuft.
- Ein Foto: ruhig und mittig. Kein Foto: Streifen aus Platzhaltern mit Pille „Fotos folgen“.
- Symbolbilder tragen die Marke „Symbolbild“ unten links, im Alternativtext „Symbolbild: …“. srcset-Breiten werden aus dem Seitenverhältnis berechnet (bis 1200 px Bildhöhe).

### Pinnwand (neu)
Fotos als angepinnte Sofortbilder auf warmem Sandfilz (/praxis/, „Unser Praxisteam“).
`notizen` (Notiz[] aus fotos.ts: `{ bild, titel }`) — `titel?` (Überschrift auf der Wand) — `ebene?` h2 · h3 · h4 (Standard h3) — `zettel?` `{ titel, text, pruefen? }` (Papierzettel nach dem zweiten Foto, Prüfmarke offen ausgeschrieben) — `class?`.
```astro
<Pinnwand notizen={fotos.pinnwand} titel="Unser Praxisteam"
  zettel={{ titel: 'Vier Medizinische Fachangestellte', text: '…', pruefen: '…' }} />
```
- Bildzeilen beschreiben Tätigkeiten („Am Empfang“) – nie Namen.
- Neigung, Versatz und Nadelfarbe (Türkis/Ziegel) sind je Position fest verteilt. Überfahren oder Fokus: Karte richtet sich auf und hebt sich leicht; bei „Bewegung reduzieren“ nur der Schatten; auf Touch-Geräten bleibt sie ruhig.
- Spalten nach Breite der Wand (Container-Abfrage): 2 (Zettel über die volle Breite), ab 40rem 3, ab 62rem bis zu 4 – so gewählt, dass keine Karte allein in der letzten Reihe steht.
- Ohne Fotos: drei ruhige Platzhalter „Foto folgt“. Die Wand setzt ihre Farben selbst (auch in dunklen Abschnitten lesbar).

### GinkgoWachstum (neu)
Ginkgo-Zeichnung, die beim Scrollen wächst – rein dekorativ (aria-hidden), ohne Abhängigkeiten außer GinkgoSprite (Layout).
`variante?` blatt · stiel (Standard blatt) — `sticky?` (blatt: klebt in seiner Spalte) — `blaetter?` (stiel: 0–8, Standard 3) — `seite?` links · rechts (stiel) — `class?` — Slot (stiel): Inhalt, an dessen Rand der Trieb wächst.
```astro
<div class="spalte"><GinkgoWachstum sticky /></div>      <!-- Spalte: align-self: stretch -->
<GinkgoWachstum variante="stiel" seite="links"><Leistungsliste bereiche={bereiche} /></GinkgoWachstum>
<GinkgoWachstum variante="stiel" seite="rechts" blaetter={4} />   <!-- ohne Inhalt: am Rand des Abschnitts -->
```
- **blatt**: Linienzeichnung (18–26rem): erst Stiel, dann Umriss, dann Adern, zuletzt die zweifarbige Fläche (links Dunkelblau, rechts Türkis, zart). Mit `sticky` füllt der Baustein die Höhe seiner Spalte (Rasterzelle mit `align-self: stretch`) und wächst, während die Spalte durchs Bild läuft; ohne hohe Spalte (z. B. mobil) wächst es, solange es selbst im Bild ist. Auf `.auf-dunkel` helle Linien.
- **stiel**: feiner Trieb im Seitenrand (Abstand `--gw-abstand`, Standard halber `--rand`), Spitze etwa auf 62 % der Fensterhöhe; kleine Blätter entfalten sich, wenn die Spitze sie erreicht. Erst ab 1024 px, nie waagerechtes Scrollen, nicht im Druck.
- Technik: ein Fortschritt `--gw-p` (0–1). Browser mit Scroll-Animationen rechnen ihn selbst (`animation-timeline: view()`), sonst das Skript (IntersectionObserver + requestAnimationFrame). Ohne JavaScript, bei „Bewegung reduzieren“ und im Druck steht die Zeichnung fertig da. Ersatzweg testen: Adresse mit `?wachstum=js`.
- Stellschrauben: `--gw-breite` (blatt, Standard 26rem), `--gw-oben` (blatt, Abstand beim Kleben), `--gw-abstand` (stiel).
- Achtung: Scroll-Animationen immer auch im fertigen Build prüfen – der CSS-Minifier fasst sonst `animation` und `animation-timeline` zu einer Kurzform zusammen, die Chrome verwirft (Zeitleiste in eigener Regel mit anderem Selektor).
- Muster: `/entwurf/wachstum/`.


### ServicePille (neu, steht im Layout)
Schwebendes Service-Dock unten rechts ab 600 px (darunter bleibt die Aktionsleiste): Termin vereinbaren · Rezept anfragen · Überweisung anfragen · Befund senden · Nachricht schreiben. Beschriftung beim Überfahren/Fokus (Escape blendet aus), auf Touch-Geräten ein kurzes Wort unter jedem Icon.
- Ohne JS Links (Termin → `/kontakt/#termin`, sonst `/service/?anliegen=…#anfrage`); mit JS öffnet jeder Knopf einen Dialog (`<dialog>`, showModal):
  - **Termin**: Anruf groß, heute + Woche (`Sprechzeiten heute schliesszeiten`, „Heute“ über `data-heute`), Akutsprechstunde, „Online buchen“ nur mit `praxis.terminUrl`, Link zu `/kontakt/#termin`.
  - **Anfrage**: `AnfrageFormular` mit vorgewähltem Anliegen; Titel und Zeichen folgen dem Anliegen; Erfolg/Fehler im Dialog.
- Dialog: Escape/„Schließen“ schließt, Klick daneben nur ohne Eingaben; Seite dahinter steht still, Fokus kehrt zum Knopf zurück. Eingaben bleiben beim Schließen erhalten.
- Nie auf `/service/` und darunter (höchstens ein Formular pro Seite). Abschalten: `<Basis servicePille={false}>`. Weicht `data-leiste-weicht` wie die Aktionsleiste; Fußzeile und `scroll-padding-bottom` lassen ihr am Seitenende Platz.
- `id?` – Präfix der Dialog-ids (Standard „service-pille“). Muster: `/entwurf/pille/`.

### AnfrageFormular (neu)
Das Anfrage-Formular als Baustein (Notfall-Hinweis, Formular, Fehlerzusammenfassung, Dateiliste, Fortschritt, Erfolgsmeldung; Skript `scripts/anfrage.ts`). Auf `/service/` und im Dialog der ServicePille.
`praefix?` (ids, Standard „anfrage“) — `variante?` seite · dialog (ohne Karte, Anliegen als Pillen) — `notfall?` (Hinweis darüber, Standard an) — `class?`.
```astro
<AnfrageFormular />
<AnfrageFormular praefix="dialog-anfrage" variante="dialog" />
`anfrage.ts` startet jede Instanz (`[data-anfrage-wurzel]`) für sich; Steuerung von außen: `anfrageVon(wurzel)` → `waehle(anliegen)`, `anliegen()`, `hatEingaben()`, `sendet()`, `istFertig()`, `neu()`. `?anliegen=` und `a[data-anliegen]` gelten nur für das Formular auf der Seite.

Layout-Tabelle Basis: `servicePille?` | boolean | `false` blendet das Service-Dock aus (auf /service/ ohnehin nie).
```


### GinkgoTafel
_Seit dem Kundenfeedback vom 18.11.2026 nicht mehr auf der Startseite (dort GinkgoSplit), nur noch auf der Musterseite._ `saeulen` (drei `{ titel, text }`: linke Hälfte, rechte Hälfte, Stiel) — `marken?` — `schluss?` — `legende?` — `ebene?` h3 · h4. Nur einmal pro Seite verwenden.

### Akkordeon
`eintraege` (`{ frage, antwort: string[], link?, pruefen?, id? }[]`, passt zu `FrageAntwort`) — `offen?` (Index, -1 = alle zu) — `gruppe?` (nur ein Eintrag gleichzeitig offen) — **`praefix?`** (jede Frage bekommt die id `${praefix}-${slug(frage)}`, eindeutig gemacht mit -2, -3 …; je Akkordeon einer Seite einen eigenen Präfix) — **`ids?`** (eigene ids in Reihenfolge der Einträge; gehen vor) — **`ebene?`** h2 · h3 · h4 (Frage als Überschrift, Aussehen bleibt).
```astro
<Akkordeon eintraege={gruppe.fragen} gruppe={`faq-${gruppe.slug}`} />
<Akkordeon eintraege={gruppe.fragen} praefix={`frage-${gruppe.slug}`} ebene="h3" />
<a href="#frage-termine-wie-vereinbare-ich-einen-termin">…</a>    öffnet die Frage (seite.ts)
```
- Verlinkbar: Aufruf mit `#id` oder Klick auf einen Link dorthin öffnet die Frage (Progressive Enhancement; ohne JS springt der Link zur geschlossenen Frage).
- Die Frage darf schmaler werden als ihr längstes Wort (`min-width: 0`), der Plus-Knopf bleibt bei 320 px im Bild. Fragen laufen durch `titelText()`, Antworten und Linktext durch `fest()`.
- Drucken: alle Antworten offen (CSS und `beforeprint` in seite.ts).

### Leistungsliste
`bereiche` (`{ slug, nummer, titel, claim, stichworte, verweis? }[]`) — `basis?` (Standard `/leistungen/`) — `ebene?` h2 · h3. Die Nummern 01–06 gehören nur den sechs Leistungsbereichen. Titel trennen an der Wortfuge („Eignungs-/untersuchungen“).

### Sprechzeiten
`variante` tabelle · kompakt — `heute?` (heutigen Tag hervorheben – **funktioniert jetzt auch ohne PraxisTafel**: eigener Daten-Haken `data-zeiten`, an Schließtagen keine Markierung) — `hinweise?` (Akutsprechstunde, „nach Vereinbarung“) — `pruefen?` (Prüf-Markierung; **Standard: an bei tabelle, aus bei kompakt** – bei kompakt jetzt möglich: `<Sprechzeiten variante="kompakt" pruefen />`) — **`schliesszeiten?`** (kommende Schließzeiten darunter: „24.–26. Dezember 2026 · Weihnachten“; Vergangenes fällt beim Bauen weg und wird im Browser zusätzlich ausgeblendet).
Die Tabelle passt ab gut 26rem ganz in ihre Fläche (die Zellabstände werden mit der Breite enger, `cqi`); erst darunter (26.5rem) wechselt sie von selbst in die Zeilenform – sie ragt nie über den Rand.
```astro
<Sprechzeiten heute hinweise schliesszeiten />
<Sprechzeiten variante="kompakt" pruefen />
```

### PraxisTafel
Dunkelblaues Bord: Heute · Woche · Kontakt, darunter das Notfallband. `adressZiel?` — `notfall?` — `notfallText?` (Standard: `notfall.band.text`, bitte nicht kürzen) — `id?`.

### Notfallband
`angedockt?` — `titel?` — `text?` (Standard: `notfall.band.text` aus `src/inhalte/notfall.ts` – alle Leitsymptome für die 112, im Entwurf mit Prüf-Marke). Eigenständig z. B. über Formularen: `<Notfallband />`. Unter 720 px folgt die Beschriftung direkt auf die Nummer (keine Lücke nach „112“).

### KontaktBlock
Faktenliste aus `praxis.ts`. `fax?` — `rezepte?` — `sprechzeiten?` — **`grosseNummer?`** (Telefonnummer groß in der Titelschrift wie auf der Praxis-Tafel). Slot: weitere Zeilen `<div><dt>…</dt><dd>…</dd></div>`.
In schmalen Spalten (unter 33rem) stehen Bezeichnung und Wert von selbst untereinander – die E-Mail-Adressen bleiben einzeilig (Container-Abfrage auf der `dl`, keine Seitenregel nötig).

### Lageplan (Stand 25.11.2026)
Karte mit Adresse und dem Button „Anfahrt“ (Routenplanung bei Google Maps, reiner Link mit Zeichen „extern“). `karte?` (`false` = nur Adresse und Button) — `class?`. Steht auf Startseite, `/kontakt/` und `/entwurf/bausteine/`; mehrere auf einer Seite gehen.
- Das statische HTML enthält **nie** ein iframe: zuerst immer die eigene Lageskizze (SVG), darunter „Karte laden“ und der Satz „Lädt Google Maps: Google erhält dabei Ihre IP-Adresse, kann Cookies setzen und Daten in den USA verarbeiten. Mehr dazu“ – die Information zur Einwilligung per Klick, deshalb direkt am Knopf (Text wie im Banner; Änderungen in `design/einwilligung-versionen.md` festhalten).
- Die Google-Karte (`praxis.karten.einbettung`, `loading="lazy"`) setzt das Skript ein – je Lageplan höchstens eine:
  - Klick auf „Karte laden“: Karte nur für diesen Seitenaufruf, nichts wird gespeichert (Strg-/Cmd-Klick öffnet Google Maps im neuen Tab).
  - `praxis.karten.laden = 'einwilligung'` und im Banner „Erlauben“ gewählt: Die Karte lädt von selbst – auch sofort nach der Wahl, ohne Neuladen (Ereignis `einwilligung:geaendert`). Widerruf („Ablehnen“, auch aus einem anderen Tab) entfernt sie wieder; Skizze und „Karte laden“ stehen dann wieder da.
  - `laden = 'klick'`: nur der Klick.
- Mit JavaScript ist „Karte laden“ ein Knopf (`role="button"`, auch per Leertaste); ohne JavaScript ein Link zu Google Maps (neuer Tab, für Screenreader angesagt).
- Knopf und Satz stehen unter der Skizze, nie darüber – so bleiben Marke und Schild „Praxis“ frei. Skizze 16 : 11, in schmalen Lageplänen (unter 35rem, Container-Abfrage `lageplan`) 4 : 3; die geladene Google-Karte füllt dieselbe Fläche, Knopf und Satz treten ab. Gedruckt nur die Skizze.
- Feine Kontur (auch auf hellem Grund klar begrenzt), die Beschriftung „Heschredder“ bleibt auch im schmalen Ausschnitt ganz.

### Einwilligung (neu 25.11.2026, steht im Layout)
Kleines Banner für die Google-Maps-Karte (DSGVO, § 25 TDDDG): ein Absatz mit dem fetten Einstieg „Karte von Google Maps:“ – Frage, was Google erhält (IP-Adresse, Cookies, USA), wo man es ändert („Datenschutz-Einstellungen“ am Seitenende) – und Link „Mehr dazu“ (`/datenschutz/#karte-und-link-zum-kartendienst`); dazu zwei gleich aussehende Knöpfe „Ablehnen“ und „Erlauben“ (`knopf--sekundaer knopf--klein`, gleich breit – keine Lenkung). Für Screenreader heißt der Bereich „Datenschutz-Einstellungen“ (unsichtbare h2). Text ändern: nach dem Livegang `VERSION` hochzählen und den alten Text in `design/einwilligung-versionen.md` ablegen. Keine Props. `Basis` bindet es direkt nach dem Sprunglink ein (früh für Screenreader), nur bei `praxis.karten.laden = 'einwilligung'`.
- `<section id="datenschutz-einstellungen" hidden>`: Das Skript zeigt es, solange keine gültige Entscheidung gespeichert ist; ohne JavaScript bleibt es aus (dann lädt ohnehin nichts von Google).
- Kein Modal: kein Hintergrund, keine Fokusfalle, die Seite bleibt bedienbar; beim ersten Erscheinen nimmt es keinen Fokus. Unter 600 px volle Breite (1rem Rand) über der Aktionsleiste – rückt sie weg (`html.leiste-weg`), rückt das Banner nach unten. Ab 600 px flach unten links (höchstens 36rem, Text links, Knöpfe rechts untereinander; rund 140 px hoch), ab 64em auf Höhe der ServicePille, darunter über ihr (nebeneinander passen sie dort nicht). Der Abstand nach unten steht in `--einwilligung-unten` (am `:root`, je nach Leiste/Pille); `max-height` hält das Banner unter der Kopfzeile, notfalls scrollt es in sich. Unter 20rem Fensterhöhe (z. B. 400 % Zoom) steht es oben im Seitenfluss statt fest. z-index 45 (unter Kopfzeile, Menü, Pille, Aktionsleiste und deren Dialogen). Kurzes Einblenden, bei „Bewegung reduzieren“ ohne; beim Drucken und bei offenem Menü aus.
- Solange es steht, hält die Seite unten Platz frei: Fußzeile (`padding-bottom`, schlägt die Regeln von Aktionsleiste und Pille) und `scroll-padding-bottom` rechnen mit der gemessenen Höhe (`--einwilligung-hoehe`, ResizeObserver) plus `--einwilligung-unten` – Notrufnummern und Fußzeilen-Links lassen sich immer darüber scrollen, der Tastaturfokus landet nie darunter.
- Wieder öffnen: Knopf „Datenschutz-Einstellungen“ in der Fußzeile (`[data-einwilligung-oeffnen]`, nur mit JavaScript), jeder Link auf `#datenschutz-einstellungen` (z. B. `[Datenschutz-Einstellungen öffnen](#datenschutz-einstellungen)` in der Datenschutzerklärung; auch als Adresse) oder `oeffneEinstellungen()`. Dann zeigt es „Aktuell: erlaubt“ bzw. „Aktuell: abgelehnt“, bekommt den Fokus, und Escape schließt ohne Änderung.
- Nach der Wahl per Tastatur kehrt der Fokus zum Auslöser zurück, sonst zu `<main id="inhalt">` (ohne Scrollen).
- **`src/scripts/einwilligung.ts`:** localStorage `hausarzt-einwilligung` = `{ v: 1, karte: true|false, zeit: ISO-Datum }`. Andere Version (`VERSION` hochzählen = alle neu fragen) oder älter als zwölf Monate zählt als „nicht entschieden“; `leseEinwilligung()` löscht solche Einträge gleich (das Aufräumen meldet sie anderen Tabs nicht als Änderung). Jeder Speicherzugriff in try/catch; ohne Speicher gilt die Wahl nur für den Seitenaufruf (das Banner fragt auf der nächsten Seite wieder). API: `leseEinwilligung()` → `{ karte, zeit } | null` · `setzeEinwilligung(karte)` · `oeffneEinstellungen(ausloeser?)`. Ereignisse am `document`: `einwilligung:geaendert` (`detail: { karte }`, nach jeder Wahl und bei Änderungen aus einem anderen Tab über das `storage`-Ereignis) · `einwilligung:oeffnen` (`detail: { ausloeser }`).
- Weitere einwilligungspflichtige Dienste (Video, Terminbuchung im iframe …) bitte nicht einfach dazuhängen: Banner-Text, Speicherformat (`VERSION`) und Datenschutzerklärung gehören dann zusammen überarbeitet.

### TerminBand
Türkis-Fläche vor der Fußzeile. `dachzeile?` — `titel?` — `betonung?` — `text?` (leer = ausblenden) — `id?` — **`zweiteAktion?`** `{ href, label, icon?, iconEnde?, extern? } | false` (ersetzt „So erreichen Sie uns“; `false` = nur der Anruf; mit Online-Buchung bleiben Buchung und Anruf vorn, eine eigene zweite Aktion steht dahinter) — **Slot**: Zusätzliches unter dem Text. Ohne Online-Buchung ist der Anruf die Hauptaktion.
```astro
<TerminBand dachzeile="Kontakt" titel="Ihre Frage war nicht dabei?" betonung="nicht dabei" text="…"
  zweiteAktion={{ href: '/service/#anfrage', label: 'Zum Formular', icon: 'rezept' }}>
  <Sprechzeiten variante="kompakt" pruefen />
</TerminBand>
<TerminBand zweiteAktion={false} />
```

### Sprungmarken (neu)
Leiste „Auf dieser Seite“ mit Pillen-Links (je mindestens 44 px hoch). `eintraege` `{ titel, href, icon?, betont? }[]` (`betont` = warme Pille mit Ziegel-Rand wie das Notfallband, z. B. Notfall mit `icon: 'warnung'`; als aktueller Abschnitt dunkel wie alle) — `titel?` (Standard „Auf dieser Seite“; `""` = nur für Screenreader) — `mobil?` umbrechen · scrollen (unter 760 px eine wischbare Zeile; ein weicher Verlauf am Rand zeigt, dass es weitergeht) — `klebend?` (bleibt unter der Kopfzeile stehen; unter 760 px immer wischbar; Grund über `--sprung-grund`, Standard Sand) — `ton?` linie · hell (helle Pillen, z. B. auf Sandtief) — `id?` — `class?`.
Mit JavaScript markiert `seite.ts` den Abschnitt, der gerade gelesen wird (`aria-current="location"`, dunkle Pille; IntersectionObserver).
```astro
<SeitenKopf …>
  <Sprungmarken eintraege={[{ titel: 'Arbeitsweise', href: '#haltung' }, { titel: 'Team', href: '#team' }]} />
</SeitenKopf>
<Sprungmarken eintraege={…} mobil="scrollen" />
```
Eigene Navigationen bekommen dieselbe Markierung mit dem Attribut `data-sprungmarken` (z. B. eine klebende Seitenleiste).

### GinkgoMarke (neu)
Kleine zweifarbige Blattmarke aus dem Sprite. `teil?` a · b · stiel · ganz (Standard ganz; hervorgehoben ist der Teil, um den es geht, der Rest ruht in Sand) — `groesse?` (Breite, Standard 4rem) — `titel?` (Bildbeschreibung, sonst dekorativ) — `class?`. Auf `.auf-dunkel` wechseln die Farben auf Sand und Türkis.
```astro
<GinkgoMarke teil="a" groesse="4.5rem" />   <!-- linke Hälfte: Innere Medizin -->
<GinkgoMarke teil="b" groesse="4.5rem" />   <!-- rechte Hälfte: Naturheilverfahren -->
```

### Rechtstext (neu)
Lesespalte für Impressum und Datenschutz (36rem), Inhaltsverzeichnis aus den h2 (ab 960 px links klebend mit Markierung des aktuellen Abschnitts, darunter aufklappbar), Entwurfs-Hinweis mit der **Zahl der offenen Stellen**. Bringt seinen Abschnitt (hell, Abstand klein) mit und steht direkt unter dem SeitenKopf.
`html` (fertig aufbereitet, `bereiteRechtstextAuf()`) — `label` — `verzeichnis?` (Standard an, ab zwei Überschriften) — `class?` — Slot `entwurf`: weitere Absätze im Entwurfs-Hinweis.
Steht `ENTWURF` auf false und es gibt noch offene Stellen, bricht der Build ab (Probe-Build des Live-Zustands: `OFFEN_ERLAUBT=1`, dann nur Warnung). Siehe Rezept 3.

### Bereits im Layout (nicht selbst einbinden)
`Kopfzeile`, `Fusszeile`, `Aktionsleiste`, `ServicePille`, `Einwilligung`, `GinkgoSprite`. Die Vorlagen des Sprites lassen sich als Dekor nutzen:
```astro
---
import { blattViewBox, BLATT_BOX } from '../lib/ginkgo';
---
<svg viewBox={blattViewBox} aria-hidden="true" style="color: var(--tuerkis-500); width: 16rem">
  <use href="#ginkgo-linie-ruhig" x={BLATT_BOX.x} y={BLATT_BOX.y} width={BLATT_BOX.w} height={BLATT_BOX.h} />
</svg>
```

## Formular (Klassen)

```html
<form class="formular" method="post" action="/api/anfrage.php" enctype="multipart/form-data">
  <fieldset class="feld">
    <legend class="feldsatz__titel">Ihr Anliegen <span class="feld__pflicht">(Pflichtfeld)</span></legend>
    <div class="wahlkarten">
      <label class="wahlkarte">
        <input type="radio" name="anliegen" value="rezept" required />
        <span class="wahlkarte__titel">Rezept</span>
        <span class="wahlkarte__text">Für Medikamente, die Sie bereits von uns erhalten</span>
      </label>
      …
    </div>
  </fieldset>

  <div class="feldgruppe feldgruppe--2">
    <div class="feld">
      <label class="feld__label" for="vorname">Vorname</label>
      <input class="eingabe" id="vorname" name="vorname" autocomplete="given-name" required aria-describedby="vorname-hilfe" />
      <p class="feld__hilfe" id="vorname-hilfe">Hilfetext</p>
    </div>
    <div class="feld feld--fehler">
      <label class="feld__label" for="email">E-Mail-Adresse</label>
      <input class="eingabe" id="email" type="email" aria-invalid="true" aria-describedby="email-fehler" />
      <p class="feld__fehler" id="email-fehler"><Icon name="warnung" />Bitte geben Sie eine vollständige E-Mail-Adresse ein.</p>
    </div>
  </div>

  <select class="eingabe">…</select>            <textarea class="eingabe" rows="4"></textarea>

  <div class="feld">
    <span class="feld__label" id="dateien-label">Dateien anhängen</span>
    <div class="datei">
      <span class="datei__icon"><Icon name="upload" /></span>
      <span class="datei__titel"><u>Dateien auswählen</u> oder hierher ziehen</span>
      <span class="datei__hilfe">PDF, JPG oder PNG – bis zu fünf Dateien mit je höchstens 8 MB</span>
      <input type="file" name="dateien[]" multiple accept=".pdf,.jpg,.jpeg,.png"
             aria-labelledby="dateien-label" data-dateiliste="dateiliste" data-max-mb="8" />
    </div>
    <ul class="dateiliste" id="dateiliste" aria-live="polite"></ul>
  </div>

  <label class="kontrolle"><input type="checkbox" name="datenschutz" required /><span>Text mit <a class="link" href="/datenschutz/">Link</a></span></label>
  <Knopf typ="submit" iconEnde="pfeil">Anfrage senden</Knopf>
</form>
<Hinweis art="erfolg" titel="Vielen Dank" rolle="status">…</Hinweis>
<Hinweis art="fehler" titel="…" rolle="alert">…</Hinweis>
```
- `data-dateiliste="<id>"` am Datei-Feld füllt die Liste mit Name, Größe und „Entfernen“; `data-max-mb` markiert zu große Dateien (`.zu-gross`). Die eigentliche Prüfung gehört in das Seiten-Skript und auf den Server.
- Fehlerzustand: `aria-invalid="true"` am Feld oder `.feld--fehler` am Rahmen. Klasse `.zieht` an `.datei` hebt die Fläche beim Hineinziehen hervor.
- Feldbreite begrenzen: Formular in `<Abschnitt breite="schmal">` setzen.

## Tabellen

```html
<table class="preisliste">
  <caption class="titel-4">Eignungsuntersuchungen und Atteste</caption>
  <thead><tr><th scope="col">Leistung</th><th scope="col">Hinweis</th><th scope="col">Preis</th></tr></thead>
  <tbody>
    <tr>
      <th scope="row">Tauchtauglichkeit<span class="preisliste__beschreibung">Ein Satz …</span></th>
      <td class="preisliste__hinweis">Hinweis …<span class="preisliste__goae">GOÄ 1, 8, 70</span></td>
      <td class="preisliste__preis">
        <span class="preisliste__label" aria-hidden="true">Orientierungspreis</span>
        <span class="preisliste__betrag">ca. 80–150 €</span>
        <span class="preisliste__zusatz">umfangreiche Stellungnahmen nach Zeitaufwand</span>
        <Pruefen text={p.pruefen} kurz="offen" rechts />
      </td>
    </tr>
  </tbody>
</table>
```
- Preise ruhig: Figtree 18 px, Gewicht 500, Tabellenziffern; lange Angaben brechen um, `.preisliste__betrag` nie (halbfett). `.preisliste__zusatz` steht klein darunter.
- Ab 1101 px drei Spalten; **761–1100 px zwei Spalten** (Leistung und Hinweis links untereinander, Preis rechts; der Kopf „Hinweis“ ist dann nur für Screenreader da); bis 760 px gestapelt – dort zeigt `.preisliste__label` die Spaltenbeschriftung über dem Preis (Text frei wählbar, `aria-hidden`, weil der Tabellenkopf für Screenreader bleibt).
- Weil Zwischenstufe und gestapelte Form die Tabellenelemente umbauen, für Screenreader ausdrückliche Rollen setzen (`role="table"`, `rowgroup`, `row`, `columnheader`, `rowheader`, `cell`) – wie auf /selbstzahler/.

Allgemeine Tabellen: `<div class="tabelle-rahmen"><table class="tabelle">…</table></div>`.

## Rezepte für Unterseiten

### 1 · Standard-Inhaltsseite
```astro
---
import Basis from '../layouts/Basis.astro';
import SeitenKopf from '../components/SeitenKopf.astro';
import Abschnitt from '../components/Abschnitt.astro';
import AbschnittsKopf from '../components/AbschnittsKopf.astro';
import Pruefen from '../components/Pruefen.astro';
import TerminBand from '../components/TerminBand.astro';
import { praxisSeite as t } from '../inhalte/praxis-seite';
---
<Basis titel={t.seo.title} beschreibung={t.seo.description}>
  <SeitenKopf brotkrumen={[{ titel: 'Praxis' }]} dachzeile={t.kopf.dachzeile} titel={t.kopf.titel} text={t.kopf.text} />

  <Abschnitt grund="hell" titelId="haltung">
    <AbschnittsKopf dachzeile="Haltung" titel="Wie wir arbeiten" id="haltung" />
    <div class="raster-2">
      {t.haltung.map((block) => (
        <div class="stapel stapel--eng">
          <h3>{block.titel}</h3>
          {block.text.map((a) => <p class="weich">{a}</p>)}
          <Pruefen text={block.pruefen} offen />
        </div>
      ))}
    </div>
  </Abschnitt>

  <Abschnitt titelId="werte"> … Karten: <ul class="raster-3"><li class="karte">…</li></ul> … </Abschnitt>
  <TerminBand />
</Basis>
```

### 2 · Seite mit Seitenleiste und Faktenliste (z. B. Leistungsbereich)
```astro
<Basis titel={b.seo.title} beschreibung={b.seo.description}>
  <SeitenKopf brotkrumen={[{ titel: 'Leistungen', href: '/leistungen/' }, { titel: b.titel }]}
    dachzeile={`Leistungen · ${b.nummer}`} titel={b.titel} text={b.teaser} />

  <Abschnitt grund="hell" abstand="klein" label="Inhalt">
    <div class="mit-seitenleiste">
      <div class="stapel stapel--weit stapel--gestreckt">
        <div class="prosa">{b.einleitung.map((a) => <p>{a}</p>)}</div>
        {b.leistungen.map((l) => (
          <section id={l.slug} class="stapel stapel--gestreckt" aria-labelledby={`${l.slug}-titel`}>
            <h2 id={`${l.slug}-titel`} class="titel-3">{l.titel}</h2>
            <div class="prosa">{l.text.map((a) => <p>{a}</p>)}</div>
            {l.fakten && (
              <dl class="faktenliste">
                {l.fakten.map((f) => <div><dt>{f.label}</dt><dd>{f.wert}</dd></div>)}
              </dl>
            )}
            <div class="chips">
              <Chip ton={l.kosten === 'kasse' ? 'tuerkis' : 'sand'}>{l.kostenHinweis}</Chip>
            </div>
            <Pruefen text={l.pruefen} offen />
          </section>
        ))}
      </div>

      <aside class="seitenleiste stapel stapel--gestreckt" aria-label="Auf einen Blick">
        <div class="karte karte--tuerkis">
          <h2 class="karte__titel">Auf dieser Seite</h2>
          <ul class="strich-liste">{b.leistungen.map((l) => <li><a class="link" href={`#${l.slug}`}>{l.titel}</a></li>)}</ul>
        </div>
        <div class="karte">
          <h2 class="karte__titel">Termin</h2>
          <p class="karte__text">…</p>
          <Knopf href={termin.href} extern={termin.extern} breit>{termin.label}</Knopf>
        </div>
      </aside>
    </div>
  </Abschnitt>

  {b.fragen && (
    <Abschnitt breite="schmal" titelId="fragen">
      <AbschnittsKopf dachzeile="Häufige Fragen" titel="Gut zu wissen" id="fragen" />
      <Akkordeon eintraege={b.fragen} />
    </Abschnitt>
  )}
  <TerminBand />
</Basis>
```
Die Seitenleiste klebt ab 960 px unter der Kopfzeile; mobil rutscht sie unter den Inhalt.

### 3 · Rechtstext aus Markdown (Impressum, Datenschutz)
```astro
---
import Basis from '../layouts/Basis.astro';
import SeitenKopf from '../components/SeitenKopf.astro';
import Rechtstext from '../components/Rechtstext.astro';
import * as text from '../inhalte/recht/datenschutz.md';
import { bereiteRechtstextAuf } from '../lib/recht';
const html = bereiteRechtstextAuf(await text.compiledContent(), {
  ohneAbschnitte: ['Online-Terminbuchung'],     // h2-Abschnitt auslassen (Titel enthält …)
  ohneListenpunkte: ['Online-Terminbuchung'],   // Listenpunkte auslassen (Text enthält …)
});
---
<Basis titel="Datenschutzerklärung" beschreibung="…">
  <SeitenKopf brotkrumen={[{ titel: 'Datenschutz' }]} titel="Datenschutzerklärung" deko={false} />
  <Rechtstext html={html} label="Datenschutzerklärung">
    <Fragment slot="entwurf"><p>Weiterer Satz im Entwurfs-Hinweis.</p></Fragment>
  </Rechtstext>
</Basis>
```
**Ein Weg für offene Stellen:** `==OFFEN: …==` wird ausschließlich in `src/lib/recht.ts` umgewandelt (`markiereOffen`, enthalten in `bereiteRechtstextAuf`) – zu `<mark class="offen">`, der gepunkteten Ocker-Markierung. Ein remark-Plugin gibt es nicht mehr: Astro 7 setzt Markdown mit Sätteri um, das remark-Plugins nicht ausführt (das frühere Plugin in `astro.config.mjs` war wirkungslos und ist entfernt). `zaehleOffen()` zählt auf dem fertigen HTML (`<mark`) ebenso wie auf rohem (`==…==`); der Baustein Rechtstext nennt die Zahl im Entwurf oben. HTML-Kommentare entfernt `bereiteRechtstextAuf` vollständig – sie stehen nie im Quelltext der Seite.

## Skript-Haken (`src/scripts/seite.ts`)

| Attribut | Wirkung |
|---|---|
| `data-kopieren="Text"` (+ `data-kopiert="Meldung"`) | Knopf kopiert den Text in die Zwischenablage und zeigt kurz die Meldung |
| `data-dateiliste="id"` (+ `data-max-mb`) | Datei-Feld füllt die Liste mit dieser id |
| `data-einblenden` | Element blendet beim Scrollen sanft ein |
| `data-heute` | von `PraxisTafel` gesetzt („Heute“-Anzeige mit Tag, Zeiten, Zusatz) |
| `data-zeiten` | von `Sprechzeiten heute` gesetzt (JSON aus `zeitenDaten()`): markiert die Zeile des heutigen Tages – auch ohne „Heute“-Brett auf der Seite |
| `data-zu-bis="JJJJ-MM-TT"` | Eintrag wird ausgeblendet, sobald das Datum vorbei ist (Schließzeiten im Baustein Sprechzeiten) |
| `data-pruefen` | vom Baustein Pruefen gesetzt: Aufklapptext bleibt im Bild (`--pruefen-x`, Klasse `pruefen--oben`), Escape schließt (`pruefen--zu`) |
| `data-akkordeon` | vom Baustein Akkordeon gesetzt: Frage per `#id` öffnen, beim Drucken alle offen |
| `data-sprungmarken` | an einer Navigation: der Link des sichtbaren Abschnitts bekommt `aria-current="location"` (stehen zwei Ziele zugleich im Bild, gewinnt das aus `location.hash` bzw. das zuletzt angeklickte); waagerecht scrollbare Listen bekommen `data-mehr-links` / `data-mehr-rechts` |
| `data-leiste-weicht` | an einem Bereich (z. B. `<Abschnitt … data-leiste-weicht>`): Die mobile Aktionsleiste gleitet weg, solange er im Bild ist (`html.leiste-weg`); ohne Skript bleibt sie auf solchen Seiten aus |
| (automatisch) | Überschriften und Akkordeon-Fragen: weiche Trennstellen gelten mit Skript nur, wenn ein Wort ohne sie nicht in die Zeile passt (`.trennbar`); passt ein Wortteil auch dann nicht, `.trennt` (automatische Trennung nur dort) |
| (automatisch) | Kopieren: U+2060 und U+00AD werden aus der Zwischenablage entfernt (kopierte E-Mail-Adressen bleiben gültig) |

Alles funktioniert auch ohne JavaScript: Das Menü wird zum Link auf die Navigation in der Fußzeile, die Tafel zeigt die Sprechzeiten der Woche in einem Satz.

## Hilfen in `src/lib/`

**`text.ts`** – alle Helfer ändern nur, *wo* umbrochen werden darf, nie den Wortlaut.
| Helfer | Wirkung |
|---|---|
| `fest(text)` | kein Umbruch in „E-Mail“, „E-Rezept“, „E-Mail-Adresse“, „U-Bahn“, „S-Bahn“ (WORD JOINER U+2060 nach dem Bindestrich), „(m/w/d)“ (nach den Schrägstrichen), „116 117“ und Telefonnummern mit Vorwahl (geschützte Leerzeichen); außerdem „Belastungs-EKG“, „COVID-19-Impfung“, „HbA1c-Wert“, „Magen-Darm“, E-Mail-Adressen und Domains, Spannen „9:00–11:30“ und kein „–“ am Zeilenanfang (siehe Änderungen · Restbefunde). Ohne Lookbehind – auch im Browser nutzbar (`anfrage.ts`). Mehrfach anwenden schadet nicht. Ergebnis ist reiner Text – einfach `{fest(text)}` ausgeben, kein `set:html` nötig. U+2011 wird bewusst nicht verwendet (fehlt in Figtree und Fraunces); U+2060 wird nie gezeichnet. |
| `festHtml(html)` | dasselbe für fertiges HTML: nur Textstellen, Tags, Attribute und Skripte bleiben unberührt |
| `trennstellen(text)` | weiche Trennstellen (U+00AD) an der Wortfuge langer Komposita ab 14 Buchstaben („Selbstzahler­leistungen“, „Eignungs­untersuchungen“, „Datenschutz­erklärung“, „Bundeswehr­krankenhaus“) – Liste der Wortteile in der Datei, bei Bedarf ergänzen; ab 16 Buchstaben ohne bekannten Teil an der Fuge nach „-ungs“, „-heits“ … |
| `titelText(text)` | `trennstellen` + `fest` – für eigene Überschriften: `<h2>{titelText(l.titel)}</h2>` |
| `slug(text)` | Anker-Kennung („Wie bekomme ich ein E-Rezept?“ → `wie-bekomme-ich-ein-e-rezept`, Umlaute ausgeschrieben, höchstens rund 60 Zeichen) |
| `mailTeile(adresse)` | `[„rezepte@“, „hausarztpraxis-⁠fuhlsbuettel.de“]` – Umbruch nur nach dem @ (`{t[0]}<wbr />{t[1]}`), WORD JOINER hinter jedem Bindestrich: nie „hausarztpraxis-/fuhlsbuettel.de“ |
| `mailHtml(adresse)` | dasselbe als HTML-Text mit `<wbr>` (für `set:html`, Markdown-HTML in `recht.ts`) |
| `preisText(text)` | Preisangabe für Kurzlisten (`.punktliste__wert`): `fest()`, kurze Teile bleiben zusammen – Umbruch nur nach dem Komma („ca. 50–90 €, / mit EKG ca. 80–115 €“) |
| `fach(text)` | Rolle unter dem Namen („Fachärztin für Innere Medizin“): `fest()` plus geschütztes Leerzeichen in „Innere Medizin“. Nur für kurze Zeilen – im Fließtext mit `hyphens: auto` trennte der Browser sonst „Innere Me-/dizin“ |
| `betone` · `geschuetzt` · `telHref` | wie bisher |

**`zeiten.ts`** – neu: `heuteIso()` (Datum in Hamburg, JJJJ-MM-TT) · `datumsSpanne(von, bis)` („24.–26. Dezember 2026“, „30. November – 2. Dezember 2026“, „31. Dezember 2026 – 1. Januar 2027“) · `kommendeSchliesszeiten(ab?)` (laufende und kommende Schließzeiten, sortiert, mit `wann`) · `zeitenDaten()` (JSON für `data-zeiten`). Bisher: `spanne`, `aufzaehlung`, `wochenSaetze`, `kompakteZeilen`, `heuteDaten`.

**`schema.ts`** (Stand SEO/GEO 25.11.2026) – nur Angaben, die sichtbar auf der Seite stehen und aus `praxis.ts` kommen. Feste `@id`s verknüpfen alles: `/#website`, `/#praxis`, `/praxis/#<slug>` je Ärztin, `<seite>#seite`.

| Helfer | Liefert | Eingebunden auf |
|---|---|---|
| `websiteSchema()` | WebSite | / |
| `klinikSchema()` | MedicalClinic + PhysiciansOffice (Adresse, Telefon, Sprechzeiten, Schließzeiten) | /kontakt/, /faq/ (sonst über `praxisSchema`) |
| `aerztinnenSchema({ mitSprachen })` | je Ärztin eine Person (nie `Physician`) | über `praxisSchema` |
| `praxisSchema({ mitSprachen? })` | Praxis plus Ärztinnen | / (`mitSprachen: false`, weil dort keine Sprache steht), /praxis/ |
| `seitenSchema({ pfad, name, beschreibung, art?, fragen? })` | WebPage, CollectionPage oder MedicalWebPage, mit `fragen` zusätzlich FAQPage; entfernt „ \| Hausarztpraxis Fuhlsbüttel“ aus dem Namen | Leistungsseiten (ohne die Fragen, die wörtlich auch auf /faq/ stehen), /leistungen/, /faq/, /selbstzahler/, /service/, /karriere/ |
| `brotkrumenSchema(krumen)` | BreadcrumbList als Liste – leer, solange `BROTKRUMEN = false` | mit `...` einbinden |

Rechtstexte, 404, Danke und Fehler haben kein JSON-LD. Bewusst noch nicht: Bewertungen, Preise, JobPosting, `isAcceptingNewPatients`, `sameAs`, `reviewedBy` – erst nach Bestätigung durch die Praxis (`OFFENE-PUNKTE.md`).

**`aerztinnen.ts`** – Sätze über die Ärztinnen aus `praxis.ts`, nie abgetippt: `nameImText(name)` („Dr.&nbsp;med.“ mit geschütztem Leerzeichen) · `zusatzSatz(zusatz, ersatz?)` („Dr. med. … führt die ärztliche Zusatzbezeichnung Naturheilverfahren.“, Einzahl/Mehrzahl; ohne passende Ärztin der Ersatzsatz) · `steckbriefSatz(aerztin)` (Zusatzbezeichnung und Sprachen in einem Satz). Genutzt auf /praxis/, /faq/ und /leistungen/behandlung/.

**`recht.ts`** – `bereiteRechtstextAuf(html, { ohneAbschnitte?, ohneListenpunkte? })` (alles in einem Schritt) · `markiereOffen` · `zaehleOffen` (zählt `<mark` und `==…==`) · `ohneKommentare` · `ohneAbschnitt` · `ohneListenpunkt` · `ueberschriften` (h2 mit id aus dem fertigen HTML, für Inhaltsverzeichnisse).

**`icons.ts`** – neu: `haus`.

## Screenshots (`design/shot.sh`)

`design/shot.sh <url> <ausgabe.png> [breite] [hoehe] [--full] [--mobile] [--scroll=<css|y>] [--eval=<js>] [--tab=<n>] [--info=<js>] [--wait=<ms>] [--settle=<ms>]`. Wartet nach dem Laden auf load, Schriften und zwei Animation-Frames; `--scroll` springt ohne sanftes Scrollen, prüft die erreichte Position und versucht es sonst bis zu sechsmal (auch bei vielen parallelen Aufrufen zuverlässig); `--settle` ist die Wartezeit danach (Standard 1200 ms).

## Schriften

Schriftwahl vom 23.12.2026 (Rückmeldung der Praxis „Schriften gern etwas moderner“, Vergleich unter `/entwurf/schriften/`): **Manrope** für Überschriften, Titel und große Nummern, **Figtree** für den Text, **Fraunces Weich** nur noch in der Wortmarke.

| Token | Wert | Wofür |
|---|---|---|
| `--schrift-titel` | Manrope Variable (`@fontsource-variable/manrope`, latin, 24 KB, Gewicht 200–800, keine Kursive) | h1–h4, `.titel-*`, Titel und Nummern in Bausteinen |
| `--schrift-sans` | Figtree Variable (`@fontsource-variable/figtree`, latin, 20 KB, mit Kursive) | Fließtext, Knöpfe, Claims, Legenden |
| `--schrift-marke` | Fraunces Marke (`src/assets/schriften/fraunces-marke.woff2`, 6 KB) | nur „Fuhlsbüttel“ in Kopfzeile, Fußzeile und Vorschaubild |
| `--gewicht-display` · `--gewicht-gross` · `--gewicht-titel` · `--gewicht-titel-leise` | 640 · 620 · 600 · 500 | Startseiten-H1 · H1, H2, große Nummern · H3, H4, Karten- und Kacheltitel · Untertitel, Zeiten |

Betonungen stehen aufrecht in Petrol (auf Dunkel Türkis), nicht kursiv. Kleine Zusatzzeilen, die früher kursiv in Fraunces standen (Claims, Legenden, Bildunterschriften), stehen jetzt in Figtree 500 in der Sekundärfarbe; Nummern („01“, Registerbuchstaben) in Manrope 600 in Petrol. Die aktuelle Seite im Handymenü ist unterstrichen statt kursiv.

`Fraunces Weich` (SIL Open Font License, `OFL.txt` daneben) ist Fraunces Variable mit fest eingestellten Achsen SOFT 100 und WONK 0, erzeugt mit `python3 design/schrift-reduzieren.py node_modules/@fontsource-variable/fraunces/files src/assets/schriften` (braucht fontTools). Daraus schneidet `python3 design/schrift-marke.py` die Wortmarken-Datei mit den Zeichen von „Fuhlsbüttel“ (bei neuem Praxisnamen mit dem neuen Text neu erzeugen). Die vollen Fraunces-Dateien lädt nur noch die Vergleichsseite. Vorgeladen werden Manrope, die Wortmarke und Figtree normal.

## Änderungen (Fertigstellung)

Alle Änderungen sind abwärtskompatibel: Keine Prop und keine Klasse wurde umbenannt oder entfernt; Neues kommt als optionale Prop, Variante oder Hilfsklasse. Seitenlokale Umgehungen funktionieren weiter und können nach und nach ersetzt werden.

### Was sich global geändert hat (wirkt ohne Zutun auf allen Seiten)
- **Seitentitel** (Basis): Zusatz „ | Hausarztpraxis Fuhlsbüttel“, entfällt, wenn „Fuhlsbüttel“ schon im Titel steht.
- **Kopfzeile**: neue Stufen – Telefon ab 600 px, Termin-Knopf ab 736 px, volle Navigation ab 1040 px; dazwischen enger gesetzt. Von 320 bis 1440 px passt alles in die Inhaltsbreite (in 10-px-Schritten gemessen, mindestens 7 px Luft an jeder Schwelle).
- **Überschriften**: `hyphens: manual`, `overflow-wrap: break-word` (unter 480 px `anywhere`), `min-width: 0`. Passt ein Wort ohne weiche Trennstelle nicht in die Zeile, setzt `seite.ts` `.trennt` – nur dann trennt der Browser selbst. Achtung: Chrome ignoriert weiche Trennstellen, sobald `hyphens: auto` gilt – seitenlokale `hyphens: auto` an Überschriften und Akkordeon-Fragen deshalb entfernen.
- **`.dachzeile`**: Raster statt Flex, läuft bei 320 px nicht mehr über; unter 380 px kürzerer Strich.
- **`.prosa`**: 37rem, automatische Trennung nur unter 768 px, Links ohne Trennung, lange Adressen dürfen umbrechen.
- **`.strich-liste`** (und Striche in `.prosa`, Leistungsliste): 2 px statt 1,5 px – überall gleich kräftig.
- **`.faktenliste`**: gemeinsame Begriffsspalte (so breit wie das längste Wort), unter 26rem gestapelt.
- **Chip**: Radius 1rem (zweizeilig weich gerundet statt Kapsel). **Knopf groß** bis 360 px ohne führendes Icon. **`[data-kopieren]`** ohne JS unsichtbar.
- **Akkordeon**: Frage mit `min-width: 0`, Plus-Knopf bleibt im Bild; Texte mit `titelText`/`fest`; Druck: alles offen.
- **Sprechzeiten**: Tabelle ragt nie über den Rand (enger werdende Zellabstände, Zeilenform unter 26.5rem); heutiger Tag auch ohne PraxisTafel markiert; kompakt ohne Prüf-Marke wie bisher (jetzt per `pruefen` einschaltbar).
- **SeitenKopf**: Ginkgo-Zeichnung unter 900 px ausgeblendet, darüber lässt der Text ihr Platz; Brotkrumen-Trenner am Zeilenende.
- **Notfallband**: keine Lücke nach „112“ unter 720 px. **Lageplan**: Kontur, Extern-Zeichen an „Route planen“, „Heschredder“ mobil ganz.
- **Pruefen**: Aufklapptext bleibt im Bild (verschiebt sich, öffnet nach oben), max. 26rem hoch mit Scrollen, Escape schließt.
- **Preisliste**: Preise in Figtree 500 mit Tabellenziffern und Umbruch; Zwischenstufe 761–1100 px; `.preisliste__label` für den gestapelten Zustand.
- **Rechtstexte**: Baustein Rechtstext; Impressum und Datenschutz sind umgestellt (Zahl der offenen Stellen im Entwurf, aktueller Abschnitt im Inhaltsverzeichnis markiert, weiche Trennstellen in den Überschriften). Das wirkungslose remark-Plugin ist aus `astro.config.mjs` entfernt.

### Seitenlokale Umgehungen, die jetzt ersetzt werden können

**/praxis/ (`praxis.astro`)**
- `.sprung` im SeitenKopf → `<Sprungmarken eintraege={sprungmarken} />` (bei 320 px drei bis vier Zeilen? → `mobil="scrollen"`); CSS `.sprung` löschen.
- `.blatt__zeichen` mit `--ruhe`/`--marke-*` → `<GinkgoMarke teil="a" groesse="4.5rem" />` bzw. `teil="b"` (Abstand unten seitenlokal lassen).
- `praxisSchema().filter(…Physician)`: erledigt – /praxis/ bindet seit dem 25.11.2026 `praxisSchema()` ein (Praxis plus Ärztinnen als Person).
- Team-Kopf: `anordnung="geteilt"` hat jetzt `ausrichtung="oben"` (kein Loch oben links).
- `.arzt__fakten` → `.faktenliste` (Begriffsspalte passt sich dem längsten Wort an, schmal gestapelt) – nur wenn das gestapelte Aussehen der Karte nicht gewollt ist; sonst lassen.
- Strichstärke der `.strich-liste`: erledigt (global).

**/leistungen/<bereich>/ (`leistungen/[bereich].astro`)**
- `:global(.bereichskopf .seitenkopf__text > .vorspann)` + `text={b.claim}` → `untertitel={b.claim}`; die Regel und `class="bereichskopf"` entfallen.
- Inline-Skript für die Sprungleiste → Attribut `data-sprungmarken` an `<nav class="leiste__karte">` (setzt dasselbe `aria-current="location"`); Skript löschen, CSS für `[aria-current]` bleibt.
- Aufklappbare Sprungliste unter 960 px → wahlweise `<Sprungmarken eintraege={…} mobil="scrollen" />`.
- Selbstzahler-Chip (`a.chip.kosten__link` mit `::after`) → `<Chip href="/selbstzahler/" icon="euro" pfeil zusatz=" – zur Kostenübersicht">{marke}</Chip>`; CSS `.kosten__link` löschen.
- `.zweispalter :global(.dachzeile), :global(.akkordeon__frage)` (≤ 480 px `hyphens: auto` / `overflow-wrap: anywhere`) und `::before { display: none }` (≤ 380 px) → löschen: erledigen `.dachzeile` und Akkordeon jetzt selbst; das lokale `hyphens: auto` verhindert sogar die Trennung an der Wortfuge.
- Überschriften `{l.titel}` → `{titelText(l.titel)}` (z. B. „Jugend­gesundheits­untersuchung“, „Tauch­tauglichkeits­untersuchung“ trennen dann an der Wortfuge statt per Browser).
- `.leistung__text`/`.einleitung` `hyphens`-Regeln → entbehrlich, wenn `.prosa` benutzt wird.
- FAQ-Verweise auf einzelne Fragen: `<Akkordeon … praefix={`frage-${b.slug}`} />`.

**/selbstzahler/ (`selbstzahler.astro`)**
- `.sprung` im Kostenkopf und eigenes Kopf-Markup → `<AbschnittsKopf anordnung="geteilt" ausrichtung="oben" …><Sprungmarken slot="rechts" … /></AbschnittsKopf>`.
- `.gruppe .preisliste …`-Überschreibungen → globale `.preisliste` (Figtree 500, Umbruch, Zwischenstufe 761–1100 px): Betrag in `<span class="preisliste__betrag">`, Zusatz in `<span class="preisliste__zusatz">`, Beschriftung `<span class="preisliste__label" aria-hidden="true">Voraussichtliche Kosten</span>` statt `.kosten__label`. Die eigene Stufe 700–1199 px kann bleiben oder entfallen (dann gilt 761–1100 px).
- `:global(.hinweis.abrechnung …)` → `<Hinweis … groesse="gross">` (Zweispaltigkeit ab 1000 px seitenlokal lassen).
- Pruefen: `max-height` und die Links-Korrektur 600–699 px → global erledigt, Regeln löschen.
- `.strich-liste` mit `line-height: 1.625rem` → entbehrlich.
- Weiche Trennstelle in „Selbstzahlerleistungen“ → SeitenKopf/AbschnittsKopf setzen sie selbst (`titelText`); eigene h3 mit `titelText()` ausgeben.

**/faq/ (`faq.astro`)**
- `ohneTrennung()` (U+2060) → entbehrlich, das Akkordeon wendet `fest()` an (die Funktion schadet aber nicht; Suche normalisiert U+2060 bereits).
- „Ihre Frage war nicht dabei?“-Tafel → `<TerminBand titel="Ihre Frage war nicht dabei?" … zweiteAktion={{ href: '/service/#anfrage', label: 'Zum Formular', icon: 'rezept' }}><Sprechzeiten variante="kompakt" pruefen /></TerminBand>` (Notfallband danach eigenständig).
- `<Pruefen …>` neben `<Sprechzeiten variante="kompakt" />` → `<Sprechzeiten variante="kompakt" pruefen />`.
- Icon-Ausblenden des großen Knopfs unter 22.5em → global erledigt.
- Verlinkbare Fragen: `<Akkordeon eintraege={g.fragen} praefix={`frage-${g.slug}`} ebene="h3" />` (Antwort zu neuen Patientinnen und Patienten kann dann auf die andere Frage verlinken).
- Themenleiste: Markierung des sichtbaren Themas leistet `data-sprungmarken` an `<nav class="themen">` (eigenes Skript dann kürzen).

**/kontakt/ (`kontakt.astro`)**
- `zeitraum()`, `heuteIso`, Filter `geschlossen` → `kommendeSchliesszeiten()` aus `lib/zeiten.ts` (oder `<Sprechzeiten heute hinweise schliesszeiten />`); das Ausblenden im Browser leistet `data-zu-bis` (statt `data-geschlossen`/`data-bis`-Skript).
- `@container (max-width: 28.4rem) { .tafel__woche .zeiten { max-width: 25.9rem } }` → löschen (Tabelle passt jetzt selbst).
- `:global(.kontaktblock__gross)` → `<KontaktBlock grosseNummer>`; `@container (max-width: 33rem) … .faktenliste > div` → löschen (im Baustein).
- Lageplan: `outline` und `.lageplan__links .knopf::after` → löschen (im Baustein; sie erzeugen jetzt dasselbe noch einmal, sichtbar ändert sich nichts).
- `ohneTrennung()` + `.nicht-umbrechen` → `{fest(text)}`.
- `.sprung` → `<Sprungmarken>` (der Notfall-Link als dunkle Pille bleibt dann seitenlokal oder entfällt).
- Ohne TerminBand: Wenn gewünscht, `<TerminBand zweiteAktion={false} />`.

**/karriere/ (`karriere.astro`)**
- `fest()` mit `set:html` → `fest()` aus `lib/text.ts` als reiner Text (`<p>{fest(absatz)}</p>`), schützt „(m/w/d)“, „E-Mail“, „U-Bahn“ ohne Spans.
- `html:not(.js) … [data-kopieren]` → global erledigt.
- Chip-Radius `--r-m` → global gelöst (1rem), Regel löschen.

**Fehlerseite 404 (`404.astro`)**
- `.fehler__buehne` (absolut über dem Kopf) und `:global(.seitenkopf__text) { max-width … }` → `<svg slot="motiv" …>` im SeitenKopf.
- „Zur Startseite“: `icon="haus"` möglich.

**Startseite (`index.astro`)**
- h2 „Selbstzahlerleistungen: Kosten vorab kennen“ und weitere eigene Überschriften → `{titelText(…)}` (sonst bei 320 px automatische Trennung über `.trennt`).
- KontaktBlock stapelt unter 33rem jetzt selbst (dort keine Seitenregel nötig).

**Service (`service/index.astro`, `danke`, `fehler`)**
- Heute-Markierung der Sprechzeiten funktioniert jetzt auch ohne PraxisTafel.
- Lange Hinweise mit Liste: `<Hinweis groesse="gross">`. `data-kopieren` ist ohne JS automatisch unsichtbar.

**Impressum, Datenschutz** – umgestellt auf `Rechtstext` (siehe Rezept 3); keine Umgehungen mehr.

## Änderungen (Restbefunde)

Alles abwärtskompatibel: keine Prop und keine Klasse umbenannt oder entfernt.

### Text und Umbruch (`lib/text.ts`, `scripts/seite.ts`)
- **`fest()`** ohne Lookbehind (läuft auch in Safari < 16.4; `scripts/anfrage.ts` importiert sie jetzt, die doppelte Logik dort ist aufgelöst). Neu geschützt: geschütztes Leerzeichen vor freistehendem „ – “ (keine Zeile beginnt mit dem Gedankenstrich) · Spannen ohne Leerzeichen („9:00–11:30“, „80–115 €“, „24.–26.“, „Mo–Fr“) · Kopplungen mit Abkürzung, Zahl oder Einzelbuchstabe: kein Umbruch vor „EKG“, „19“, „D“ („Belastungs-EKG“, „Langzeit-EKG“, „COVID-19“, „Vitamin-D“), nach der Abkürzung nur, wenn das folgende Wort über 10 Buchstaben hat („HbA1c-Wert“, „COVID-19-Impfung“ bleiben ganz, „COVID-19-/Standardimpfung“ darf umbrechen) · feste Paare „Magen-Darm“, „Langzeit-Blutdruck“ · E-Mail-Adressen und Domains („aerztekammer-hamburg.org“) brechen nie am Bindestrich. „Lkw-Führerschein“ & Co. dürfen weiter am Bindestrich umbrechen.
- **E-Mail-Adressen**: `mailTeile()` setzt den Wortverbinder selbst, `mailHtml()` neu; wirkt in PraxisTafel, KontaktBlock, Fußzeile, Startseite (Postfach), Karriere, Service und – über `bereiteRechtstextAuf` – in Impressum und Datenschutz. Das `href` bleibt sauber; `seite.ts` entfernt U+2060/U+00AD beim Kopieren.
- **`trennstellen()`**: Wortteile „krankenhaus“, „klinik“, „programm(e)“ neu; Wörter ab 16 Buchstaben ohne bekannten Wortteil bekommen die Fuge nach „-ungs“, „-heits“, „-keits“, „-schafts“, „-tions“ („Lungenfunktions-/prüfung“).
- **Überschriften**: Mit Skript gelten weiche Trennstellen nur noch, wo ein Wort ohne sie nicht in die Zeile passt (`html.js … { hyphens: none }`, `seite.ts` setzt `.trennbar`). Auf breiten Bildschirmen also kein „Vorsorge-/untersuchungen“, „Naturheil-/verfahren“ mehr (gemessen: bei 768, 1024 und 1440 px nur noch Trennungen in Wörtern, die nicht in die Spalte passen). Ohne Skript bleibt es bei `hyphens: manual`.
- **`zuLang()`** (Abschnitt 10): Das schmale Stück wird nur noch übergangen, wenn es der Trennstrich einer genutzten weichen Trennstelle ist – ein überlanges Wort mit einem Buchstaben Rest („Bundeswehrkrankenhau/s“) wird jetzt erkannt. Erkannt werden Wortteile ab 5 Zeichen (vorher 10).

### Bausteine
- **`.faktenliste`**: Die Begriffsspalte ist so breit wie das längste Wort, aber nie unter 7.5rem (unsichtbarer Block in `dt::after` statt `min-width`, das die automatische Untergrenze ersetzt hatte). „Zusatzbezeichnung“ passt ohne Seitenregel.
- **Akkordeon**: Links in Antworten mit mindestens 44 px Klickhöhe (Verweis `.textlink` ohnehin, Links im Text über `padding-block`).
- **`.punktliste__wert`**: Figtree 600 wie `.preisliste__betrag`, Tabellenziffern, Dunkelblau; Beträge brechen nicht um (`fest()`), mehrteilige Angaben mit `preisText()`.
- **Leistungsliste**: Trenner „·“ mit geschütztem Leerzeichen davor – er bleibt am Ende der Zeile beim Stichwort davor und beginnt nie eine Zeile.
- **Notfallband** (auch angedockt an der PraxisTafel) bis 380 px: Beschriftung oben, Nummer darunter (kein „Bereitschafts-/dienst“ mehr), Warnzeichen neben dem Titel, der Text nutzt die ganze Breite. **PraxisTafel** bis 380 px: Adresse und E-Mail ohne Zeichen davor, damit die Domain in eine Zeile passt.
- **Knopf**: Zustand „sendet“ = `aria-disabled="true"` + `aria-busy="true"`: volle Farbe, drehender Ring statt der Icons (`knopf-dreht`). Gesperrt (`disabled` / `aria-disabled`) ohne Deckkraft-Abschwächung: primär Weiß auf Blau-500 (7,6 : 1), sekundär/ruhig in Sekundärfarbe.
- **Hinweis `art="fehler"`**: ruhig – heller Grund, Streifen links, Titel in Fehlerrot (6,2 : 1), Links in Textfarbe mit roter Unterstreichung, Fokusring nur bei Tastatur (`tabindex="-1"`).
- **Aktionsleiste**: weicht Bereichen mit `data-leiste-weicht` (siehe Skript-Haken); „Rezept“ führt zu `/service/?anliegen=rezept#anfrage`. Ebenso „Rezept anfragen“ im Menü der Kopfzeile.
- **Abschnitt**: weitere Attribute werden durchgereicht (`data-…`, z. B. `data-leiste-weicht`).
- **Sprungmarken**: Eintrag `{ titel, href, icon?, betont? }` – `betont` = warme Pille mit Ziegel-Rand (als aktueller Abschnitt dunkel wie alle), `icon` steht vor dem Titel. Zwei gleichzeitig sichtbare Ziele: Adresse bzw. letzter Klick gewinnt.
- **`.preisliste`**: Kostenspalte 16rem (drei Spalten); 761–1100 px: Kopfzeile mit eigener Spaltenaufteilung (Kopf „Voraussichtliche Kosten“ einzeilig, rechte Kante = Beträge), Leistung und Hinweis mit gemeinsamer rechter Kante (40rem); gestapelt (bis 760 px) 0.9rem Luft über der Kostenzeile, wenn `.preisliste__label` dasteht; Beträge in `.preisliste__zusatz` in Lesegröße; bis 479 px dürfen Leistung, Beschreibung und Hinweis trennen.
- **Pruefen** (nur Entwurf): öffnet nur dann nach oben, wenn der Text ganz unter die klebende Kopfzeile passt; der scrollbare Text ist kein eigenes Tab-Ziel (`tabindex="-1"`); kein `title` mehr (der Text erschien doppelt) – Screenreader lesen Pille und Text über `aria-label`.
- **GinkgoTafel** 760–1079 px: Blattmarke über der Beschriftung, die Titel bekommen die ganze Spaltenbreite (kein „Natur-/heilkunde“ bei 768 px). Titel laufen durch `titelText()`, Texte durch `fest()`.
- **SeitenKopf**: `--seitenkopf-bild` ist jetzt der ganze Platzbedarf (Breite, Versatz, Drehung der Zeichnung plus 2.5rem Luft); Motive bekommen `seitenkopf--mit-motiv` mit eigenem Wert. Karriere bei 1024/1200 px: 41/42 px Abstand zwischen Text und Zeichnung.
- **Foto** (Platzhalter, damals FotoPlatzhalter): Beschriftung 16 px; kleine Flächen (unter 10.5rem) zeigen sie weiter – ohne Kamera-Zeichen, über die Breite, zur Not zweizeilig. **Lageplan**: Schild „Praxis“ 16 px. (`--fs-label` und die Logo-Zeilen unverändert.)
- **Rechtstext**: Absätze mit `<br>` (Adressblöcke) werden in `bereiteRechtstextAuf` zu `p.zeilen > span.zeile`; jede Zeile hat einen hängenden Einzug (1.1em).

### Entfernte seitenlokale Umgehungen
- `/service/`: Knopf-Überschreibung „sendet“, Farben der Fehlerzusammenfassung, `html.leiste-an/-weg`-Stile; `anfrage.ts`: eigene `fest()`-Kopie und `steuereAktionsleiste()`. Links mit `?anliegen=…` auf die Service-Seite selbst laden nicht neu (Eingaben bleiben), sie wählen und springen nur.
- `/kontakt/`: `kartenTitel`-Regex für „krankenhaus“, Notfall-Pille per `:global(a[href='#notfall'])` samt CSS-Maske → `{ …, icon: 'warnung', betont: true }`.
- `/leistungen/` und `/leistungen/<bereich>/`: eigene Fuge („-ungs“ …) und Gedankenstrich-Regel in `satz()` (beides jetzt in `trennstellen()` bzw. `fest()`; die Schwelle „ab 20 Buchstaben“ in `titel()` bleibt).
- `/praxis/`: `lesetext()` → `fest()`; `min-width: min-content` an `.arzt__fakten dt`.
- `/selbstzahler/`: Korrekturen der Kostenspalte (Breite, Zwischenstufe, Abstand, Zusatz-Betrag, Trennung) – übrig bleibt nur der eigene Zellaufbau (`.kosten`, Prüf-Marke).
- Startseite: `betrag()` → `preisText()`; Rezept-Links → `?anliegen=rezept#anfrage`, „Befund oder Arztbericht senden“ → `?anliegen=befund#anfrage` (die Karte „Rezept oder Überweisung“ bewusst ohne Vorauswahl).
- `/404`: `--seitenkopf-bild` (macht der SeitenKopf jetzt selbst).

## Änderungen (SEO/GEO 25.11.2026)

- **Titel und Beschreibungen** aller Inhaltsseiten neu: Suchbegriff vorn, „Hamburg-Fuhlsbüttel“ statt nur „Fuhlsbüttel“, höchstens 60 Zeichen (eignung-atteste 61), Beschreibungen 120–155 Zeichen. Wo sie Fakten nennen (Namen der Ärztinnen, Adresse, Linien), kommen diese aus `praxis.ts`.
- **Einleitungen**: je Seite ein Satz mit Praxisart und Ort, sonst unverändert. `/faq/` hat einen eigenen Kopf (`faqKopf` in `src/inhalte/faq.ts`, H1 „Häufige Fragen an unsere Praxis“); die Startseite behält „Gut zu wissen“.
- **FAQ-Antworten** nennen die Fakten selbst (Termin mit Telefonnummer, Sprechzeiten, Akutsprechstunde, Anfahrt mit allen Verkehrsmitteln) statt nur auf die Kontaktseite zu verweisen; neue Frage „Welche Ärztinnen arbeiten in Ihrer Praxis?“. Das Schlussband auf `/faq/` zeigt die Schließzeiten (`<Sprechzeiten variante="kompakt" pruefen schliesszeiten />`).
- **Zusatzbezeichnungen** stehen bei der Ärztin, die sie führt (Naturheilverfahren: Dr. Knöppel-Frenz) – auf /praxis/, /leistungen/behandlung/ und in der FAQ, über `src/lib/aerztinnen.ts`.
- **Strukturierte Daten**: siehe `schema.ts` unter „Hilfen in src/lib/“. `design/pruefe-build.mjs` prüft jetzt auch JSON-LD (lesbar, kein `Physician`/`InternalMedicine`, keine BreadcrumbList bei ausgeblendeten Brotkrumen, FAQ-Fragen sichtbar, `knowsLanguage` nur mit sichtbarer Sprache), Canonical auf noindex-Seiten und `/llms.txt`.
- **`/llms.txt`** (`src/pages/llms.txt.ts`): Kurzfassung der Praxis für KI-Suchdienste, aus `praxis.ts`, `zeiten.ts` und den Inhaltsmodulen erzeugt; nicht verlinkt, nicht in der Sitemap.
- **Wortmarke** in Kopf- und Fußzeile: `{' '}` zwischen den Zeilen, damit Textauszüge „Internistische Hausarztpraxis Fuhlsbüttel“ lesen. Sichtbar unverändert.
- **`Basis.astro`**: Seiten mit `noindex` ohne Canonical und `og:url`; nach dem Livegang `noindex, follow` statt `nofollow`; Vorschaubild `og:image` (`public/og/praxis.png`) und `twitter:card = summary_large_image`.
- **`/service/`**: Abschnitt „Per E-Mail“ heißt „Alternativ per E-Mail“ (Formular bleibt der Hauptweg; Anker `#email` unverändert).

## Änderungen (Kundenfeedback 25.11.2026)

- **Darstellungsschalter** in `src/data/praxis.ts`: `PRUEFHINWEISE`, `BILDMARKEN`, `BROTKRUMEN`, `DACHZEILEN` (alle `false`). `Basis.astro` setzt dazu am `<html>` die Klassen `ohne-pruefhinweise`, `ohne-bildmarken`, `ohne-brotkrumen`, `ohne-dachzeilen`; `basis.css` blendet aus (`.dachzeile`, `.foto__marke`, `.karussell__marke`, `.kachel__marke`, `.polaroid__marke`, `.split__symbol`, `.brotkrumen`, `mark.offen`). `Pruefen`, der Entwurfshinweis in `Rechtstext`, die Entwurfshinweise auf `/selbstzahler/` und die Brotkrumen im `SeitenKopf` werden gar nicht erst gerendert. Neue Bausteine: Dachzeile und Marken trotzdem mit diesen Klassen auszeichnen, dann folgen sie dem Schalter.
- **Notfall:** Der Abschnitt „Im Notfall“ auf `/kontakt/` (Notfallpraxen, weitere Anlaufstellen) ist entfallen; Verweise zeigen auf `/leistungen/akut/#notfall`. Notruf und Bereitschaftsdienst stehen weiter im Notfallband (Startseite), in der Fußzeile und auf der Akut-Seite. Das Anfrage-Formular im Pop-up zeigt keinen Notfallhinweis mehr (`notfall={false}`), auf `/service/` schon.
- **/praxis/**: „Was uns wichtig ist“ ausgeblendet (`werteZeigen = false` in praxis.astro).
- **Fotos:** neu `fotos.selbstzahler` (lächelnde Patientin, Startseite und Seitenkopf /selbstzahler/).
- **Startseite:** Hero ohne Dachzeile und Häkchen; darunter eine Zeile Sprechzeiten (`.auftakt__zeiten`, Link auf `/kontakt/#sprechzeiten`, aus `sprechzeiten` gebildet und nach Zeitspannen gruppiert, z. B. „Mo–Fr 9:00–11:30 Uhr · Mo, Di, Do 16:00–18:00 Uhr“; ein Samstag erscheint automatisch; unter 27,5rem Spaltenbreite als zweizeilige kleine Tabelle). Einleitung seit 25.11.2026 auf Praxisart und Ort ausgerichtet („Ihre internistische Hausarztpraxis in Hamburg-Fuhlsbüttel …“). Selbstzahler: die Vorschau der Kostenübersicht (`.vorschau`) ist entfallen, an ihrer Stelle `<Foto format="quer" bild={fotos.selbstzahler}>` (4:3 ab 1200 px, 1:1 900–1199, 3:2 600–899, 4:3 darunter; unter 900 px über dem Text). Häufige Fragen starten geschlossen. Der Satz unter dem Ginkgoblatt im Split ist gestrichen (`haltung.stiel` entfällt).
- **Kontakt:** Die Aktionsknöpfe stehen im Seitenkopf (`.kopf-aktionen`, mobil volle Breite untereinander); die Sprechzeiten sind eine kompakte Karte `.zeitkarte` (`#sprechzeiten`: heute oben, darunter die Woche als Tabelle); KontaktBlock ohne große Nummer. Die Sprungmarken und die hohe Tafel sind entfallen.
- **Leistungsseiten:** `SeitenKopf hintergrund={fotos.leistungen[slug]}`; Häufige Fragen starten geschlossen.
- **Rechtstexte:** Bei `PRUEFHINWEISE = false` entfernt `Rechtstext` (über `ohneOffeneReste()` aus `src/lib/recht.ts`) Absätze und Listenpunkte, die nur aus einer OFFEN-Markierung bestehen, Zeilen wie „Karte: <OFFEN>“ und danach leere Abschnitte – auch aus dem Inhaltsverzeichnis. Gezählt wird vorher, die Build-Sperre im Live-Zustand greift also weiter.
- **Ausgeblendet trotz Sonderklasse:** `.arzt__marke` (Marke auf den Arztporträts) steht in der Ausblendliste von `BILDMARKEN`; die Dachzeilen der Service-Pille rendern nur bei `DACHZEILEN = true`. Der Bildnachweis im Impressum nennt die Unsplash-Fotos ohne das Wort „Symbolbilder“.

## Änderungen (Kundenfeedback 18.11.2026)

Weniger Text, mehr Bild: neue Bausteine GinkgoSplit, LeistungsKacheln, GinkgoWachstum, Karussell, Pinnwand, ServicePille und AnfrageFormular (siehe oben). Neue Fotos stehen in `src/data/fotos.ts` (`leistungen`, `split`, `karussell`, `pinnwand`, `kontakt`). Der Schalter `fotosFolgen` und der Hinweis „Unsere Fotos entstehen gerade …“ sind entfallen, ebenso die Pille „Porträt folgt“.

### Startseite
Reihenfolge: Hero → Wie wir arbeiten (GinkgoSplit bild, Kopf mittig, Link „Mehr über unsere Praxis“ auf der Nahtachse) → Team (Text oben, drei Karten darunter) → Leistungen (LeistungsKacheln ton="sand" + GinkgoWachstum stiel im Slot deko) → Selbstzahler (Vorschau der Kostenübersicht) → Service (E-Mail-Block + drei Wege als Reihe) → Häufige Fragen → So erreichen Sie uns → TerminBand → PraxisTafel (mit Notfallband) direkt vor der Fußzeile.
- Vorschau Kostenübersicht (.vorschau): alle preisgruppen, je höchstens 4 Positionen, Wortlaut unverändert; feste Höhe wie die frühere Beispielkarte (29,5rem ≥ 1200 px · 33rem 900–1199 · 26,5rem 600–899 · darunter clamp(30rem, 67rem − 100vw, 47.5rem)); unten ein Verlauf mit „Ganze Kostenübersicht ansehen“. Die ganze Karte ist ein Link auf /selbstzahler/#kosten (ein Tab-Halt, Fokusring um die Karte); die Prüf-Marke bleibt darüber bedienbar. Hover/Fokus: Karte hebt sich, Liste rückt 2,5rem nach oben, Pille füllt sich – bei reduzierter Bewegung ohne Verschiebung.
- Service-Wege (.aktionen): Icon, h3, Satz aus startseite.service.karten, Link (Ziele in serviceAktionen); ganze Spalte klickbar. Ab 960 px drei Spalten mit Haarlinien (subgrid), 640–959 px Icon links, darunter Icon neben dem Titel.
- Team: Ärztinnen ohne Beschriftung – Symbolbilder tragen die Marke „Symbolbild“.
- Neue Fotos: fotos.split.innere / .natur und fotos.leistungen[slug] erscheinen ohne Änderung an der Seite.

### Praxis
Seitenkopf → Karussell (`fotos.karussell`, 600 px) → „Wie wir arbeiten“ mit GinkgoWachstum `blatt` (klebt neben den drei Textblöcken) → GinkgoSplit `farbe` (Internistinnen als Hausärztinnen · Naturheilverfahren als Ergänzung, ids `innere-medizin` / `naturheilverfahren`) → Werte → Ärztinnen als senkrechte Karten (Foto volle Breite, rund 280 px hoch) → Pinnwand „Unser Praxisteam“ mit Zettel → TerminBand.

### Leistungen
Die sechs Bereiche als LeistungsKacheln (3 × 2 mit Fotos). Anker `/leistungen/#<bereich>` funktionieren weiter.

### Selbstzahler
/selbstzahler/ – Preise zuerst: SeitenKopf mit `<Sprungmarken id="gruppen" class="kopf-marken">` (Gruppen mit Kurztiteln, zuletzt „Abrechnung und Ablauf“) → `#kosten` (hell, Abstand klein; je Gruppe `#<slug>`, darunter `#abrechnung`) → `#ablauf`: Erklärblöcke aus `selbstzahlerEinleitung` als geschlossenes `<Akkordeon ebene="h3">` im Zweispalter (Kopf links klebend, ab 960 px). Jeder Block ist verlinkbar (`#was-sind-selbstzahlerleistungen`, `#so-rechnen-wir-ab`, `#vor-der-leistung`); der Prüftext steht in der Antwort. „Zur Übersicht“ führt zu `#gruppen`, `#kosten` bleibt Ziel der Leistungsseiten. Gestapelt (bis 760 px) zeigt die Seite die Kosten direkt unter der Leistung, Hinweis und GOÄ-Ziffern darunter – nur per `order`, Quelltext- und Vorlesereihenfolge bleiben Leistung · Hinweis · Kosten.

### Kontakt
`/kontakt/`: Bento oben – SeitenKopf (Klasse `kontakt-kopf`) und `.oben__raster` teilen Raster 5fr | 6fr und `--bento-spalt`. Foto `fotos.kontakt` im Slot `motiv` (Foto quer, Platzhalter mit Motiv 3, wenn es fehlt) ist ab 960 px genau so breit wie die Sprechzeiten-Tafel, reicht von den Brotkrumen bis zu den Sprungmarken und bestimmt die Höhe nie selbst (absolut in der Zelle); darunter volle Breite nach den Sprungmarken (Tablet 2:1, Handy 3:2). Die Seite überschreibt dafür `.seitenkopf__innen`, `.seitenkopf__motiv` und `--seitenkopf-bild` per `:global(.kontakt-kopf …)` – Änderungen am SeitenKopf hier prüfen. „Zum ersten Mal bei uns“ (`#neupatienten`) ist eine Karte über die volle Breite: ab 960 px Foto `fotos.teamPraxis` links, Überschrift und Einleitung rechts, darunter die Mitbring-Liste zum Abhaken (echte Kontrollkästchen, nichts wird gespeichert). Der letzte Absatz aus `neupatienten.text` leitet die Liste ein. Der Abschnitt „Erreichbarkeit“ ist entfallen; `kontakt.erreichbarkeit.text[0]` bleibt für die FAQ.
