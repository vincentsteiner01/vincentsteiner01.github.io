<!--
ENTWURF – keine Rechtsberatung.
Diese Datenschutzerklärung vor dem Livegang durch die Datenschutzberatung der Praxis oder eine Fachanwältin bzw. einen Fachanwalt prüfen lassen.
Alle mit OFFEN markierten Stellen müssen vorher geklärt und ersetzt werden.
Die Kontaktdaten stehen hier ausgeschrieben (Pflichtangabe nach Art. 13 DSGVO) und müssen mit src/data/praxis.ts übereinstimmen.
Der Text beschreibt den geplanten Aufbau: statische Seiten, keine Cookies, kein Tracking, lokal gehostete Schriften, Google-Maps-Karte auf Startseite und Kontaktseite nur nach Einwilligung – über das Banner „Karte von Google Maps“ (Entscheidung zwölf Monate im localStorage „hausarzt-einwilligung“, Widerruf über „Datenschutz-Einstellungen“ in der Fußzeile; einen abgelaufenen Eintrag löscht die Seite beim nächsten Besuch) oder mit einem Klick auf „Karte laden“ nur für den Seitenaufruf (Schalter `karten.laden = 'einwilligung'` in praxis.ts; bei `'klick'` gibt es weder Banner noch Speicherung – dann im Kartenabschnitt Banner, Speicherung und den Link auf #datenschutz-einstellungen streichen und den Überblick anpassen), Formular ohne dauerhafte Speicherung auf dem Webserver. Banner und der Satz an „Karte laden“ nennen IP-Adresse, Cookies und USA; ändert sich der Bannertext, VERSION in src/scripts/einwilligung.ts hochzählen und den alten Text in design/einwilligung-versionen.md ablegen. Der Formular-Endpunkt (public/api/anfrage.php) zählt Anfragen je IP-Adresse über einen Hash-Wert; das steht im Abschnitt zum Formular. Ändert sich an Website oder Endpunkt etwas (z. B. Sitzungs-Cookie, Protokollierung), muss der Text angepasst werden.
HTML-Kommentare entfernt src/lib/recht.ts beim Einbinden; sie erscheinen nicht im Quelltext der Seite.
-->

## Verantwortliche

Verantwortlich für die Datenverarbeitung auf dieser Website ist:

**Internistische Hausarztpraxis Fuhlsbüttel**\
Dr.&nbsp;med. Annett Knöppel-Frenz\
Heschredder 71, 22335 Hamburg\
Telefon: [040 50 47 50](tel:+4940504750)\
E-Mail: [info@hausarztpraxis-fuhlsbuettel.de](mailto:info@hausarztpraxis-fuhlsbuettel.de)

==OFFEN: Verantwortliche bestätigen. Bei einer Berufsausübungsgemeinschaft sind hier die Gesellschaft oder beide Ärztinnen zu nennen (gleiche Klärung wie im Impressum).==

Eine Datenschutzbeauftragte oder einen Datenschutzbeauftragten haben wir nicht benannt, weil wir dazu gesetzlich nicht verpflichtet sind. Bei Fragen zum Datenschutz wenden Sie sich bitte direkt an uns.

==OFFEN: Bestätigen, dass keine Pflicht zur Benennung besteht (§ 38 BDSG: in der Regel erst ab 20 Personen, die ständig personenbezogene Daten automatisiert verarbeiten, oder wenn eine Datenschutz-Folgenabschätzung nötig ist). Ist doch jemand benannt, hier die Kontaktdaten eintragen.==

## Überblick

Das Wichtigste in Kürze:

- Sie können diese Website lesen, ohne Angaben zu Ihrer Person zu machen.
- Wir selbst setzen keine Cookies und werten Ihr Nutzungsverhalten nicht aus. Schriften und Bilder liegen auf unserem eigenen Webspace.
- Die Karte von Google Maps auf der Startseite und der Kontaktseite lädt nur, wenn Sie es erlauben. Erst dann erhält Google unter anderem Ihre IP-Adresse.
- Ihre Entscheidung zur Karte speichern wir nur in Ihrem Browser. Ändern können Sie sie jederzeit über „Datenschutz-Einstellungen“ unten auf jeder Seite.
- Personenbezogene Daten verarbeiten wir technisch bedingt beim Aufruf der Seiten, wenn Sie von sich aus Kontakt zu uns aufnehmen und – nur mit Ihrer Einwilligung – wenn die Karte von Google Maps geladen wird.
- Der Button „Anfahrt“ führt zur Routenplanung bei Google Maps. Daten fließen dorthin, wenn Sie ihn anklicken.
- Der Link zur Online-Terminbuchung führt zu einem anderen Anbieter. Daten fließen dorthin erst, wenn Sie den Link anklicken.
- Was Sie uns als Patientin oder Patient mitteilen, unterliegt der ärztlichen Schweigepflicht.

Diese Erklärung gilt für unsere Website. Über die Datenverarbeitung bei Ihrer Behandlung informieren wir Sie in der Praxis.

==OFFEN: Bestätigen, dass in der Praxis eine aktuelle Patienteninformation zum Datenschutz aushängt oder ausliegt. Die Fassung auf der alten Website (2021) nennt eine veraltete Anschrift der Aufsichtsbehörde.==

## Hosting und Logfiles

Unsere Website liegt auf Servern der STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin. Die Rechenzentren stehen in Deutschland. Der Anbieter verarbeitet Daten in unserem Auftrag und nach unseren Weisungen (Art.&nbsp;28 DSGVO).

==OFFEN: Hosting bei STRATO und den Abschluss des Vertrags zur Auftragsverarbeitung bestätigen (im Kunden-Login unter „Auftragsverarbeitung“; bei Verträgen vor dem 18.07.2022 nicht automatisch enthalten).==

Wenn Sie eine Seite aufrufen, übermittelt Ihr Browser automatisch Daten an den Server. Der Hoster protokolliert dabei üblicherweise:

- IP-Adresse des anfragenden Geräts
- Datum und Uhrzeit des Abrufs
- aufgerufene Seite oder Datei, übertragene Datenmenge und Statusmeldung
- zuvor besuchte Seite, sofern Ihr Browser sie mitteilt
- Browsertyp und Betriebssystem

Diese Daten sind nötig, um die Website auszuliefern, Störungen zu beheben und Angriffe abzuwehren. Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO. Unser berechtigtes Interesse ist der sichere und stabile Betrieb der Website. Wir führen die Logdaten nicht mit anderen Daten zusammen und erstellen keine Nutzungsprofile.

Speicherdauer der Logfiles: ==OFFEN: Umfang und Speicherdauer der Server-Logfiles für das gebuchte Paket bestätigen und hier eintragen. Laut STRATO-FAQ zur Auftragsverarbeitung (Abruf 16.11.2026) werden IP-Adressen der Besucher höchstens sieben Tage gespeichert, um Angriffe zu erkennen und abzuwehren; die im Kunden-Login abrufbaren Logfiles enthalten nur anonymisierte Adressen und reichen sechs Wochen zurück. Falls die Besucherstatistik des Hosters genutzt wird, hier ebenfalls nennen.==

Darüber hinaus speichern wir keine Informationen auf Ihrem Endgerät und lesen dort keine aus (§&nbsp;25 TDDDG). Einzige Ausnahme ist Ihre Entscheidung zur Google-Karte – sie bleibt in Ihrem Browser (siehe [Karte und Link zum Kartendienst](#karte-und-link-zum-kartendienst)).

## Kontaktaufnahme per Telefon, E-Mail oder Fax

Wenn Sie uns anrufen, schreiben oder faxen, verarbeiten wir die Angaben, die Sie uns dabei machen – zum Beispiel Name, Geburtsdatum, Kontaktdaten und Ihr Anliegen. Wir nutzen sie, um Ihre Anfrage zu bearbeiten, Termine zu vereinbaren und Ihre Behandlung vorzubereiten.

Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b DSGVO (Behandlungsvertrag und dessen Anbahnung). Angaben zu Ihrer Gesundheit verarbeiten wir nach Art.&nbsp;9 Abs.&nbsp;2 lit.&nbsp;h DSGVO in Verbindung mit §&nbsp;22 Abs.&nbsp;1 Nr.&nbsp;1 lit.&nbsp;b BDSG. Bei allgemeinen Anfragen ohne Bezug zu einer Behandlung stützen wir uns auf Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO. Unser Interesse ist dann, Ihre Anfrage zu beantworten.

**Hinweis zu E-Mails:** E-Mails sind auf dem Übertragungsweg nicht durchgängig vor fremdem Zugriff geschützt. Schreiben Sie uns per E-Mail deshalb nur, was für Ihr Anliegen nötig ist. Für einen Rezeptwunsch genügen Name, Geburtsdatum und das Medikament mit Wirkstärke und Packungsgröße. Befunde und Arztberichte senden Sie uns bitte über das [Formular im Bereich Service](/service/#anfrage). Unsere E-Mail-Postfächer liegen ebenfalls bei unserem Hoster.

Was zu Ihrer Behandlung gehört, übernehmen wir in Ihre Patientenakte. Dort gelten die ärztlichen Aufbewahrungsfristen – in der Regel zehn Jahre nach Abschluss der Behandlung (§&nbsp;630f Abs.&nbsp;3 BGB). Andere Anfragen löschen wir, sobald sie erledigt sind und keine gesetzliche Aufbewahrungspflicht besteht.

## Online-Formular für Rezepte, Überweisungen und Befunde

Über das Formular im Bereich Service können Sie ein Rezept oder eine Überweisung anfragen, uns Befunde senden oder ein anderes organisatorisches Anliegen mitteilen. Die Nutzung ist freiwillig – Sie erreichen uns auch telefonisch oder persönlich.

**Welche Daten:** Anliegen, Vorname, Nachname, Geburtsdatum, Telefonnummer, E-Mail-Adresse und Versicherungsart. Je nach Anliegen kommen Medikamente, die Fachrichtung der Überweisung, Ihre Nachricht und hochgeladene Dateien hinzu (PDF, JPG oder PNG; höchstens 5&nbsp;Dateien, je Datei höchstens 8&nbsp;MB, zusammen höchstens 20&nbsp;MB). Pflichtfelder sind im Formular gekennzeichnet. Ohne diese Angaben können wir Ihre Anfrage nicht sicher zuordnen.

**Zwecke:** Wir ordnen die Anfrage Ihrer Patientenakte zu, prüfen und bearbeiten Ihren Wunsch und melden uns bei Rückfragen.

**Rechtsgrundlagen:** Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b DSGVO (Behandlungsvertrag) und für Gesundheitsdaten Art.&nbsp;9 Abs.&nbsp;2 lit.&nbsp;h DSGVO in Verbindung mit §&nbsp;22 Abs.&nbsp;1 Nr.&nbsp;1 lit.&nbsp;b BDSG. Eine Einwilligung ist dafür nicht erforderlich. Mit dem Kästchen am Formular bestätigen Sie nur, dass Sie diese Hinweise zur Kenntnis genommen haben.

==OFFEN: Rechtsgrundlage für Anfragen von Personen, die noch nicht in der Praxis behandelt werden, mit der Datenschutzberatung festlegen.==

**Übertragung:** Ihr Browser sendet Angaben und Dateien verschlüsselt (TLS) an unseren Webserver bei der STRATO GmbH. Der Server leitet sie sofort als E-Mail über den Mailserver desselben Anbieters an unser Praxispostfach weiter. Dateien liegen dabei nur kurz in einem Zwischenspeicher. Danach sind auf dem Webserver keine Formularinhalte und keine Dateien mehr vorhanden.

**Schutz vor Missbrauch:** Der Server begrenzt die Zahl der Anfragen pro Stunde. Dafür hält er für kurze Zeit einen Prüfwert (Hash) Ihrer IP-Adresse und den Zeitpunkt der Anfrage fest, aber keine Formularinhalte. Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO. Unser berechtigtes Interesse ist der Schutz des Formulars vor massenhaften Einsendungen.

==OFFEN: Nach Fertigstellung des Formulars technisch bestätigen: (1) keine dauerhafte Speicherung und keine Protokollierung von Formularinhalten auf dem Webserver; (2) Versand ausschließlich angemeldet und verschlüsselt über den Mailserver des Hosters (Einstellungsdatei auf dem Server vorhanden, kein Ersatzweg über die PHP-Mailfunktion); (3) Postfach für Rezepte, Überweisungen und Befunde eingerichtet; (4) Löschfrist des IP-Prüfwerts eintragen – der Endpunkt löscht Einträge, die älter als zwei Stunden sind, bisher erst bei der nächsten Formularanfrage.==

**Empfänger:** Ihre Anfrage lesen nur die Ärztinnen und die Mitarbeitenden unserer Praxis. Der Hoster wirkt als Auftragsverarbeiter technisch mit. An andere Stellen und in Länder außerhalb der Europäischen Union geben wir Ihre Anfrage nicht weiter. Wie wir Daten bei Ihrer Behandlung weitergeben, zum Beispiel beim E-Rezept, steht in der Patienteninformation in unserer Praxis.

**Speicherdauer:** Was für Ihre Behandlung nötig ist, übernehmen wir in Ihre Patientenakte in unserer Praxissoftware. Dort gelten die ärztlichen Aufbewahrungsfristen (siehe oben). Die E-Mail im Praxispostfach löschen wir nach der Übernahme.

==OFFEN: Löschfrist für das Praxispostfach festlegen (zum Beispiel direkt nach Übernahme in die Patientenakte, spätestens nach einer festen Zahl von Tagen) und hier eintragen.==

**Schweigepflicht:** Alle Angaben unterliegen der ärztlichen Schweigepflicht (§&nbsp;203 StGB). Sie gilt für unser gesamtes Team. Dienstleister, die technisch mitwirken, sind zur Geheimhaltung verpflichtet.

==OFFEN: Geheimhaltungsverpflichtung der mitwirkenden Dienstleister nach § 203 StGB bestätigen (Hoster; Agentur nur, falls sie Zugriff auf Formulardaten oder Postfächer hat).==

Das Formular ist nicht für Notfälle gedacht. Wir lesen Anfragen nur während unserer Sprechzeiten. In lebensbedrohlichen Notfällen wählen Sie bitte den Notruf 112.

## Online-Terminbuchung (externer Dienst)

==OFFEN: Diesen Abschnitt erst veröffentlichen, wenn die Online-Terminbuchung eingerichtet und verlinkt ist. Vorher den Vertrag zur Auftragsverarbeitung mit dem Anbieter bestätigen. Bis dahin auch den Hinweis im Überblick anpassen.==

Für die Online-Terminbuchung verlinken wir auf den Terminservice der T2med GmbH & Co. KG, Bismarckallee 15, 24105 Kiel. Die Buchungsseite ist nicht in unsere Website eingebunden. Erst wenn Sie den Link anklicken, baut Ihr Browser eine Verbindung zu den Servern des Anbieters auf. Dabei wird unter anderem Ihre IP-Adresse übertragen.

Auf der Buchungsseite geben Sie Vorname, Nachname, Geburtsdatum, E-Mail-Adresse und Telefonnummer an und wählen Art und Zeitpunkt des Termins. Je nach Einstellung fragt der Dienst auch Ihre Versicherungsart ab. Für diese Termindaten ist unsere Praxis verantwortlich. Der Anbieter stellt die Technik bereit und verarbeitet die Termindaten in unserem Auftrag. Für den Betrieb der Buchungsseite selbst nennt er sich in seiner Datenschutzerklärung als Verantwortlichen. Wir übernehmen die Buchung in unseren Praxiskalender.

Rechtsgrundlagen sind Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b DSGVO und, soweit Gesundheitsdaten betroffen sind, Art.&nbsp;9 Abs.&nbsp;2 lit.&nbsp;h DSGVO in Verbindung mit §&nbsp;22 Abs.&nbsp;1 Nr.&nbsp;1 lit.&nbsp;b BDSG.

Die Buchungsseite setzt nach Angaben des Anbieters nur technisch notwendige Cookies. Einzelheiten stehen in der [Datenschutzerklärung des Terminservice](https://www.termin-patmed.de/privacy-policy). Möchten Sie den Dienst nicht nutzen, vereinbaren Sie Ihren Termin [telefonisch](/kontakt/#termin).

## Karte und Link zum Kartendienst

Damit Sie die Praxis leicht finden, zeigen wir auf der Startseite und der Kontaktseite zunächst eine eigene Lageskizze. Sie liegt auf unserem Webspace; dabei fließen keine Daten an andere Anbieter.

Die interaktive Karte von Google Maps (Google Ireland Limited, Gordon House, Barrow Street, Dublin&nbsp;4, Irland) laden wir nur mit Ihrer Einwilligung: wenn Sie sie im Hinweis „Karte von Google Maps“ erlauben, der unten auf der Seite erscheint, solange Sie noch nicht entschieden haben, oder wenn Sie auf „Karte laden“ klicken – dann nur für diesen Seitenaufruf; diese Entscheidung speichern wir nicht. Erst dann stellt Ihr Browser eine Verbindung zu Servern von Google her. Google erhält unter anderem Ihre IP-Adresse, Angaben zu Ihrem Browser und die Adresse der aufgerufenen Seite und kann Cookies setzen oder Informationen auf Ihrem Gerät auslesen. Google verarbeitet die Daten möglicherweise auch außerhalb der Europäischen Union, etwa in den USA. Für Übermittlungen an Unternehmen in den USA, die nach dem EU-US Data Privacy Framework zertifiziert sind, gibt es einen Angemessenheitsbeschluss der EU-Kommission (Art.&nbsp;45 DSGVO); die Google LLC ist danach zertifiziert. Für die weitere Verarbeitung ist Google selbst verantwortlich; Einzelheiten stehen in der [Datenschutzerklärung von Google](https://policies.google.com/privacy).

Rechtsgrundlage ist Ihre Einwilligung (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;a DSGVO und §&nbsp;25 Abs.&nbsp;1 TDDDG). Sie können sie jederzeit mit Wirkung für die Zukunft widerrufen (Art.&nbsp;7 Abs.&nbsp;3 DSGVO) – über „Datenschutz-Einstellungen“ unten auf jeder Seite oder direkt hier: [Datenschutz-Einstellungen öffnen](#datenschutz-einstellungen). Die Karte verschwindet dann sofort. Was Google bis dahin erhalten hat, bleibt davon unberührt; Cookies, die Google bereits gesetzt hat, löschen Sie bei Bedarf in Ihren Browsereinstellungen. Ohne Einwilligung finden Sie Adresse und Wegbeschreibung als Text auf der [Kontaktseite](/kontakt/).

**Speicherung Ihrer Entscheidung:** Damit wir Sie nicht auf jeder Seite neu fragen, speichert Ihr Browser Ihre Wahl im lokalen Speicher (localStorage) unter dem Namen „hausarzt-einwilligung“. Darin stehen nur „erlaubt“ oder „abgelehnt“, der Zeitpunkt der Entscheidung und eine Versionsnummer. Die Angabe bleibt in Ihrem Browser und wird nicht an uns übertragen. Nach zwölf Monaten fragen wir erneut: Beim ersten Besuch danach löscht unsere Seite den abgelaufenen Eintrag. Bis dahin bleibt er in Ihrem Browser, wenn Sie ihn nicht vorher löschen oder neu entscheiden. Sie können den Eintrag jederzeit löschen, indem Sie in Ihrem Browser die gespeicherten Websitedaten für unsere Seite löschen. Rechtsgrundlage ist §&nbsp;25 Abs.&nbsp;2 Nr.&nbsp;2 TDDDG – die Speicherung ist unbedingt erforderlich, um Ihre Wahl zu beachten – und Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;c in Verbindung mit Art.&nbsp;7 Abs.&nbsp;1 DSGVO (Nachweis der Einwilligung).

Der Button „Anfahrt“ öffnet die Routenplanung bei Google Maps in einem neuen Fenster. Auch dann erhält Google Ihre IP-Adresse und verarbeitet Ihre Daten in eigener Verantwortung. Es gelten die Datenschutzhinweise von Google.

==OFFEN: Einwilligungslösung für Google Maps (Banner, Speicherung der Entscheidung im Browser, Widerruf über „Datenschutz-Einstellungen“) von der Datenschutzberatung bestätigen lassen – dabei auch klären, ob für das Einbinden der Karte eine gemeinsame Verantwortlichkeit mit Google besteht (EuGH, C-40/17 „Fashion ID“) und wie darüber zu informieren ist.==

## Bewerbungen

Wenn Sie sich bei uns bewerben, verarbeiten wir Ihre Unterlagen und Angaben nur, um über die Besetzung der Stelle zu entscheiden. Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b DSGVO (Anbahnung eines Beschäftigungsverhältnisses). Einsehen können sie nur die Personen, die an der Auswahl beteiligt sind.

Kommt keine Anstellung zustande, löschen wir Ihre Unterlagen sechs Monate nach Abschluss des Verfahrens. Länger bewahren wir sie nur auf, wenn Sie damit einverstanden sind. Stellen wir Sie ein, übernehmen wir die nötigen Angaben in die Personalakte.

==OFFEN: Löschfrist für Bewerbungsunterlagen (hier angenommen: sechs Monate) und den Bewerbungsweg bestätigen. Rechtsgrundlage mit der Datenschutzberatung abstimmen: Genannt ist nur Art. 6 Abs. 1 lit. b DSGVO, weil § 26 Abs. 1 BDSG seit dem EuGH-Urteil vom 30.03.2023 (C-34/21) als Grundlage umstritten ist.==

Bitte senden Sie Bewerbungen nicht über das Formular für Rezepte, Überweisungen und Befunde. Für Bewerbungen per E-Mail gilt der Hinweis zu E-Mails weiter oben.

## Ihre Rechte

Sie haben uns gegenüber folgende Rechte:

- Auskunft über die Daten, die wir zu Ihrer Person verarbeiten (Art.&nbsp;15 DSGVO)
- Berichtigung unrichtiger Daten (Art.&nbsp;16 DSGVO)
- Löschung, soweit keine gesetzliche Aufbewahrungspflicht entgegensteht (Art.&nbsp;17 DSGVO)
- Einschränkung der Verarbeitung (Art.&nbsp;18 DSGVO)
- Datenübertragbarkeit (Art.&nbsp;20 DSGVO)
- Widerspruch gegen eine Verarbeitung, die wir auf ein berechtigtes Interesse stützen (Art.&nbsp;21 DSGVO)

Haben Sie uns eine Einwilligung gegeben, können Sie sie jederzeit mit Wirkung für die Zukunft widerrufen. Um Ihre Rechte auszuüben, genügt eine formlose Nachricht an die oben genannte Adresse. Eine automatisierte Entscheidungsfindung oder ein Profiling findet nicht statt.

Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art.&nbsp;77 DSGVO). Für uns zuständig ist:

Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit\
Ludwig-Erhard-Straße&nbsp;22, 7.&nbsp;OG, 20459 Hamburg\
Telefon: 040 428 54-4040\
E-Mail: [mailbox@datenschutz.hamburg.de](mailto:mailbox@datenschutz.hamburg.de)\
Internet: [datenschutz-hamburg.de](https://datenschutz-hamburg.de/)

## Datensicherheit

Unsere Website ist nur über eine verschlüsselte Verbindung (HTTPS) erreichbar. So sind auch Ihre Formularangaben und Dateien auf dem Weg zu unserem Server geschützt.

==OFFEN: Beim Hoster das Zertifikat und die automatische Weiterleitung auf HTTPS einrichten und bestätigen. Die Sitemap der alten Website nennt noch unverschlüsselte Adressen (http).==

## Stand

Stand: November 2026. Wir passen diese Datenschutzerklärung an, wenn sich unsere Website oder die Rechtslage ändert.

==OFFEN: Datum beim Livegang aktualisieren.==
