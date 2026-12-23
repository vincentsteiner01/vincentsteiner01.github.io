# Website Internistische Hausarztpraxis Fuhlsbüttel

Statische Website (Astro 7) für die Praxis in Heschredder 71, 22335 Hamburg. Das Ergebnis ist ein Ordner mit fertigen Dateien, der 1:1 auf den Strato-Webspace kopiert wird. Einziger Server-Teil ist ein kleines PHP-Skript für das Anfrage-Formular.

## Entwickeln

Voraussetzung: Node 24 (liegt per nvm vor, `.nvmrc` ist hinterlegt).

```bash
nvm use
npm install
npm run dev      # Vorschau unter http://localhost:4321 (oder dem nächsten freien Port)
npm run build    # fertige Website nach dist/ (leert dist/ vorher)
npm run preview  # dist/ lokal ansehen
npm run check    # Typprüfung (astro check)
node design/pruefe-build.mjs dist   # Titel, Beschreibungen, Überschriften, Links, Anker, Platzhalter, externe Requests, .DS_Store und Konfliktkopien
```

Das Projekt liegt seit dem 18.11.2026 unter `~/Projects/Hausarzt Fuhlsbüttel`, außerhalb von iCloud. In „Dokumente“ hatte iCloud Dateien ausgelagert (der Entwicklungsserver hing) und Konfliktkopien wie `index 2.html` erzeugt – das Projekt deshalb nicht zurück in einen iCloud-Ordner legen. `npm run build` leert `dist/` vorher; die Build-Prüfung meldet `.DS_Store`-Dateien und Konfliktkopien als „fremddatei“.

Screenshots für die Sichtprüfung (Headless-Chrome): `design/shot.sh <url> <bild.png> [breite] [höhe] [--full] [--mobile] [--scroll=#id]`.

## Wo steht was?

| Was | Wo |
|---|---|
| Name, Adresse, Telefon, Sprechzeiten, Schließzeiten, Ärztinnen, Team, Termin-Link | `src/data/praxis.ts` |
| Texte der Seiten (Leistungen, FAQ, Preisübersicht, Service, Kontakt, Notfall, Karriere) | `src/inhalte/*.ts` und `src/inhalte/leistungen/*.ts`, Typen in `src/inhalte/typen.ts`; einzelne Abschnittstitel und Bedienungstexte stehen direkt in `src/pages/` |
| Impressum und Datenschutzerklärung | `src/inhalte/recht/*.md` |
| Fotos (Dateien, Alternativtexte, Ausschnitt, Bildnachweis) | `src/assets/fotos/`, `src/data/fotos.ts` – bis zum Shooting Symbolbilder von Unsplash |
| Seiten | `src/pages/` |
| Seitentitel und Meta-Beschreibungen | im Feld `seo` des jeweiligen Inhaltsmoduls (`src/inhalte/…`) |
| Strukturierte Daten (JSON-LD), Kurzfassung für KI-Dienste | `src/lib/schema.ts`, `src/pages/llms.txt.ts` (beide aus `praxis.ts`) |
| Vorschaubild für geteilte Links | `public/og/praxis.png`, Vorlage `src/pages/entwurf/vorschaubild.astro` |
| Bausteine (Kopfzeile, Praxis-Tafel, Akkordeon …) mit Referenz | `src/components/`, `src/components/LIESMICH.md` |
| Farben, Schriftgrößen, Abstände | `src/styles/tokens.css` |
| Formular-Endpunkt und Server-Einstellungen | `public/api/anfrage.php`, `public/.htaccess` |
| Vorschau auf GitHub Pages | `.github/workflows/vorschau.yml` |
| Recherche mit Quellen (Praxisfakten, T2Med, Recht, Preise, Medizin, FAQ, Design) | `recherche/` (nur lokal, nicht im Repository) |
| Offene Fragen an die Praxis und Aufgaben bis zum Livegang | `OFFENE-PUNKTE.md` (nur lokal, nicht im Repository) |
| Logo-Entwürfe, Prüf- und Screenshot-Skripte, Screenshots | `design/` (Startseiten-Entwürfe der Design-Phase: `src/pages/proto/`) |

