# Einwilligung zur Google-Maps-Karte – Versionen

Nachweis, worin Besucherinnen und Besucher eingewilligt haben (Art. 7 Abs. 1 DSGVO; DSK-Orientierungshilfe Digitale Dienste, Rn. 84–85). Jede Version entspricht `VERSION` in `src/scripts/einwilligung.ts`; dieselbe Zahl steht als `v` im localStorage-Eintrag `hausarzt-einwilligung`.

Ändert sich, worin eingewilligt wird (Bannertext, Satz an „Karte laden“, eingebundene Dienste): den bisherigen Stand hier stehen lassen, darunter die neue Version mit Datum eintragen und `VERSION` hochzählen – dann fragt das Banner alle neu.

## Version 1

- **Gültig ab:** Datum des Livegangs hier eintragen. Vorher mit dem Stand auf der Website abgleichen – bis zum Livegang kann sich der Text noch ändern, ohne dass `VERSION` hochgezählt werden muss.
- **Dienst:** Google Maps (Einbettung `praxis.karten.einbettung`) auf Startseite und Kontaktseite.
- **Speicherung:** localStorage `hausarzt-einwilligung` = `{ v: 1, karte: true|false, zeit: ISO-Datum }`, zwölf Monate gültig; abgelaufene Einträge löscht die Seite beim nächsten Besuch.
- **Banner** (`src/components/Einwilligung.astro`, Knöpfe „Ablehnen“ und „Erlauben“, gleich gestaltet):

  > **Karte von Google Maps:** Dürfen wir sie auf Start- und Kontaktseite zeigen? Google erhält dabei Ihre IP-Adresse, kann Cookies setzen und Daten in den USA verarbeiten. Jederzeit änderbar unter „Datenschutz-Einstellungen“ am Seitenende. Mehr dazu (Link auf `/datenschutz/#karte-und-link-zum-kartendienst`)

- **Satz an „Karte laden“** (`src/components/Lageplan.astro`, Einwilligung nur für den Seitenaufruf, nicht gespeichert):

  > Lädt Google Maps: Google erhält dabei Ihre IP-Adresse, kann Cookies setzen und Daten in den USA verarbeiten. Mehr dazu
