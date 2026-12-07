# Bau der Unterseiten – Berichte

## praxis

Die Seite /praxis/ („Praxis und Team“) ist gebaut und liefert HTTP 200; angelegt wurde nur src/pages/praxis.astro. Kein horizontaler Überlauf bei 1440, 1024, 768, 390 und 320 px; geprüft in sechs Screenshot-Runden einschließlich Zwischenbreiten (360–1280), Tastaturfokus und Sprungzielen (#team, #naturheilverfahren landen unter der klebenden Kopfzeile). Hover-Zustände sind nicht geprüft.

Aufbau:
1. **SeitenKopf** (Sand): Brotkrumen „Startseite › Praxis“, H1 mit kursiver Betonung „internistisch“, Vorspann. Im Slot eine Sprungmarken-Leiste „Auf dieser Seite“ mit fünf Pillen (Arbeitsweise, Innere Medizin, Naturheilverfahren, Werte, Team), je 44 px hoch.
2. **Haltung** `#haltung` (hell): links Dachzeile und H2 „Wie wir arbeiten“, darunter die drei Textblöcke mit Haarlinien. Rechts der FotoPlatzhalter im Bogenformat mit Echo-Linie; er klebt ab 900 px Breite und 720 px Höhe neben dem Text, mobil steht er darunter. Am dritten Block ein Textlink zum Formular (/service/#anfrage).
3. **Zwei Hälften** `#medizin` (sandtief): `#innere-medizin` und `#naturheilverfahren` als zwei gleichwertige Spalten mit feiner Mittellinie. Jede trägt die kleine Ginkgo-Marke aus dem Sprite, links die dunkelblaue, rechts die petrolfarbene Hälfte hervorgehoben. Die GinkgoTafel selbst kommt nicht vor. Darunter der Link „Alle Leistungen im Überblick“.
4. **Werte** `#werte`: dunkelblaue gefasste Tafel als einzige dunkle Fläche der Seite, H2 „Was uns *wichtig* ist“, vier Werte im 2×2-Raster (mobil einspaltig).
5. **Team** `#team` (Sand): Kopf mit `teamEinleitung`, dann zwei Ärztinnen-Karten mit `id` = Slug, passend zu den Physician-`@id`s. Jede Karte zeigt Porträt-Platzhalter, Name mit „Dr.&nbsp;med.“, Facharzt und eine Faktenliste: Zusatzbezeichnung als Chip, Schwerpunkte, Sprache(n), Werdegang nur wenn `vita` gefüllt ist. Die Karte hat vier Layoutstufen per Container-Query. Darunter der gemeinsame Praxisteam-Block mit Teamfoto-Platzhalter, „Vier Medizinische Fachangestellte“ und dem Satz „Unsere Fotos entstehen gerade …“.
6. **TerminBand**.

Der Praxisteam-Block wechselt automatisch auf eine Namensliste, sobald in `team` echte Namen stehen; das habe ich nur mit den Platzhalter-Namen getestet. Der Foto-Satz hängt an der Konstante `fotosFolgen` in der Seite und muss von Hand auf `false` gesetzt werden.

Alle `pruefen`-Felder laufen über den Baustein Pruefen (offen), `offen`-Listen werden nicht ausgegeben, und die Seite enthält keine Aussage zu Online-Terminbuchung oder PatMed. Strukturierte Daten: zwei Physician-Einträge (aus `praxisSchema()` gefiltert) und die BreadcrumbList. Titel und Beschreibung kommen aus `praxisSeite.seo`.

### Wünsche an gemeinsame Bausteine
- Basis.astro: Das Suffix wird angehängt, obwohl seo.title schon „Hausarztpraxis Fuhlsbüttel“ enthält. Ergebnis: „Praxis und Team – Hausarztpraxis Fuhlsbüttel | Internistische Hausarztpraxis Fuhlsbüttel“. Wunsch: Suffix auch weglassen, wenn praxis.kurzname im Titel steht (oder die seo.title-Werte kürzen).
- AbschnittsKopf, Anordnung „geteilt“: Option für Ausrichtung oben. Bei langem Einleitungstext und einzeiliger Überschrift entsteht durch align-items: end ein Loch oben links; ich habe im Team-Abschnitt deshalb „gestapelt“ genommen.
- .faktenliste: Die Begriffsspalte (min. 7.5rem) ist zu schmal für lange Begriffe wie „Zusatzbezeichnung“ und bricht mitten im Wort. Wunsch: Variante mit breiterer Spalte oder gestapelt per Container-Query. Bisher seitenlokal gelöst (.arzt__fakten).
- Sprungmarken-Leiste „Auf dieser Seite“ (Pillen-Links, 44 px) als gemeinsamer Baustein oder Hilfsklasse – andere lange Unterseiten brauchen dasselbe. Bisher seitenlokal (.sprung).
- Blatt-Marke als eigener kleiner Baustein, z. B. <GinkgoMarke teil="a|b|stiel" />. Die Logik steckt in GinkgoTafel; ich habe die CSS-Variablen (--marke-a/-b/-stiel, --ruhe) lokal nachgebaut.
- Personen-Karte (Porträt, Name, Facharzt, Faktenliste) als Baustein, falls Ärztinnen auch auf anderen Seiten ausführlich vorkommen.
- lib/schema.ts: eigener Export für die Physician-Einträge (z. B. aerztinnenSchema()), statt praxisSchema() nach @type zu filtern.
- inhalte/typen.ts (PraxisTexte): Felder für Dachzeile und Titel der Abschnitte Haltung, Werte und Team fehlen.
- design/shot.sh: Bei vielen parallelen Aufrufen greift --scroll bzw. --eval gelegentlich nicht (Bild zeigt den Seitenanfang). Einzeln aufgerufen stimmt es.

### Inhaltliche Auffälligkeiten
- Seitentitel: seo.title plus Layout-Suffix ergibt einen doppelten Praxisnamen und deutlich über 60 Zeichen (siehe Wunsch zu Basis.astro).
- Abschnittstitel fehlen im Inhaltsmodul. Von mir als kurze Gliederungstexte gesetzt: Dachzeile „Arbeitsweise“ mit H2 „Wie wir arbeiten“ (wie im LIESMICH-Rezept), Dachzeile „Werte“ mit H2 „Was uns wichtig ist“ (Wortlaut aus kopf.text). Für das Team habe ich startseite.team.dachzeile und .titel wiederverwendet („Unser Team“ / „Wer Sie bei uns erwartet“). Bitte freigeben oder in praxis-seite.ts ergänzen.
- Weitere Bedientexte von mir: Sprungmarken „Arbeitsweise, Innere Medizin, Naturheilverfahren, Werte, Team“, Etikett „Auf dieser Seite“, Links „Zum Formular im Bereich Service“ und „Alle Leistungen im Überblick“, Feldbeschriftungen „Zusatzbezeichnung(en)“, „Schwerpunkte“, „Sprache(n)“, „Werdegang“, Titel „Unser Praxisteam“, Zeile „Vier Medizinische Fachangestellte“ (aus team berechnet, wie auf der Startseite).
- Die kursive Betonung „internistisch“ in der H1 ist eine Gestaltungsentscheidung von mir – bitte bestätigen.
- Das Feld `rolle` der Ärztinnen („Praxisinhaberin“ / „Fachärztin“) wird nicht angezeigt: Es stand nicht in der Aufgabenliste und ist laut pruefen unbestätigt. Sobald der Status der zweiten Ärztin geklärt ist (angestellt oder Partnerin), muss er auf der Karte erscheinen (§ 19 Abs. 4 Berufsordnung Hamburg, siehe offen-Liste). „Fachärztin“ als Rolle wäre zudem doppelt zur Facharztbezeichnung.
- Dr. Knöppel-Frenz: „Naturheilverfahren“ steht als Zusatzbezeichnung und als Schwerpunkt und erscheint auf der Karte deshalb zweimal.
- Begriffe: Diese Seite spricht durchgehend von „Naturheilverfahren“ (Zusatzbezeichnung), Startseite und Fußzeile von „Naturheilkunde“. Kein Fehler, aber bitte bewusst entscheiden.
- innereMedizin nennt „Ultraschall, EKG, Belastungs-EKG und Laboruntersuchungen“, die Startseite nur „Ultraschall, EKG und Laboruntersuchungen“. Das Belastungs-EKG ist laut pruefen öffentlich nicht belegt.
- teamEinleitung endet mit „Hier stellen wir uns vor.“ – derzeit folgen aber nur Platzhalter-Porträts und ein Team-Block ohne Namen.
- haltung[2] verweist auf „das Formular im Bereich Service“. Mein Link zeigt auf /service/#anfrage; diese Seite existierte zum Zeitpunkt meiner Arbeit noch nicht.
- JSON-LD: Die Physician-Einträge enthalten die unbestätigten Angaben zu Dr. Schmidt (Name, Facharzt, Sprachen aus der KV-Arztsuche). Im Entwurf steht die Seite auf noindex; vor dem Livegang bestätigen. `worksFor` verweist per @id auf den MedicalClinic-Eintrag, der nur auf der Startseite ausgegeben wird.
- Brotkrumen und Navigation heißen „Praxis“, seo.title „Praxis und Team“ – so belassen.

### Bekannte Schwächen
- Der Abschnitt Innere Medizin / Naturheilverfahren bleibt textlastig (je drei Absätze, nicht kürzbar). Im Entwurfsmodus kommen zwei sehr lange Pruefen-Texte dazu und machen ihn optisch schwerer als im Livezustand.
- Ärztinnen-Karten zweispaltig (ab 1200 px): Der Name steht am Fuß des Porträts, darüber bleibt rechts Weißraum – gewollt, wirkt mit Platzhaltern aber leerer als später mit Fotos.
- Team-Kopf gestapelt statt geteilt: Auf breiten Bildschirmen bleibt die rechte Hälfte neben der Einleitung leer.
- Die Kartenstufen nutzen Container-Queries. Ältere Browser (vor Chrome 105, Safari 16, Firefox 110) zeigen die schmalste Stufe mit Porträt über dem Namen – lesbar, aber nicht optimal.
- Das Bild im Haltung-Abschnitt klebt nur ab 720 px Bildschirmhöhe; auf flachen Querformaten steht es statisch oben neben dem Text.
- Der Zweig „Team mit Namen“ ist nur mit den Platzhalter-Namen getestet, nicht mit echten Daten oder gemischten Zuständen (ein fehlender Name schaltet auf den Sammelblock zurück).
- Hover-Zustände (Sprungmarken, Links) sind nicht per Screenshot geprüft; Fokus ist geprüft (final-praxis-praxis-desktop-fokus.png).
- Bei 320 px belegen die fünf Sprungmarken drei bis vier Zeilen.
- Die Striche der .strich-liste wirken in den Screenshots (DPR 1) unterschiedlich kräftig – ein Rendering-Effekt der 1,5-px-Linie im gemeinsamen CSS, nicht seitenspezifisch.
- Dateinamen der Screenshots: Ich habe das Muster als „final-praxis-praxis-…“ gelesen (Präfix plus Seitenname).

## leistungen

Die Übersicht /leistungen/ und die sechs Detailseiten stehen; alle sieben URLs liefern 200. Geprüft bei 1440, 1024, 960, 768, 390 und 320 px: kein horizontaler Überlauf, genau eine h1, keine doppelten ids, keine toten Sprunglinks, Klickflächen mindestens 44 px, Fokus sichtbar. Nur die Dev-Ausgabe ist geprüft, kein Build und kein Typecheck.

**Eine Abweichung von der Aufgabe:** Die Einleitung steht nicht im SeitenKopf, sondern als Vorspann oben in der Inhaltsspalte (so auch Rezept 2). Der Kopf bleibt dadurch kurz, und Sprungleiste bzw. Notfallband sind im ersten Bildschirm sichtbar. Wenn sie wörtlich in den Kopf soll, ist das eine kleine Umstellung in den Slot.

**Übersicht (`index.astro`)**
- SeitenKopf mit Dachzeile, Titel und Text aus `startseite.leistungen`.
- Sechs große Blöcke auf hellem Grund, getrennt durch Haarlinien: Nummer, Titel (h2, Link über den ganzen Block), Claim, Teaser, „Zum Bereich“.
- Rechts je Block die Liste „In diesem Bereich“ mit allen Leistungstiteln als Sprunglinks auf `/leistungen/<slug>/#<leistung.slug>`. Ab 1000 px dreispaltig, 640–999 px Liste zweispaltig darunter, mobil gestapelt.
- Der Verweis „Selbstzahlerleistung – zur Preisübersicht“ erscheint datengetrieben, wenn alle Leistungen eines Bereichs `selbstzahler` sind (derzeit nur 05).
- Hinweiszeile mit Telefon und Link zur Preisübersicht, dann TerminBand. Schema: BreadcrumbList.

**Detailseiten (`[bereich].astro`, `getStaticPaths` über `leistungsbereiche`)**
- SeitenKopf: Brotkrumen Startseite › Leistungen › Bereich, Dachzeile „Leistungen · 0X“, Titel, Claim als kursiver Untertitel.
- Ab 960 px klebt rechts die Sprungleiste „Auf dieser Seite“ in einer eigenen Rasterspalte, sie überdeckt also nie Inhalt; ist sie höher als das Fenster, scrollt sie in sich. Ein kleines Skript markiert den aktuellen Abschnitt (reine Zugabe).
- Unter 960 px steht stattdessen eine aufklappbare Sprungliste (`details`, ohne JavaScript) über der Einleitung.
- Je Leistung eine `section` mit `id = leistung.slug`: h2, `kurz` als Vorspann, Textabsätze, darunter eine Tafel mit den Fakten als `dl`.
- Die Tafel endet immer mit der Zeile „Kosten“: Chip „Kassenleistung“, „Selbstzahlerleistung“ (Link auf `/selbstzahler/`) oder „Kasse oder Selbstzahler – je nach Anlass“, dazu der `kostenHinweis`. Der Hinweis entfällt, wenn er nur das Chip-Wort wiederholt.
- `pruefen` läuft ausschließlich über `Pruefen` (offen); `offen` und `quelle` werden nirgends ausgegeben. Aussagen zu Online-Terminbuchung oder PatMed werden nicht gerendert.
- Danach „So bereiten Sie sich vor“ (sandtief, Liste mit Haken), „Häufige Fragen“ (Akkordeon samt Link, links klebender Kopf mit Verweis auf `/faq/`), „Weitere Leistungsbereiche“ und TerminBand.
- Der Bereichswechsel zeigt vorherigen und nächsten Bereich als Karten; bei 01 und 06 ersetzt eine Übersichtskarte die fehlende Seite, auf den übrigen Seiten gibt es zusätzlich den Link „Alle Leistungen im Überblick“.
- `/leistungen/akut/` zeigt das Notfallband direkt unter dem Kopf, vor Sprungleiste und Einleitung.
- Titel und Beschreibung aus `bereich.seo`; Schema: BreadcrumbList und FAQPage.

Neue Texte sind nur kurze Bedien- und Navigationstexte (z. B. „Auf dieser Seite“, „In diesem Bereich“, „Zum Bereich“, „Kosten“, „Weitere Leistungsbereiche“, „Vorheriger/Nächster Bereich“).

### Wünsche an gemeinsame Bausteine
- SeitenKopf: Prop für einen Untertitel in kursiver Serif (z. B. `untertitel`). Derzeit wird der Claim über `text` gesetzt und seitenlokal per `:global(.bereichskopf .seitenkopf__text > .vorspann)` umgestaltet – das hängt an den internen Klassennamen.
- SeitenKopf/Brotkrumen: Bei schmalen Breiten bricht die letzte Krume samt Winkel in eine eigene Zeile, die dann mit „›“ beginnt. Schöner wäre, der Trenner bliebe am Zeilenende.
- Akkordeon: `.akkordeon__frage` braucht `min-width: 0; hyphens: auto; overflow-wrap: anywhere`. Bei 320 px schieben lange Wörter („Vorsorgeuntersuchungen“, „Eignungsuntersuchungen“) sonst den Plus-Knopf aus dem Bild. Auf den Leistungsseiten seitenlokal behoben; die FAQ-Seite und die Startseite dürften dasselbe Problem haben.
- `.dachzeile` (basis.css): Lange Versal-Wörter laufen bei 320 px über, weil Strich und Text in einer Flex-Zeile stehen. Wunsch: `min-width: 0` und Trennung für den Text oder Strich unter ca. 380 px ausblenden. Seitenlokal behoben.
- Chip: Variante als Link (`href`, optional Pfeil am Ende, Klickfläche 44 px). Der Selbstzahler-Chip ist derzeit eigenes Markup mit den globalen `.chip`-Klassen und vergrößerter Klickfläche über `::after`.
- Basis-Hilfsklassen: `.mit-seitenleiste` setzt die Seitenleiste im DOM hinter den Inhalt. Für Sprungleisten wäre eine Variante sinnvoll, bei der die Leiste im DOM vorn steht und per Raster rechts platziert wird. Hier mit eigenem Raster `.inhalt` gelöst.
- Überschriften (basis.css): `text-wrap: balance` zusammen mit `hyphens: auto` trennt lange Wörter, obwohl sie ungetrennt in die Zeile passen („Eignungsuntersu-chungen und Atteste“). Seitenlokal über `hyphens: manual` bzw. angepasste Schriftgrade gelöst; ein globaler Blick darauf lohnt.
- Idee für `/leistungen/akut/`: `Sprechzeiten` mit `hinweise` (Zeit der Akutsprechstunde) als kompakte Karte direkt auf der Seite. Bewusst nicht eingebaut; der Text verweist auf die Kontaktseite.

### Inhaltliche Auffälligkeiten
- Übersicht `/leistungen/`: Es gibt kein eigenes seo-Objekt. Verwendet ist der Titel „Leistungen“ und als Beschreibung `startseite.leistungen.text` (116 Zeichen, also unter den empfohlenen 120–155). Ein eigener Eintrag (title/description) in den Inhalten wäre gut.
- Übersicht: Die h1 ist der Praxis-Leitsatz „Ihre Begleitung für Gesundheit und Wohlbefinden“ aus `startseite.leistungen`. Das Wort „Leistungen“ steht nur in Dachzeile und Brotkrume. Für SEO und Orientierung wäre ein eigener Kopf-Text für die Übersichtsseite sinnvoll.
- `akut.seo.title` lautet „Akutsprechstunde und Notfall – Hausarztpraxis Fuhlsbüttel“. Das Layout hängt zusätzlich „| Internistische Hausarztpraxis Fuhlsbüttel“ an, der Praxisname steht also doppelt im Titel (101 Zeichen). Auch die übrigen fünf Titel werden mit dem Anhang 80–90 Zeichen lang.
- akut › „Notfall: 112 oder 116 117“: `kosten` ist `kasse`, dadurch steht dort der Chip „Kassenleistung“ neben dem Hinweis zur kostenfreien 116 117. Das wirkt bei einem Notfall-Abschnitt deplatziert. Vorschlag: `kosten` optional machen oder den Chip für diesen Eintrag ausblenden.
- In den Bereichen behandlung und akut steht bei vielen Einträgen als `kostenHinweis` nur „Kassenleistung“. Die Seite zeigt dann nur den Chip. Für Privatversicherte fehlt ein Hinweis (steht so auch in `akut.offen`).
- „Hausbesuche“ gibt es doppelt: `/leistungen/behandlung/#hausbesuche` und `/leistungen/akut/#hausbesuche`, mit fast gleichem Text und leicht abweichendem Kostenhinweis („wegen Krankheit“ gegenüber „wegen der Erkrankung“). Bitte vereinheitlichen oder einen Eintrag auf den anderen verweisen lassen.
- akut › Akutsprechstunde: Text und Fakt „Zeiten“ verweisen auf die Sprechzeiten der Kontaktseite, enthalten aber keinen Link (reiner Text). Die Uhrzeit aus `praxis.ts` ist auf der Seite nicht zu sehen; nur die erste FAQ verlinkt auf `/kontakt/#termin`.
- Mehrere Texte nennen Ziele ohne Link, weil die Inhalte reiner Text sind: „Selbstzahler-Übersicht“ (Einleitung Eignung, mehrere Kostenhinweise), die Seite „Akutsprechstunde und Notfall“ (behandlung › Akute Erkrankungen), „Kontaktseite im Abschnitt Notfall“ (akut › Notfall). Ein optionales `link`-Feld an `Leistung` würde helfen.
- FAQ-Links zeigen auf Anker anderer Seiten, die ich nicht prüfen konnte: `/kontakt/#termin`, `/kontakt/#notfall`, `/service/#befunde`, `/service/#ueberweisung`, `/selbstzahler/`, `/faq/`. Bitte dort sicherstellen, dass diese ids existieren.
- diagnostik › Dermatoskopie und vorsorge › Hautkrebs-Screening: Laut Prüfhinweis ist das Hautkrebs-Screening nur für eine der beiden Ärztinnen genehmigt, die Texte sprechen durchgehend von „wir“. Das ist inhaltlich bereits als `pruefen` markiert, hier nur zur Erinnerung.

### Bekannte Schwächen
- Die Einleitung steht nicht im SeitenKopf, sondern als Vorspann direkt darunter in der Inhaltsspalte – eine bewusste Abweichung vom Wortlaut der Aufgabe (Begründung in der Zusammenfassung).
- Vollseiten-Screenshots der Detailseiten zeigen die klebende Sprungleiste nur am Seitenanfang, die rechte Spalte wirkt darunter leer. Im Browser begleitet die Leiste den Inhalt; siehe die Ausschnitte `-desktop-leistung`, `-desktop-fakten` und `-1024`.
- Im Entwurfsmodus stehen unter fast jeder Leistung lange Prüfhinweise in Ocker, teils über zehn Zeilen. Das macht die Seiten unruhiger und länger als im Livebetrieb; die mobile Vorsorge-Seite ist dadurch rund 17.000 px hoch.
- Die Detailseiten sind lang (Desktop je nach Bereich etwa 8.300–11.400 px). Zwischen den Leistungen gibt es keinen „Nach oben“-Link; mobil führt nur die Sprungliste am Seitenanfang durch die Seite.
- Die mobile Sprungliste bleibt nach dem Antippen eines Ziels offen (bewusst ohne JavaScript).
- Der lange Chip „Kasse oder Selbstzahler – je nach Anlass“ bricht bei 320 px in zwei Zeilen. Lesbar, aber die Pillenform wirkt dann gedrungen.
- Der Claim im Kopf und Dachzeile/Akkordeon-Fragen bei schmaler Breite sind über `:global`-Selektoren auf interne Klassen der Bausteine gestaltet. Ändern sich diese Klassennamen, muss die Seite nachgezogen werden.
- In „So bereiten Sie sich vor“ und „Häufige Fragen“ dient der Bereichstitel als Dachzeile, damit kein neuer Text entsteht. Bei „Eignungsuntersuchungen und Atteste“ läuft sie mobil zweizeilig.
- Hover-Zustände (Blockfläche in der Übersicht, Wechsel-Karten, Selbstzahler-Chip) sind nur im Code geprüft, nicht per Screenshot; Fokuszustände sind per Screenshot geprüft.
- Geprüft wurde nur in Chrome (Headless). `hyphenate-limit-chars` wird nicht von jedem Browser unterstützt; dort gibt es mobil etwas mehr Trennungen.
- Während der Arbeit zeigte der Dev-Server einmal kurz den Fehler „NoMatchingRenderer: Unable to render Fest“ auf `/leistungen/`. Er trat danach nicht mehr auf und stammt vermutlich aus einer parallel bearbeiteten gemeinsamen Datei, nicht aus meinen beiden Dateien.

## selbstzahler

Die Seite /selbstzahler/ ist gebaut und liefert 200; angelegt wurde nur `src/pages/selbstzahler.astro`. Geprüft in über zehn Screenshot-Runden bei 320, 390, 650, 768, 1024, 1200, 1280, 1440 und 1920 px: kein horizontaler Überlauf, Fokus sichtbar, genau eine h1. Alle 19 Kostenangaben stimmen im gerenderten Text zeichengenau mit dem Modul überein.

**Aufbau**
1. **SeitenKopf** mit Brotkrumen, Dachzeile, h1 und Text aus `selbstzahlerKopf`, dazu ein sekundärer Knopf „Zu den Orientierungswerten“ (springt zu `#kosten`).
2. **Einleitung** auf hellem Grund: die drei Blöcke aus `selbstzahlerEinleitung` als Spalten mit Haarlinie, Zeichen und h2. Ab 1280 px drei Spalten, von 720 bis 1279 px Titel links und Text rechts, darunter gestapelt. `pruefen` steht offen unter dem Block.
3. **Kostenteil** (`#kosten`) auf Sandgrund: links Dachzeile, h2 und ein Leitsatz, rechts die Sprungmarken „Auf dieser Seite“ zu den vier Gruppen.
4. **Je Preisgruppe** (id = slug) eine h3 mit Einleitung, darunter die `.preisliste` mit den Spalten Leistung, Hinweis und Abrechnung, Voraussichtliche Kosten. Unter jeder Tabelle steht „Zur Übersicht“.
5. **Hinweise zur Abrechnung** als Hinweis-Baustein mit allen neun Punkten, ab 1000 px zweispaltig.
6. **Verweis** auf /leistungen/eignung-atteste/ über die Leistungsliste (Bereich 05), danach das TerminBand.

**Abweichungen vom Auftrag und vom gemeinsamen Baustein**
- **Beträge ruhiger gesetzt:** Das Modul verlangt, Beträge nicht hervorzuheben. Die Kostenangabe steht deshalb in Figtree 18 px statt Serif 21 px, die Beträge halbfett wie der Leistungsname; Zusätze nach dem Komma stehen in einer zweiten Zeile.
- **Tabelle bricht anders um:** drei Spalten erst ab 1200 px, von 700 bis 1199 px zwei Spalten (Leistung mit Hinweis links, Kosten rechts), darunter gestapelt mit der Beschriftung „Voraussichtliche Kosten“ in jeder Zeile.
- **Überschriften ergänzt:** Das Modul liefert für den Kostenteil und die Hinweise keine Überschriften. Die h2 „Voraussichtliche Kosten nach GOÄ“ stammt im Wortlaut aus `selbstzahlerSeo.description`; die übrigen Beschriftungen stehen unter den inhaltlichen Auffälligkeiten.
- **Ein Hinweis doppelt:** Der Leitsatz über den Tabellen ist wörtlich der zweite Abrechnungshinweis („Alle genannten Beträge sind unverbindliche Orientierungswerte …“) und steht zusätzlich in der Liste unten.
- **Zusätzliche Rücksprunglinks:** „Zur Übersicht“ unter jeder Tabelle war nicht verlangt.
- **Weiche Trennstelle in h1 und h2:** „Selbstzahlerleistungen“ erhält bei der Ausgabe ein weiches Trennzeichen, damit das Wort nur an der Wortfuge trennt; das Modul bleibt unverändert.

**Entwurfsmodus**
Je Gruppe steht ein sichtbarer Hinweis „Entwurf“ unter der Einleitung, je Position die kleine Marke „offen“ unter dem Betrag. Der Prüftext klappt bei Hover, Fokus oder Antippen auf. Den Zustand ohne Entwurf habe ich nur simuliert, indem ich die Marken per JS entfernt habe (Screenshot `…-desktop-ohne-entwurf.png`); `ENTWURF` selbst habe ich nicht umgestellt.

Die Screenshots heißen wörtlich nach dem Muster `final-selbstzahler-selbstzahler-…`.

### Wünsche an gemeinsame Bausteine
- Kopfzeile: Zwischen etwa 600 und 700 px ragt der Menü-Knopf rechts aus dem Bild (bei 650 px ist „Menü“ abgeschnitten). Das betrifft auch die Startseite und liegt nicht an dieser Seite.
- .preisliste – Betrag: `.preisliste__preis` ist Serif 21 px mit `white-space: nowrap`. Das widerspricht der Vorgabe im Inhaltsmodul, Beträge nicht hervorzuheben, und sprengt die Spalte bei langen Angaben wie „ca. 18–40 €, umfangreiche Stellungnahmen nach Zeitaufwand“. Wunsch: ruhige Variante mit Umbruch und einem Element für den Zusatz. Auf dieser Seite lokal überschrieben.
- .preisliste – Umbruch: Das Stapeln erst unter 760 px ist für drei Spalten mit langen Hinweistexten zu spät; bei 768 bis 1100 px wird die Hinweisspalte sehr schmal. Wunsch: Zwischenstufe mit zwei Spalten und eine sichtbare Spaltenbeschriftung im gestapelten Zustand. Lokal gelöst mit Grid auf `tr` und ARIA-Rollen.
- Pruefen: Mit `rechts` öffnet der Aufklapptext nach links und ragt zwischen 600 und 760 px aus dem Bild, wenn die Marke am linken Rand steht. Sehr lange Prüftexte (über 1000 Zeichen) brauchen außerdem `max-height` mit Scrollen. Beides lokal ergänzt.
- .strich-liste: Der 1,5 px hohe Strich wirkt bei 17 px Schrift und Zeilenhöhe 1,5 (25,5 px) je Zeile unterschiedlich kräftig, auch auf der Startseite. Wunsch: Zeilenhöhe in ganzen Pixeln oder ein Strich, der am Pixelraster sitzt. Lokal mit `line-height: 1.625rem` behoben.
- Hinweis: Es fehlt eine Variante für große Boxen mit Liste (mehr Innenabstand, Titel in Serif, Zeichen mobil über dem Text). Lokal über `:global(.hinweis.abrechnung)` gelöst.
- Überschriften allgemein: `hyphens: auto` zusammen mit `text-wrap: balance` trennt unschön, z. B. „Selbstzah-lerleistungen“ in der h1 bei 390 px und „Eignungsuntersu-chungen“ in der Leistungsliste mobil. Wunsch: eine zentrale Trennhilfe in `lib/text.ts` oder `hyphens: manual` für Überschriften.
- AbschnittsKopf: Die Anordnung `geteilt` stellt den Text immer nach rechts. Eine Variante mit Titel und Vorspann links und freiem Slot rechts (z. B. für Sprungmarken) fehlt; der Kopf des Kostenteils ist deshalb eigenes Markup.

### Inhaltliche Auffälligkeiten
- Fehlende Überschriften im Modul: Für den Kostenteil und die Abrechnungshinweise liefert `selbstzahler.ts` keine Titel. Selbst gesetzt sind die Dachzeile „Orientierungswerte“, die h2 „Voraussichtliche Kosten nach GOÄ“ (Wortlaut aus `selbstzahlerSeo.description`), „Hinweise zur Abrechnung“, die Spaltenköpfe „Leistung / Hinweis und Abrechnung / Voraussichtliche Kosten“ (laut Empfehlung im Modul), „Auf dieser Seite“, „Mehr im Bereich Leistungen“, „Zur Übersicht“ und „Zu den Orientierungswerten“. Bitte bestätigen oder ins Modul übernehmen.
- Uneinheitliche Benennung der Seite: Die Startseite und der Verweis in der Leistungsliste sagen „Preisübersicht“, die Leistungsmodule „Selbstzahler-Übersicht“ und „Orientierungspreise“. `selbstzahler.ts` verlangt dagegen, die Seite nicht „Preisliste“ zu nennen und von Orientierungswerten zu sprechen. Auf dieser Seite kommt keines der Preis-Wörter vor; die Benennung sollte seitenübergreifend und rechtlich vereinheitlicht werden.
- Tauchtauglichkeit: Die Spanne „ca. 80–150 €“ erreicht ihre Obergrenze laut `pruefen` nur mit Lungenfunktion, die als Praxisleistung gestrichen und im Text nicht genannt ist. Das Modul empfiehlt in diesem Fall, die Obergrenze auf ca. 115 € zu senken. Der Widerspruch steht so im Modul und ist nicht geändert.
- Doppelter Abrechnungshinweis: Der Satz „Alle genannten Beträge sind unverbindliche Orientierungswerte …“ steht bewusst zweimal auf der Seite, als Leitsatz über den Tabellen und in der Hinweisliste. Falls unerwünscht, den Vorspann im Kostenkopf entfernen.
- Wiederholungen im Modul: Der Hinweis zu Beschwerden und Krankheitsverdacht als Kassenleistung steht in der Einleitung, in der Gruppe „Vorsorge auf Wunsch“ und in den Abrechnungshinweisen. Der Inhalt der Rechnung steht in der Einleitung und in den Hinweisen. Auf einer Seite liest sich das mehrfach.
- Prüftexte verweisen ins Leere: Viele `pruefen`-Texte enden mit „(siehe offene Punkte)“, z. B. zur Umsatzsteuer. Die `offen`-Liste wird nie ausgegeben, wer den Entwurf prüft, findet diese Punkte auf der Seite also nicht.
- Eigener Entwurfstext: Der Hinweis je Gruppe („Alle Positionen und Beträge dieser Gruppe sind Entwurfswerte …“) ist von mir formuliert und läuft über den Baustein Pruefen. Er ist nur im Entwurf sichtbar und stammt nicht aus dem Modul.
- Gruppe „Naturheilkundliche Leistungen“: Sie besteht aus einer einzigen Position „auf Anfrage“ und ist damit eine Tabelle mit einer Zeile. Sobald die Praxis Verfahren bestätigt, wird sie sinnvoller.

### Bekannte Schwächen
- Die Seite ist mobil sehr lang (etwa 16.800 px bei 390 px Breite). Die 19 Positionen stehen mit vollem Hinweistext untereinander und die Einleitung ist ungekürzt; eingeklappt ist bewusst nichts. Sprungmarken und „Zur Übersicht“ helfen bei der Orientierung.
- Die drei Einleitungsspalten sind ungleich lang. Ab 1280 px bleibt unter der ersten Spalte Weißraum, und die Prüftexte verlängern im Entwurf die Spalten zwei und drei.
- Im Entwurf stehen vier gleichlautende Gruppen-Hinweise und 19 Marken „offen“ auf der Seite. Der Zustand ohne Entwurf ist nur per Screenshot simuliert, nicht mit `ENTWURF = false` gebaut.
- Die Tabelle wird unter 1200 px per CSS-Grid umgebaut. Die Tabellensemantik ist über ausdrückliche ARIA-Rollen abgesichert, aber nicht mit einem Screenreader getestet.
- Im Zwei-Spalten-Zustand (700 bis 1199 px) ist der Spaltenkopf „Hinweis und Abrechnung“ nur für Screenreader vorhanden. Unter 700 px ersetzt die Beschriftung „Voraussichtliche Kosten“ in jeder Zeile den Tabellenkopf; sie ist `aria-hidden`.
- Beträge werden per Muster erkannt („ca.“, „ab“ oder „bis“, Zahl, €). Andere Schreibweisen bleiben im Wortlaut richtig, stehen aber im normalen Gewicht. Die zweite Zeile entsteht am ersten Komma mit Leerzeichen.
- Der Leitsatz wird über die Textstelle „unverbindliche Orientierungswerte“ in den Abrechnungshinweisen gefunden. Ändert sich der Satz im Modul, entfällt der Vorspann stillschweigend.
- Die weiche Trennstelle ist nur für das Wort „Selbstzahlerleistungen“ hinterlegt. Gruppentitel stehen auf `hyphens: manual`; ein neuer, sehr langer Titel ohne Trennstelle würde bei 320 px hart umbrechen.
- Verwiesen wird wie beauftragt nur auf /leistungen/eignung-atteste/. Die Gruppen „Reisemedizin und Impfungen“ und „Vorsorge auf Wunsch“ haben keinen Link zu ihrem Leistungsbereich.
- Der Fokustest mit `--tab=6` landet in der Kopfzeile. Die Fokuszustände der Seite selbst (Sprungmarken, Marke „offen“, „Zur Übersicht“, Verweis) sind per Skript-Fokus geprüft, nicht per echter Tab-Folge.

## faq

Die Seite /faq/ steht und liefert 200. Geprüft habe ich sie in mehr als zehn Runden mit shot.sh bei 1440, 1024, 768, 390, 360 und 320 px; es gibt nirgends horizontalen Überlauf. Die Browser-Pane habe ich auftragsgemäß nicht benutzt.

Drei Entscheidungen sollten Sie kennen, weil sie über reines Ausgeben der Inhalte hinausgehen:
- **Online-Terminbuchung:** Der Satz „Sobald unsere Online-Terminbuchung freigeschaltet ist …“ in der ersten Antwort wird ausgeblendet, solange `praxis.terminUrl` leer ist – auch im FAQPage-Schema. Der Filter arbeitet satzweise über das Muster „Online-Termin“.
- **Unsichtbares Zeichen in den Texten:** In der Anzeige steht nach dem Bindestrich in „E-Rezept“, „E-Mail“ und „U-Bahn“ ein WORD JOINER (U+2060). Ohne ihn brach die Frage bei 320–360 px als „E-/Rezept“ um. Der Wortlaut ist unverändert, Schema und Suche nutzen den Originaltext. Falls das gegen die Inhaltsregel verstößt: Es ist eine Zeile (`ohneTrennung`).
- **Kein TerminBand am Ende:** Der Abschluss „Ihre Frage war nicht dabei?“ übernimmt dessen Rolle; beides zusammen hätte den Anruf-Aufruf verdoppelt.

Aufbau der Seite:
1. **SeitenKopf** mit Brotkrumen und den Texten aus `startseite.faq` (H1 „Gut zu wissen“, „wissen“ kursiv).
2. **Themen und Fragen** auf hellem Grund (32 Fragen in 6 Gruppen):
   - Die Themenliste mit Fragenzahl und einem Sprunglink zum Abschluss steht ab 960 px als klebende Leiste links und markiert das Thema im Blick. Bei 600–959 px ist sie zweispaltig, darunter eine kompakte Liste mit 52 px hohen Zeilen.
   - Jede Gruppe hat `id = slug`, eine H2, die Anzahl in kursiver Serif (mobil als Unterzeile) und das Akkordeon. Alle Antworten sind anfangs geschlossen. Ich habe `gruppe` bewusst nicht gesetzt, damit die Suche mehrere Treffer öffnen kann.
3. **Suche „Fragen durchsuchen“**, nur mit JavaScript sichtbar:
   - Sie filtert Fragen und Antworten (alle Wörter müssen vorkommen, Umlaute werden normalisiert, Prüfhinweise bleiben außen vor), öffnet die Treffer und meldet „x Treffer“ bzw. „Keine Treffer“ über `role="status"`.
   - Die Themenliste bleibt dabei unverändert stehen, damit sich über dem Feld nichts verschiebt. Ein Klick auf ein Thema beendet die Suche und springt dorthin.
4. **Abschluss** als Türkis-Tafel: Satz zur telefonischen Erreichbarkeit aus `kontakt.ts`, Sprechzeiten kompakt mit Pruefen, Knopf „Anrufen: 040 50 47 50“, „Zum Formular“ (/service/#anfrage) und `notfall.hinweisOnline`. Darunter ist das Notfallband angedockt.

Strukturierte Daten sind FAQPage (32 Fragen) und BreadcrumbList. Es gibt genau eine H1; der Tastaturfokus ist an Themenlinks, Suchfeld und Akkordeon-Zeilen sichtbar.

### Wünsche an gemeinsame Bausteine
- Akkordeon: optionale id je Eintrag, damit einzelne Fragen verlinkbar sind. Die Antwort zu neuen Patientinnen und Patienten verweist im Text auf eine andere Frage, ein Link dorthin ist derzeit nicht möglich.
- Akkordeon: optional eine Überschriften-Ebene (z. B. h3) in der summary für die Gliederung, außerdem Druckstile, die alle Antworten geöffnet ausgeben.
- lib/text.ts: zentrale Hilfsfunktion gegen den Umbruch nach „E-“ in „E-Rezept“ und „E-Mail“. Mit text-wrap: balance bricht die Akkordeon-Frage bei 320–360 px sonst als „E-/Rezept“ um; auf der FAQ-Seite ist das lokal mit U+2060 gelöst, die Startseite zeigt dieselbe Frage ohne diese Korrektur.
- TerminBand: zweite Aktion konfigurierbar machen (href und Beschriftung, z. B. „Zum Formular“ → /service/#anfrage). Dann ließe sich der Abschluss „Ihre Frage war nicht dabei?“ mit dem gemeinsamen Baustein bauen.
- Sprechzeiten, Variante kompakt: Prüf-Markierung optional mit ausgeben wie bei der Tabelle. Auf der FAQ-Seite ist Pruefen von Hand daneben gesetzt.
- Knopf groß mit Icon und Telefonnummer bricht bei 320 px zweizeilig um; das betrifft vermutlich auch TerminBand. Auf der FAQ-Seite blende ich unter 22.5em das Icon aus und verkleinere den Innenabstand der Tafel.
- Notfallband unter 720 px: Zwischen „112“ und „Rettungsdienst“ steht durch die Mindestbreite der Nummer eine große Lücke (kosmetisch).
- Falls weitere Seiten eine Suche bekommen: gemeinsamer Stil „Suchfeld“ (.eingabe mit Lupe links, Pillenform). Derzeit seitenlokal.

### Inhaltliche Auffälligkeiten
- faq.ts hat kein seo-Objekt. Als Seitentitel steht „Häufige Fragen“, als Beschreibung startseite.faq.text (144 Zeichen). Bitte ein eigenes seo-Objekt ergänzen.
- Frage „Wie vereinbare ich einen Termin?“: Der zweite Absatz kündigt die Online-Terminbuchung an. Der Satz ist ausgeblendet, solange praxis.terminUrl leer ist. Sobald terminUrl gesetzt wird, erscheint er wieder und ist dann inhaltlich überholt; der pruefen-Hinweis („den letzten Satz anpassen“) bezieht sich im Entwurf auf einen derzeit unsichtbaren Satz.
- Widerspruch Krankschreibung: Die FAQ erwähnt die telefonische Krankschreibung bewusst nicht (laut pruefen, weil ihre Abschaffung geplant ist). service.krankschreibung.text[2] beschreibt sie dagegen ausdrücklich („nach einem Telefonat möglich – für bis zu fünf Kalendertage“). Bitte vereinheitlichen.
- Widerspruch Vertretung: Die FAQ „Wer vertritt die Praxis im Urlaub?“ nennt eine Vertretungspraxis nur „bei längerer Abwesenheit“. kontakt.erreichbarkeit.text[2] sagt ohne Einschränkung „… und nennen eine Vertretungspraxis“.
- Unterschiedliche Strenge bei Befunden per E-Mail: Die FAQ nennt E-Mails „nur eingeschränkt geeignet“, service.email.text[1] sagt „senden Sie uns bitte nicht per E-Mail, sondern über das Formular“.
- Die FAQ-Links setzen Anker auf anderen Seiten voraus: /kontakt/#termin, /kontakt/#notfall, /kontakt/#anfahrt, /service/#rezept, /service/#ueberweisung, /service/#befunde, /service/#anfrage. Mehrere Antworten verweisen außerdem darauf, dass Sprechzeiten, Zeiten der Akutsprechstunde und Parkhinweise „auf der Kontaktseite“ stehen. Bitte beim Bau von Kontakt und Service sicherstellen.
- Texte im Abschluss stammen aus anderen Inhaltsmodulen: kontakt.erreichbarkeit.text[0] („Telefonisch erreichen Sie uns während unserer Sprechzeiten.“) und notfall.hinweisOnline. Eigene Bedientexte sind nur: „Themen“, „Fragen durchsuchen“, Platzhalter „z. B. Rezept, Impfung“, „x Fragen“, „x Treffer“ / „Keine Treffer“, der Leerhinweis der Suche („Dazu haben wir keine passende Frage gefunden. Versuchen Sie es mit einem anderen Stichwort – oder rufen Sie uns an: …“), „Ihre Frage war nicht dabei?“, Dachzeile „Kontakt“, Etikett „Sprechzeiten“, „Anrufen: …“ und „Zum Formular“.

### Bekannte Schwächen
- Das Inline-Skript hat rund 48 Zeilen statt der angepeilten 40. Es enthält neben der Suche auch die Hervorhebung des Themas im Blick, das Beenden der Suche beim Klick auf ein Thema und das Schließen der Tastatur bei Enter.
- Die Suche ist ein einfacher Teilwort-Vergleich ab zwei Zeichen je Wort, ohne Hervorhebung der Fundstelle und ohne Synonyme. „ue“ statt „ü“ wird nicht gefunden. Bei sehr allgemeinen Begriffen klappen viele Antworten gleichzeitig auf.
- Während der Suche zeigt die Themenliste weiter alle Themen mit Gesamtzahl. Ein Klick auf ein Thema leert das Suchfeld; die Zahl an den Gruppenüberschriften wird währenddessen ausgeblendet.
- Die Themenleiste klebt erst ab 960 px Breite und 36rem Fensterhöhe. Die Hervorhebung braucht JavaScript; ganz oben auf der Seite ist noch kein Thema markiert.
- Der Online-Termin-Filter hängt am Muster „Online-Termin“ und an einer einfachen Satztrennung nach . ! ?. Neue Formulierungen in faq.ts, etwa „online buchen“, würden nicht erfasst.
- Der WORD JOINER steckt im ausgegebenen Text und wird beim Kopieren mitkopiert.
- Einzelne Fragen sind nicht direkt verlinkbar (keine id je details).
- Lange Komposita brechen auf sehr schmalen Bildschirmen weiterhin am Bindestrich um („Lkw-/Führerschein“). Die Gruppenüberschrift „Rezepte, Überweisungen und Befunde“ läuft bei 320 px über drei Zeilen.
- Den Zustand ohne JavaScript habe ich nur simuliert (Klasse js am html-Element entfernt), nicht mit abgeschaltetem JavaScript geprüft. Hover-Zustände sind nicht per Screenshot kontrolliert, nur per CSS.
- Kein astro check und kein Build gelaufen (auftragsgemäß). Die Seite rendert im Dev-Server ohne Fehler.

## kontakt

Die Seite /kontakt/ („Kontakt und Anfahrt“) ist gebaut und liefert HTTP 200. Geprüft bei 1440, 1280, 1100, 1024, 768, 600, 500–540, 390 und 320 px: kein horizontaler Überlauf im Seiteninhalt, alle Links im Inhalt mindestens 44 px hoch, Fokusring sichtbar. Nicht geprüft: Typprüfung (astro check) und der Zweig mit gesetzter praxis.terminUrl (Daten durfte ich nicht ändern).

Aufbau:
1. **SeitenKopf** mit Brotkrumen, Dachzeile, H1 („So *erreichen* Sie uns“), Einleitung und Sprungmarken (Termin · Erster Besuch · Anfahrt · Notfall; mobil als 2×2-Raster). Brotkrumen-Schema über brotkrumenSchema().
2. **Oberer Block** (Sand): links KontaktBlock mit großer Telefonnummer in Fraunces, Fax, beiden E-Mail-Adressen und einer Zusatzzeile „Formular“ zum Rezeptformular; darunter notfall.kurz mit Link zu #notfall. Rechts die dunkelblaue Sprechzeiten-Tafel (#sprechzeiten): „Heute, Montag …“ über die vorhandenen data-heute-Haken, Baustein Sprechzeiten mit Hinweisen und Akutsprechstunde, Liste „Geschlossen“ aus schliesszeiten (z. B. „24.–26. Dezember 2026“; Vergangenes wird beim Bauen und per kleinem Seitenskript ausgeblendet).
3. **#termin** (hell): Überschrift, Einleitung, Knopf „Anrufen: 040 50 47 50“ und kompakte Sprechzeiten links, Hinweise als Haarlinien-Liste rechts. Der Absatz zur Online-Buchung und der Termin-Knopf aus `termin` erscheinen nur bei gesetzter terminUrl.
4. **#erreichbarkeit und #neupatienten** (Sand): nebeneinander, links Text mit Strichliste und Links, rechts „Zum ersten Mal bei uns“ als Karte mit Hakenliste.
5. **#anfahrt** (hell): links Überschrift, Einleitung und die Dreierliste Bus und Bahn / Parken / Barrierefreiheit mit Prüf-Markern, rechts der Lageplan-Baustein (Adresse, „Route planen“ mit sichtbarem Extern-Zeichen, OpenStreetMap).
6. **#notfall** (Sandtief, kein Rot): zwei Karten mit großen dunkelblauen Nummernflächen 112 und 116 117 als tel:-Links (80 px hoch), Beispiele als Liste; drei Notfallpraxen als Karten mit Adresse und Zeittabelle; fünf weitere Anlaufstellen als Haarlinien-Liste mit tel:-Knöpfen; am Ende hinweisOnline. `quelle` und `offen` werden nicht ausgegeben.

Bewusst weggelassen: das TerminBand am Seitenende, weil dessen zweiter Knopf auf genau diese Seite (#termin) zeigt.

### Wünsche an gemeinsame Bausteine
- Kopfzeile (betrifft alle Seiten): Zwischen 600 und etwa 700 px Fensterbreite wird der Menü-Knopf rechts aus dem Bild geschoben (bei 600 px liegt er bei x = 573–672). Telefon und Termin-Knopf sollten erst ab ca. 700 px erscheinen.
- Sprechzeiten: Die Tabelle braucht 452 px, der Baustein wechselt aber erst unter 25.9rem (414 px) in die Zeilenform – dazwischen ragt die Nachmittagsspalte über den Rand. Schwelle auf ca. 28.5rem anheben. Auf der Kontaktseite seitenlokal abgefangen.
- Sprechzeiten / seite.ts: Die Markierung des heutigen Tages funktioniert nur, wenn ein [data-heute]-Brett auf der Seite steht. Ich habe dafür eine seitenlokale Heute-Zeile gebaut und in heuteDaten() den Zusatz per JSON überschrieben. Sauberer wäre ein eigener kleiner Baustein oder eine Option in heuteDaten().
- Schließzeiten: Es gibt keinen gemeinsamen Formatierer und keine gemeinsame Ausgabe. Datumsspanne (zeitraum()) und das Ausblenden abgelaufener Einträge liegen jetzt seitenlokal in kontakt.astro – Kandidat für lib/zeiten.ts bzw. eine Prop am Baustein Sprechzeiten.
- Lageplan: „Route planen“ ist nur für Screenreader als extern gekennzeichnet (seitenlokal per ::after ergänzt). Auf hellem Grund fehlt der Karte eine Kontur (seitenlokal per outline ergänzt). Mobil (1:1-Ausschnitt) wird die Beschriftung „Heschredder“ links angeschnitten.
- KontaktBlock: Option für die große Telefonnummer (derzeit seitenlokal über :global(.kontaktblock__gross)). In schmalen Spalten unter ca. 33rem sollten Bezeichnung und Wert von selbst untereinander stehen (seitenlokal per Container-Abfrage gelöst). Bricht eine E-Mail-Adresse um, richtet sich die Bezeichnung an der letzten Zeile aus, und der Umbruch erfolgt am Bindestrich statt nach dem @.
- SeitenKopf: Die Ginkgo-Zeichnung liegt bis etwa 900 px hinter Dachzeile und Vorspann (mobil kreuzt der Stiel „ANFAHRT“ und die Einleitung).
- TerminBand: Prop, um die zweite Aktion auszublenden oder zu ersetzen – auf der Kontaktseite zeigt „So erreichen Sie uns“ auf die Seite selbst.
- AbschnittsKopf „geteilt“: Bei einem Ein-Wort-Titel ohne Dachzeile (z. B. „Anfahrt“) steht der Titel tief unten mit großer Lücke darüber; eine Ausrichtung oben wäre hilfreich.
- Basis: Der Titel-Zusatz wird auch angehängt, wenn der seo.title schon „Hausarztpraxis Fuhlsbüttel“ enthält (siehe inhaltliche Auffälligkeiten).
- Mögliche gemeinsame Bausteine aus dieser Seite: die große Notfallnummern-Fläche (.ruf__nummer), die Haarlinien-Liste mit Haken (.regelliste) und der Helfer ohneTrennung() gegen Umbrüche in „U-Bahn“, „S-Bahn“, „E-Mail“.

### Inhaltliche Auffälligkeiten
- Seitentitel doppelt: kontakt.seo.title lautet „Kontakt und Anfahrt – Hausarztpraxis Fuhlsbüttel“, das Layout hängt „| Internistische Hausarztpraxis Fuhlsbüttel“ an. Ergebnis: 92 Zeichen mit doppeltem Praxisnamen.
- Barrierefreiheit: anfahrt.zugang ist leer. Unter „Barrierefreiheit“ steht deshalb nur der zweite Absatz aus kontakt.anfahrt.text (Angebot zur Unterstützung). Nach dem Livegang ohne Prüf-Marker enthält der Punkt keine Fakten zu Stufen, Aufzug oder WC.
- kontakt.erreichbarkeit.text nennt als Wege außerhalb der Sprechzeiten Formular, Fax, Brief und Briefkasten, aber keine E-Mail – der KontaktBlock direkt darüber zeigt zwei E-Mail-Adressen. Bitte angleichen.
- Die Notfalltexte nennen 116117.de, arztruf-hamburg.de, aponet.de und telefonseelsorge.de nur als Text. Verlinken konnte ich sie nicht, weil `quelle` nicht ausgegeben werden darf. Wunsch: eigenes Feld `link` an den Einträgen.
- Der Hinweis auf 112 und 116 117 steht dreimal auf der Seite: in notfall.kurz im oberen Block, in den Hinweisen zu „Erreichbarkeit“ und im Notfall-Abschnitt. Sachlich stimmig, aber redundant.
- Zuordnung von Absätzen nach Inhalt statt nach eigenem Feld: Der Absatz mit „Online-Termin“ in kontakt.termin.text gilt als Online-Buchungstext (nur bei terminUrl); der Absatz mit „Notfallpraxen“ in notfall.bereitschaft.text steht bei den Notfallpraxen; kontakt.anfahrt.text[1] steht bei „Barrierefreiheit“. Eigene Felder wären robuster.
- Die Zeiten der Notfallpraxen werden für die Darstellung an „; “ und am Muster „19–22 Uhr“ in Zeilen geteilt, die Adressen an „, “ in zwei Zeilen. Der Wortlaut bleibt gleich; ändert sich das Format, greift die ungeteilte Ausgabe.

### Bekannte Schwächen
- Nicht geprüft: Typprüfung (astro check) und die Darstellung mit gesetzter praxis.terminUrl (Online-Knopf, Anruf-Link, Online-Absatz) – der Code folgt dem Muster des TerminBands.
- Die Seite ist mobil lang (ca. 14.500 px bei 390 px Breite); der Notfall-Abschnitt allein rund 5.000 px. Alles bleibt bewusst sichtbar, nichts ist eingeklappt.
- Die Seite endet mit dem Notfall-Abschnitt direkt vor der Fußzeile, ohne TerminBand.
- Schließzeiten: Ohne JavaScript bleiben abgelaufene Einträge bis zum nächsten Build stehen.
- Die Heute-Zeile zeigt ohne JavaScript die Wochensätze („Montag bis Freitag 9:00–11:30 Uhr …“) statt des heutigen Tages.
- Zwischen etwa 960 und 1100 px sowie unter 540 px erscheinen die Sprechzeiten in der Tafel in Zeilenform statt als Tabelle, weil die Tabelle 452 px braucht.
- In den beiden Notfallkarten steht die Nummernfläche optisch vor der Überschrift (CSS order), im Quelltext danach.
- Im Entwurfsmodus machen die ausgeschriebenen Prüftexte Spalten ungleich hoch (z. B. Anfahrt: linke Spalte länger als die Lagekarte).
- Bei 320 px brechen die E-Mail-Adressen im KontaktBlock um (Verhalten des Bausteins).
- Mehrere Eingriffe in gemeinsame Bausteine laufen über :global-Regeln im Seitenstil (Telefongröße, gestapelte Faktenliste, Kontur und Extern-Zeichen am Lageplan, Breitenbegrenzung der Sprechzeiten). Ändern sich dort Klassennamen, greifen sie nicht mehr.
- Die Sprungmarken enthalten keinen Eintrag für „Erreichbarkeit“ und „Sprechzeiten“ (bewusst knapp gehalten).

## karriere-recht

Alle vier Seiten stehen. `/karriere/`, `/impressum/` und `/datenschutz/` liefern 200; `/404.html` und unbekannte Adressen liefern die neue Fehlerseite mit Status 404. Geprüft bei 1440, 1024, 768, 390, 360 und 320 px: kein horizontaler Überlauf, je genau eine h1, alle Sprungmarken haben ein Ziel, Fokus ist sichtbar. Ein `astro build` lief auftragsgemäß nicht.

**Karriere**
- **Kopf:** SeitenKopf mit zwei Sprungknöpfen („Stellen ansehen“, „So bewerben Sie sich“).
- **Einleitung:** Text links, FotoPlatzhalter „Teamfoto folgt“ (quer) rechts.
- **Stellen:** zwei breite Karten. Der Titel steht als h2 im exakten Wortlaut, „(m/w/d)“ bricht nie um; `umfang` als Chip. Links der Text, rechts hinter einer Haarlinie „Ihre Aufgaben“ (Strichliste) und „Ihr Profil“ (Hakenliste). Unten ein Sprunglink zur Bewerbung und der Prüfhinweis.
- **Vorteile:** 2×2-Raster mit Haarlinien auf Sandtief.
- **Bewerbung:** Türkis-Band als Seitenabschluss. Die ersten zwei Absätze stehen links; rechts eine Karte mit der allgemeinen E-Mail-Adresse (mailto mit Betreff „Bewerbung“, „Adresse kopieren“) und der Postadresse aus `praxis.ts`. Die übrigen Absätze folgen darunter als ruhige Hinweise mit Link zu `/datenschutz/#bewerbungen`. Kein Link zum Patientenformular.
- **Abschluss:** kein TerminBand, weil es sich an Patientinnen und Patienten richtet.

**Impressum und Datenschutz**
- Aufbau nach Rezept 3, beide Seiten identisch: schlichter SeitenKopf, links „Auf dieser Seite“ aus den h2 (ab 960 px klebend, darunter als aufklappbares `<details>`), rechts die Lesespalte. Das Inhaltsverzeichnis steht damit auch im Impressum, nicht nur wie verlangt im Datenschutz.
- Die Lesespalte ist 36rem breit: gemessen im Mittel 62 Zeichen je Zeile, 90 % der Zeilen bis 70.
- Im Entwurf steht oben der verlangte Hinweis-Baustein.
- Keine rohen „==“ mehr (7 Markierungen im Impressum, 13 im Datenschutz). Der HTML-Kommentar am Anfang von `datenschutz.md` wird ganz aus dem Quelltext entfernt.
- Solange `praxis.terminUrl` leer ist, blendet die Datenschutzseite den Abschnitt „Online-Terminbuchung (externer Dienst)“ und den zugehörigen Punkt im Überblick aus, auch im Inhaltsverzeichnis. Ein zweiter Satz im Entwurfshinweis sagt das; er nennt den Abschnittstitel und ist damit die einzige Erwähnung der Online-Terminbuchung auf der Seite.

**404**
- SeitenKopf mit „Fehler 404“, „Diese Seite gibt es nicht (mehr)“, kurzer Erklärung, Knopf „Zur Startseite“ und Anruf-Link. Daneben ein kleines Ginkgo-Motiv: ein Blatt mit gepunkteter Flugbahn.
- Darunter eine Liste mit Startseite, Leistungen, Service und Kontakt; die ganze Zeile ist Linkfläche. `noindex` ist gesetzt.

Alle Texte kommen aus den Inhaltsmodulen; `pruefen` läuft nur über den Baustein Pruefen, `offen` und `quelle` erscheinen nirgends.

### Wünsche an gemeinsame Bausteine
- Basis.astro: Der Praxisname wird nur dann nicht angehängt, wenn der volle Name im Titel steht. Mit `karriere.seo.title` entsteht „Karriere – Hausarztpraxis Fuhlsbüttel | Internistische Hausarztpraxis Fuhlsbüttel“ (82 Zeichen). Wunsch: auch `praxis.kurzname` erkennen oder die seo-Titel ohne Praxisnamen pflegen.
- Gemeinsamer Baustein für Rechtstexte (z. B. `Rechtstext.astro`): Impressum und Datenschutz enthalten jetzt identisches Markup und CSS für Layout, Inhaltsverzeichnis und Nachbearbeitung des Markdown-HTML, weil ich keine gemeinsamen Dateien anlegen durfte.
- `.prosa` in basis.css: 44rem ergeben mit Figtree 18 px rund 85–90 Zeichen je Zeile. Wunsch: Standard auf 36–38rem senken. Außerdem `hyphens: manual` für Links, damit E-Mail-Adressen und Domains keinen Trennstrich bekommen, und ab Tablet-Breite keine automatische Silbentrennung (sonst „Otto-Ostrow-ski-Straße“).
- src/lib/recht.ts: `zaehleOffen()` liefert auf kompiliertem HTML immer 0, weil die Markierungen dort schon umgewandelt sind. Wunsch: `<mark` zählen. Außerdem Helfer für „HTML-Kommentare entfernen“ und „Abschnitt nach h2-Titel ausblenden“.
- astro.config.mjs: Das Remark-Plugin `remarkOffen` soll `<mark class="offen">` erzeugen, im Ergebnis steht aber `<mark>` ohne Klasse. Die Umwandlung leistet offenbar allein `markiereOffen()`. Optisch kein Unterschied, bitte trotzdem prüfen.
- Text-Helfer für Umbruchschutz in src/lib/text.ts: „(m/w/d)“, „U-Bahn“, „E-Mail“ sollen nicht am Bindestrich oder Schrägstrich umbrechen. Auf der Karriere-Seite seitenlokal gelöst (`fest()`), andere Seiten brauchen das auch.
- Chip: Bei zweizeiligem Text wirkt die Pillenform kapselartig. Auf der Karriere-Seite lokal auf `--r-m` gesetzt; Wunsch: generell so lösen.
- Knopf mit `data-kopieren`: ohne JavaScript ohne Funktion. Auf der Karriere-Seite lokal per `html:not(.js)` ausgeblendet; Wunsch: global in bausteine.css.
- SeitenKopf: optionaler Slot für ein eigenes Motiv anstelle der Standard-Deko. Auf der 404-Seite habe ich das Motiv über einen umschließenden Container positioniert.
- Icons: Es fehlt ein Zeichen für „Startseite/Haus“.

### Inhaltliche Auffälligkeiten
- datenschutz.md, Überblick: Der Punkt „Die Links zur Online-Terminbuchung und zum Kartendienst führen zu anderen Anbietern …“ mischt beide Themen. Ohne `terminUrl` fällt er ganz weg, damit fehlt im Überblick auch der Hinweis auf den Kartendienst (der eigene Abschnitt dazu bleibt). Bitte in zwei Punkte teilen oder eine Fassung ohne Terminbuchung liefern; die Datei verlangt das in ihrer OFFEN-Notiz selbst.
- karriere.ts hat keine Überschriften für die Abschnitte. Von mir gesetzt, bitte freigeben oder ersetzen: Dachzeilen „Stellen“, „Vorteile“, „Bewerbung“; h2 „Was Sie bei uns erwartet“; Listentitel „Ihre Aufgaben“, „Ihr Profil“; Kartentitel „Per E-Mail“, „Per Post“; Knöpfe „Stellen ansehen“, „E-Mail schreiben“, „Adresse kopieren“; Link „Zur Datenschutzerklärung“.
- karriere.bewerbung.text[0] sagt „Beide finden Sie auf der Seite „Kontakt““. Die Karriere-Seite zeigt Adresse und E-Mail jetzt direkt daneben; der Satz ist nicht falsch, aber überholt.
- Für Impressum und Datenschutz gibt es kein seo-Objekt. Die Meta-Beschreibungen habe ich selbst formuliert (je unter 155 Zeichen), bitte prüfen.
- 404-Seite: Dachzeile „Fehler 404“, Erklärungssatz und „Hier geht es weiter“ stammen von mir. Die Unterzeilen der vier Ziele kommen aus den Modulen (`startseite.hero.titel`, `startseite.leistungen.text`, `service.kopf.titel`, `kontakt.kopf.titel`). Die Unterzeile bei „Leistungen“ ist ein ganzer Satz und deutlich länger als die anderen.
- Datenschutz: Die Brotkrume heißt „Datenschutz“ (wie in der Fußzeile), die h1 „Datenschutzerklärung“.
- impressum.md: Die Angaben zu Dr. med. Annett Knöppel-Frenz, Telefon, Fax und E-Mail sind ausgeschrieben und müssen von Hand mit `praxis.ts` übereinstimmen (derzeit stimmen sie).
- Unaufgelöste `==OFFEN==`-Stellen würden auch bei `ENTWURF = false` als Markierung erscheinen. Vor dem Livegang müssen sie aus den Markdown-Dateien verschwinden.
- karriere.vorteile „Gut erreichbar“ nennt U-Bahn und Bus; laut `offen`-Liste stammen die Angaben aus Kartendaten und sind noch mit der Kontaktseite abzugleichen. Das Feld hat kein `pruefen`, im Entwurf erscheint dort also keine Markierung.

### Bekannte Schwächen
- Der Abschnitt „Stellen“ hat keine eigene große Überschrift, nur die Dachzeile; die Kartentitel sind die h2. Das vermeidet erfundene Texte und die Dopplung „Medizinische Fachangestellte“, im Seitenrhythmus fehlt aber eine h2-Zeile gegenüber „Vorteile“ und „Bewerbung“.
- Stellen-Karten ab 1040 px: Die linke Spalte ist kürzer als die Listen rechts. Der Link „So bewerben Sie sich“ sitzt am Kartenfuß, darüber bleibt in Karte 1 Luft; in Karte 2 bleibt rechts unter den kürzeren Listen Luft.
- Impressum und Datenschutz: Das Inhaltsverzeichnis steht zweimal im DOM (Seitenleiste ab 960 px, `<details>` darunter), je eines per `display: none` verborgen. Der aktive Abschnitt wird nicht hervorgehoben, weil das JavaScript bräuchte.
- Impressum: Bei 36rem Spaltenbreite brechen zwei Anschriftenzeilen um („Kassenärztliche Vereinigung Hamburg, Körperschaft des / öffentlichen Rechts“, „Staat, der die Berufsbezeichnung verliehen hat: / Bundesrepublik Deutschland“). Da die Zeilen per `<br>` getrennt sind, sieht die Fortsetzung wie eine neue Zeile aus.
- Rechtstexte: Mehrzeilige OFFEN-Markierungen haben unruhige rechte Kanten (globaler `mark`-Stil), betrifft nur den Entwurf.
- Rechtstexte bei 320 px: Lange E-Mail-Adressen brechen am Bindestrich der Domain statt nach dem @, wenn der Zeilenanfang noch Platz lässt. Lesbar, aber nicht ideal.
- Die Nachbearbeitung des Markdown-HTML (Abschnitt ausblenden, Tabellen einrahmen, `scope`, `<wbr>`) arbeitet mit regulären Ausdrücken auf dem kompilierten HTML. Der Tabellen-Zweig ist ungetestet, weil die Texte derzeit keine Tabellen enthalten.
- Der Umbruchschutz auf der Karriere-Seite gibt Text per `set:html` aus (maskiert). Er greift nur bei „(m/w/d)“ und Kopplungen aus einem Großbuchstaben plus Wort.
- 404-Motiv: Unter 900 px steht es klein über der Dachzeile, erst darüber rechts neben dem Text.
- Die mobile Aktionsleiste (Anrufen · Termin · Rezept) bleibt auf der Karriere-Seite sichtbar, obwohl „Rezept“ dort nicht passt. Ich habe sie der Einheitlichkeit wegen gelassen.
- Kein Build und kein `astro check` gelaufen; geprüft ist nur der Dev-Server.