## Entwurfsmodus

`ENTWURF` in `src/data/praxis.ts` steht auf `true`. Dann gilt:

- Alle Seiten sind für Suchmaschinen gesperrt (`noindex`). Ein sichtbares Entwurfs-Banner gibt es seit dem 18.11.2026 nicht mehr.
- Alles, was die Praxis noch bestätigen muss, steht als `pruefen…`-Feld in `praxis.ts` und den Inhaltsdateien bzw. als `==OFFEN: …==` in den Rechtstexten – und gesammelt in `OFFENE-PUNKTE.md`. **Sichtbar sind diese Markierungen seit dem 25.11.2026 nicht mehr** (Schalter `PRUEFHINWEISE = false`, Kundenwunsch: die Seite soll wie fertig wirken). Für eine Abstimmungsrunde mit der Praxis `PRUEFHINWEISE = true` setzen.
- Unter `/entwurf/logos/` liegen die vier Logo-Konzepte für die Kundenpräsentation, unter `/entwurf/bausteine/` alle Bausteine, unter `/proto/` die Entwürfe der Design-Phase.

Darstellungsschalter in `praxis.ts` (alle `false`): `PRUEFHINWEISE` (Marken „noch zu bestätigen“, Entwurfshinweise), `BILDMARKEN` (Marke „Symbolbild“), `BROTKRUMEN` (Brotkrumen im Seitenkopf), `DACHZEILEN` (kleine Versalzeilen über Überschriften). Weitere Schalter: `terminUrl` und `patmedAktiv` (siehe unten). Die Fotos (bis zum Shooting Symbolbilder von Unsplash) stehen in `src/data/fotos.ts`.

Vor dem Livegang: Angaben bestätigen lassen, die `pruefen`-Felder und `==OFFEN==`-Stellen auflösen und `ENTWURF = false` setzen. Dann gilt beim Build:

- Stehen in Impressum oder Datenschutzerklärung noch `==OFFEN==`-Stellen, bricht der Build mit einer Meldung ab. Nur für einen Probe-Build des Live-Zustands: `OFFEN_ERLAUBT=1 npm run build` (dann nur Warnung – so nicht hochladen).
- `/entwurf/` und `/proto/` werden nach dem Build automatisch aus `dist/` gelöscht. Aufräumen sollte man die Quellordner `src/pages/entwurf/` und `src/pages/proto/` und die dann ungenutzten Schrift-Pakete (alle `@fontsource…` außer Figtree und Manrope; Fraunces nur behalten, wenn „Fraunces Weich“ oder die Wortmarken-Datei neu erzeugt werden soll, siehe `src/components/LIESMICH.md`) trotzdem, sonst liegen deren Stile und Schriften unverlinkt in `dist/_astro/`.

## Suche und KI-Antworten (SEO/GEO)

Stand 25.11.2026. Jede Inhaltsseite nennt früh Praxisart und Ort („Hausarztpraxis in Hamburg-Fuhlsbüttel“) – einmal je Textblock, ohne Stadtteil-Listen. Titel höchstens 60 Zeichen, Beschreibungen 120–155 Zeichen. Fakten (Namen, Adresse, Zeiten, Linien) stehen nie abgetippt im Text, sondern kommen aus `praxis.ts` und `zeiten.ts` – eine Änderung dort wirkt auch auf Beschreibungen, FAQ-Antworten, JSON-LD und `/llms.txt`.

- **JSON-LD:** Startseite = WebSite + Praxis + Ärztinnen; /praxis/ = Praxis + Ärztinnen; /kontakt/ und /faq/ = Praxis; Leistungsseiten = MedicalWebPage + FAQPage (ohne die Fragen, die auch auf /faq/ stehen); /faq/ = FAQPage; übrige Inhaltsseiten = WebPage. Nur, was sichtbar auf der Seite steht. Bewertungen, Preise, Stellenanzeigen, „nimmt neue Patienten auf“ und Profil-Links erst nach Bestätigung durch die Praxis (`OFFENE-PUNKTE.md`).
- **`/llms.txt`:** Kurzfassung der Praxis für KI-Suchdienste, nicht verlinkt.
- **Werberecht:** keine Superlative, Vergleiche oder Heilversprechen; Naturheilverfahren nur „ergänzend“; Zusatzbezeichnungen bei der Ärztin, die sie führt; „Krebs“ nicht im Seitentitel.
- **Nach dem Livegang** einmal den Rich-Results-Test von Google (search.google.com/test/rich-results) für die Startseite und eine Leistungsseite laufen lassen und das Google-Unternehmensprofil auf Name, Adresse und Sprechzeiten der Website angleichen.

## Anbindung an T2Med

- **Online-Termine:** T2Med stellt eine eigene Buchungsseite bereit (`https://www.termin-patmed.de/p/<profilpfad>`). Sie lässt sich nur verlinken, nicht einbetten. Die Praxis kopiert die Adresse in T2Med (Terminkalender › Einstellungen › Online-Terminbuchung); eingetragen wird sie in `terminUrl` in `src/data/praxis.ts`. Solange das Feld leer ist, führen alle Termin-Knöpfe („Termin vereinbaren“, auf schmalen Bildschirmen kurz „Termin“) zur telefonischen Terminvergabe.
- **Rezepte, Überweisungen, Befunde:** Das Formular unter `/service/` schickt die Angaben samt Anhängen (PDF, JPG, PNG) als E-Mail an `rezepte@hausarztpraxis-fuhlsbuettel.de`. Anhänge heißen `Nachname_Vorname_Geburtsdatum_Nr.pdf`, damit sie in der T2Med-Dateieingangsverwaltung schnell zugeordnet sind. Einen Web-Upload direkt in die T2Med-Akte gibt es nicht; das geht nur über die PatMed-App (Schalter `patmedAktiv` in `praxis.ts`, sobald die Praxis sie nutzt).

## Vorschau auf GitHub Pages

Zur Abstimmung mit der Praxis liegt der Entwurf unter https://vincentsteiner01.github.io/ (Repository `vincentsteiner01/vincentsteiner01.github.io`, öffentlich). Jeder Push auf `main` baut und veröffentlicht neu (`.github/workflows/vorschau.yml`, Fortschritt unter „Actions“, nach etwa zwei Minuten online).

- Die Seite ist ohne Passwort erreichbar; alle Seiten tragen `noindex, nofollow`, die `robots.txt` der Vorschau sperrt alles. Der Workflow bricht ab, wenn `ENTWURF` aus ist.
- Das Formular sendet dort nie: Nach der Prüfung erscheint die Erfolgsmeldung mit „Vorschau: Die Anfrage wurde nicht versendet.“ (Build mit `PUBLIC_OHNE_SERVER=true`). PHP und `.htaccess` fehlen in der Vorschau, also auch Weiterleitungen und Sicherheits-Header – die prüft erst der Livegang (Schritt 6).
- Canonical und Vorschaubild zeigen auf die Vorschau-Adresse (`SITE_URL`); strukturierte Daten und `/llms.txt` nennen die echte Domain.
- Die Google-Karte und das Einwilligungsbanner verhalten sich wie später live.

## Livegang auf Strato

1. `npm run build` ausführen (leert `dist/` vorher), `node design/pruefe-build.mjs dist` muss ohne „fremddatei“ durchlaufen, dann den Inhalt von `dist/` per SFTP in das Webverzeichnis der Domain laden (auch die versteckte Datei `.htaccess`).
2. Im Strato-Kundenbereich PHP 8.3 oder neuer einstellen (8.2 bietet Strato nicht mehr an).
3. Postfächer anlegen bzw. prüfen: `rezepte@…` (Empfang) und `website@…` (Absender des Formulars).
4. Auf dem Server `api/konfiguration.beispiel.php` als `api/konfiguration.php` kopieren und das Passwort des Absender-Postfachs eintragen. Die Datei gehört nicht ins Repository.
5. Im Strato-DNS den SPF-Eintrag „Standard STRATO Mailserver“ setzen. Die Domain hat eine strenge DMARC-Regel (`p=reject`); ohne angemeldeten Versand über den Strato-Mailserver können Formular-Mails abgewiesen werden.
6. Testen: Formular mit Anhang absenden und Eingang im Postfach prüfen; `http://` und die Adresse ohne `www` müssen auf `https://www.…` weiterleiten; die alten Adressen (`/sprechzeiten.html`, `/kontakt.html`, `/impressum.html`, `/datenschutzerklaerung.html`, `/index.html`) müssen auf die neuen Seiten führen; eine alte `sitemap.xml` auf dem Server löschen. Mit `curl -sI https://www.hausarztpraxis-fuhlsbuettel.de/` prüfen, dass die Sicherheits-Header (u. a. `Content-Security-Policy`, `Strict-Transport-Security`) und `Cache-Control` ankommen, und eine unbekannte Adresse aufrufen: Sie muss die eigene 404-Seite mit Status 404 zeigen. `/llms.txt` muss als Text (UTF-8) kommen.
7. Die Vorschau abschalten, damit keine zweite Fassung der Website im Netz steht: `gh api -X DELETE repos/vincentsteiner01/vincentsteiner01.github.io/pages` (oder im Repository unter Settings → Pages).

Das Formular-Skript konnte lokal nicht ausgeführt werden (kein PHP auf dem Entwicklungsrechner). Die `.htaccess` ist mit dem Apache von macOS lokal geprüft, aber nicht unter echtem HTTPS und nicht auf Strato. Schritt 6 ist deshalb Pflicht.

## Datenschutz in Kürze

Die Website setzt selbst keine Cookies; Schriften und Bilder liegen lokal. Einzige Ausnahme von „nichts von fremden Servern“: die Google-Maps-Karte im Lageplan (Startseite, Kontakt) – und die nur mit Einwilligung. Ein kleines Banner (Baustein `Einwilligung`, unten links bzw. mobil über der Aktionsleiste) fragt, solange noch nicht entschieden ist, „Ablehnen“ oder „Erlauben“ und nennt dabei IP-Adresse, Cookies und USA; die Entscheidung liegt zwölf Monate im Browser (localStorage `hausarzt-einwilligung`, nur ja/nein und Datum, geht nicht an den Server; abgelaufene Einträge löscht die Seite beim nächsten Besuch, alte Bannertexte stehen in `design/einwilligung-versionen.md`) und lässt sich über „Datenschutz-Einstellungen“ in der Fußzeile jederzeit ändern. Ohne Einwilligung steht die eigene Lageskizze mit „Karte laden“ da (Klick = Karte nur für diesen Seitenaufruf); ohne JavaScript lädt nie etwas von Google. Schalter `karten.laden` in `praxis.ts`: `'einwilligung'` (Banner, Standard) oder `'klick'` (nur Zwei-Klick-Lösung, kein Banner – dann den Kartenabschnitt der Datenschutzerklärung anpassen). Die Datenschutzberatung soll die Lösung noch bestätigen (`OFFENE-PUNKTE.md`, Teil C). Terminbuchung und Routenplaner („Anfahrt“) sind reine Links. Das Formular speichert keine Formularinhalte auf dem Webspace; nur für die Anfragebremse liegt kurzzeitig ein Hash der IP-Adresse mit Zeitstempeln im temporären Ordner des Servers. Die Rechtstexte sind Entwürfe und müssen vor der Veröffentlichung geprüft werden.
