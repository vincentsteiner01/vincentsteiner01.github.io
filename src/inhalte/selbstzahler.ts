import type { Kopf, Preisgruppe, Seo, Textblock } from './typen';

/**
 * Inhalte der Seite /selbstzahler/.
 *
 * Wichtig für die Darstellung (siehe recherche/recht.md, Abschnitt 3):
 * - Die Seite ist keine „Preisliste“. Alle Beträge sind GOÄ-basierte
 *   Orientierungswerte und stehen immer als Spanne mit „ca.“.
 * - Beträge im Layout nicht hervorheben, keine Pakete, keine Rabatte.
 * - Alle Spannen sind aus der GOÄ (einfacher Satz bis Regelhöchstsatz) und aus
 *   veröffentlichten Listen anderer Praxen abgeleitet (recherche/igel.md).
 *   Es sind keine Preise der Praxis. Jede Position trägt deshalb `pruefen`.
 */

export const selbstzahlerKopf: Kopf = {
  dachzeile: 'Kosten nach Gebührenordnung (GOÄ)',
  titel: 'Selbstzahlerleistungen',
  text: 'Manche Leistungen gehören nicht zum Katalog der gesetzlichen Krankenkassen – zum Beispiel bestimmte Atteste, Tauglichkeitsuntersuchungen oder die Beratung vor einer privaten Fernreise. Hier lesen Sie, wie wir solche Leistungen in unserer Hausarztpraxis in Hamburg-Fuhlsbüttel abrechnen und mit welchen Kosten Sie ungefähr rechnen können.',
};

export const selbstzahlerEinleitung: Textblock[] = [
  {
    titel: 'Was sind Selbstzahlerleistungen?',
    text: [
      'Selbstzahlerleistungen sind ärztliche Leistungen, die die gesetzliche Krankenkasse nicht bezahlt. Oft heißen sie auch Individuelle Gesundheitsleistungen, kurz IGeL. Dazu gehören zum Beispiel Bescheinigungen aus privatem Anlass, Tauglichkeitsuntersuchungen, die Beratung vor einer privaten Fernreise oder Vorsorgeuntersuchungen, die über die gesetzliche Früherkennung hinausgehen.',
      'Sie entscheiden selbst, ob Sie eine solche Leistung wünschen. Wir erbringen sie nur auf Ihren ausdrücklichen Wunsch.',
      'Haben Sie Beschwerden oder besteht ein Krankheitsverdacht, sind die medizinisch notwendigen Untersuchungen Kassenleistung. Das gilt auch für die gesetzlichen Früherkennungsuntersuchungen im vorgesehenen Alter und Abstand.',
    ],
  },
  {
    titel: 'So rechnen wir ab',
    text: [
      'Wir rechnen Selbstzahlerleistungen nach der amtlichen Gebührenordnung für Ärzte (GOÄ) ab. Jede Leistung hat dort eine Nummer und einen Grundbetrag. Dieser wird mit einem Faktor multipliziert, dem Steigerungsfaktor. Er richtet sich nach Schwierigkeit und Zeitaufwand im einzelnen Fall.',
      'Die GOÄ gibt dafür einen Rahmen vor: In der Regel liegt der Faktor bei ärztlichen Leistungen wie Beratung und Untersuchung zwischen 1,0 und 2,3, bei technischen Leistungen wie dem Ruhe-EKG zwischen 1,0 und 1,8 und bei Laborwerten zwischen 1,0 und 1,15. Ein höherer Faktor ist nur im begründeten Einzelfall möglich. Die Begründung steht dann schriftlich in der Rechnung.',
      'Deshalb nennen wir keine Festpreise, sondern Spannen mit dem Zusatz „ca.“. Die Beträge sind Orientierungswerte für einen durchschnittlichen Aufwand. Was Sie tatsächlich zahlen, hängt davon ab, welche Leistungen im Termin nötig sind – etwa ob ein EKG oder Laborwerte dazukommen. Pauschalpreise sieht die Gebührenordnung nicht vor.',
    ],
    pruefen:
      'Mit welchem Steigerungsfaktor rechnet die Praxis Selbstzahlerleistungen in der Regel ab (Regelhöchstsatz 2,3 / 1,8 / 1,15 oder niedriger)? Davon hängen alle Spannen auf dieser Seite ab.',
  },
  {
    titel: 'Vor der Leistung: Gespräch, Vereinbarung, Rechnung',
    text: [
      'Bevor wir eine Selbstzahlerleistung erbringen, besprechen wir mit Ihnen, worum es geht, was sie voraussichtlich kostet und dass Ihre Krankenkasse die Kosten in der Regel nicht übernimmt. Die Kosteninformation erhalten Sie schriftlich.',
      'Anschließend halten wir Ihren Wunsch in einer schriftlichen Vereinbarung fest. Erst mit Ihrer Unterschrift führen wir die Leistung durch.',
      'Über die Leistung erhalten Sie eine Rechnung. Darin steht jede einzelne Leistung mit Datum, GOÄ-Nummer, Bezeichnung, Betrag und Steigerungsfaktor.',
      'Manche Krankenkassen erstatten einzelne Selbstzahlerleistungen freiwillig, zum Beispiel Reiseimpfungen. Fragen Sie am besten vorher bei Ihrer Kasse nach.',
      'Haben Sie Fragen zu einer Leistung oder zu den Kosten? Rufen Sie uns während unserer Sprechzeiten an oder sprechen Sie uns in der Praxis an.',
    ],
    pruefen:
      'Ablauf bestätigen: Gibt es in der Praxis ein Formular für die schriftliche Kosteninformation und die Vereinbarung? Welche Zahlungsarten sind möglich (bar, Karte, Rechnung)? Zahlungsarten stehen bewusst noch nicht im Text.',
  },
];

export const preisgruppen: Preisgruppe[] = [
  {
    slug: 'eignung-atteste',
    titel: 'Eignungsuntersuchungen und Atteste',
    einleitung:
      'Atteste aus privatem Anlass sowie Eignungs- und Tauglichkeitsuntersuchungen sind keine Leistung der gesetzlichen Krankenkassen. Die Krankschreibung für den Arbeitgeber gehört nicht dazu – sie bleibt Kassenleistung. Sagen Sie uns am besten schon bei der Terminvereinbarung, wofür Sie die Bescheinigung benötigen, und bringen Sie vorhandene Formulare mit.',
    positionen: [
      {
        leistung: 'Tauchtauglichkeit',
        beschreibung: 'Ärztliche Untersuchung mit Bescheinigung für das Sporttauchen.',
        goae: 'GOÄ\u00a01, 8, 70, 651 oder 652; je nach Umfang weitere Ziffern',
        preis: 'ca.\u00a080–115\u00a0€',
        hinweis:
          'Keine Kassenleistung. Der Umfang richtet sich nach Alter und Vorgeschichte; ab 40\u00a0Jahren sehen die Empfehlungen der Gesellschaft für Tauch- und Überdruckmedizin (GTÜM) ein Belastungs-EKG vor. Manche Krankenkassen bezuschussen sportmedizinische Untersuchungen – ob das für die Tauchtauglichkeit gilt, erfahren Sie bei Ihrer Kasse.',
        pruefen:
          'Preis von der Praxis bestätigen. Wichtig: Die GTÜM sieht für die Tauchtauglichkeit auch eine Lungenfunktionsprüfung vor (GOÄ 605, 605a). Die Lungenfunktion wurde als Praxisleistung gestrichen und ist deshalb hier weder genannt noch in den Ziffern enthalten. Bitte klären, wie die Untersuchung in der Praxis abläuft (nach GTÜM-Standard? Lungenfunktion extern?) – davon hängen Ziffern und Spanne ab. Die Spanne deckt Varianten mit Ruhe- oder Belastungs-EKG ab. Rechenwerte zum Regelhöchstsatz: 77,48\u00a0€ (GOÄ 1, 8, 70, 651) bzw. 110,60\u00a0€ (mit 652 statt 651); nur mit Lungenfunktion ergäben sich 117,56\u00a0€ bzw. 150,68\u00a0€. Da die Praxis keine Lungenfunktion anbietet, endet die Spanne bei ca.\u00a0115\u00a0€. Ob die GTÜM das Belastungs-EKG ab 40 „empfiehlt“ (Abrechnungsempfehlung 2013) oder als „obligat“ führt (Untersuchungsbogen 2017–2024), ist uneinheitlich; der Hinweistext sagt deshalb neutral „sehen vor“. Vergleichslisten nennen 56–138\u00a0€. Umsatzsteuer klären (siehe offene Punkte).',
      },
      {
        leistung: 'Führerschein-Untersuchung für die Klassen C und D (Lkw und Bus)',
        beschreibung:
          'Ärztliche Untersuchung mit Bescheinigung nach Anlage\u00a05 der Fahrerlaubnis-Verordnung, für Erteilung oder Verlängerung.',
        goae: 'GOÄ\u00a01, 8, 70 oder 80; je nach Umfang 3511, 651',
        preis: 'ca.\u00a050–90\u00a0€, mit EKG ca.\u00a080–115\u00a0€',
        hinweis:
          'Keine Kassenleistung. Den Nachweis über Ihr Sehvermögen erhalten Sie gesondert, zum Beispiel in einer augenärztlichen Praxis. Für den Busführerschein (Klasse\u00a0D) können Leistungstests hinzukommen, die eine arbeits- oder betriebsmedizinische Praxis oder eine Begutachtungsstelle für Fahreignung durchführt.',
        pruefen:
          'Preis von der Praxis bestätigen. Welchen Umfang hat die Untersuchung (mit oder ohne EKG, Urin, Labor)? Rechenwerte zum Regelhöchstsatz: 50,94\u00a0€ (GOÄ 1, 8, 70) bis 89,15\u00a0€ (GOÄ 1, 8, 80, 3511); mit Ruhe-EKG (651) 77,48\u00a0€ bis 115,69\u00a0€. Der Recherche-Entwurf nannte ca.\u00a060–90\u00a0€ ohne EKG; die Spanne ist an die genannten Ziffern angepasst, damit Ziffern und Betrag zusammenpassen. Rechnet die Praxis den amtlichen Vordruck als kurze Bescheinigung (70) oder als gutachtliche Äußerung (80) ab? Vergleichslisten nennen 40–128\u00a0€. Umsatzsteuer klären (siehe offene Punkte).',
      },
      {
        leistung: 'Bescheinigung mit körperlicher Untersuchung',
        beschreibung:
          'Untersuchung mit Attest, wenn eine Bescheinigung ohne Untersuchung nicht ausreicht – zum Beispiel für Sport, Studium oder Beruf.',
        goae: 'GOÄ\u00a01, 7 oder 8, 70 oder 75',
        preis: 'ca.\u00a040–65\u00a0€',
        hinweis:
          'Keine Kassenleistung. Manche Krankenkassen bezuschussen sportmedizinische Untersuchungen – bitte fragen Sie bei Ihrer Kasse nach.',
        pruefen:
          'Preis von der Praxis bestätigen. Bietet die Praxis Sporttauglichkeits- und Einstellungsuntersuchungen an? Sonst diese Position streichen. Rechenwerte zum Regelhöchstsatz: 37,53\u00a0€ (GOÄ 1, 7, 70) bis 63,01\u00a0€ (GOÄ 1, 8, 75). Nicht gemeint ist die Untersuchung nach dem Jugendarbeitsschutzgesetz – deren Kosten trägt das Land (§\u00a044 JArbSchG). Umsatzsteuer klären (siehe offene Punkte).',
      },
      {
        leistung: 'Kurze Bescheinigung',
        beschreibung:
          'Kurzes Attest ohne zusätzliche Untersuchung, zum Beispiel für Schule, Kita, Studium oder Sportverein.',
        goae: 'GOÄ\u00a070',
        preis: 'ca.\u00a03–6\u00a0€',
        hinweis: 'Keine Kassenleistung. Die Krankschreibung für den Arbeitgeber bleibt Kassenleistung.',
        pruefen:
          'Preis von der Praxis bestätigen. Spanne = einfacher Satz bis Regelhöchstsatz der GOÄ 70 (2,33–5,36\u00a0€). Der Recherche-Entwurf nannte ca.\u00a05–8\u00a0€; 8,16\u00a0€ ist aber der 3,5-fache Höchstsatz, der nur mit schriftlicher Begründung im Einzelfall berechnet werden darf – das widerspräche dem Erklärtext auf dieser Seite. Umsatzsteuer klären (siehe offene Punkte).',
      },
      {
        leistung: 'Ausführliches Attest',
        beschreibung:
          'Schriftlicher Bericht mit Befund und Einschätzung, zum Beispiel bei Prüfungsunfähigkeit oder zur Vorlage beim Fitnessstudio.',
        goae: 'GOÄ\u00a075',
        preis: 'ca.\u00a08–18\u00a0€',
        hinweis:
          'Keine Kassenleistung. Ist für das Attest eine Untersuchung nötig, kommen Beratung und Untersuchung hinzu.',
        pruefen:
          'Preis von der Praxis bestätigen. Spanne = einfacher Satz bis Regelhöchstsatz der GOÄ 75 (7,58–17,43\u00a0€). Der Recherche-Entwurf nannte ca.\u00a018–27\u00a0€; das läge zwischen Regelhöchstsatz und 3,5-fachem Höchstsatz (26,52\u00a0€) und wäre nur mit schriftlicher Begründung im Einzelfall zulässig. Das Beispiel „für den Arbeitgeber“ ist gestrichen, damit es nicht mit der Krankschreibung (Kassenleistung) verwechselt wird. Umsatzsteuer klären (siehe offene Punkte).',
      },
      {
        leistung: 'Stellungnahme oder Formular für Versicherung und Behörde',
        beschreibung:
          'Schriftliche Stellungnahme oder ausgefülltes Formular, zum Beispiel für die Reiserücktrittsversicherung.',
        goae: 'GOÄ\u00a080; bei hohem Aufwand 85',
        preis: 'ca.\u00a018–40\u00a0€, umfangreiche Stellungnahmen nach Zeitaufwand',
        hinweis:
          'Keine Kassenleistung. Fordert Ihre Krankenkasse selbst eine Auskunft von uns an, zahlen Sie dafür nichts.',
        pruefen:
          'Preis von der Praxis bestätigen. Spanne = einfacher Satz bis Regelhöchstsatz der GOÄ 80 (17,49–40,22\u00a0€); GOÄ 85 beträgt zum Regelhöchstsatz 67,03\u00a0€ je angefangene Stunde. Vergleichslisten nennen 21–61\u00a0€. Umsatzsteuer klären (siehe offene Punkte).',
      },
    ],
  },
  {
    slug: 'reise-impfungen',
    titel: 'Reisemedizin und Impfungen',
    einleitung:
      'Die von der Ständigen Impfkommission (STIKO) empfohlenen Standardimpfungen sind Kassenleistung. Die Beratung und die Impfungen für private Reisen zahlen Sie zunächst selbst. Viele Krankenkassen erstatten die Kosten für Reiseimpfungen freiwillig – fragen Sie am besten vorab nach.',
    positionen: [
      {
        leistung: 'Reisemedizinische Beratung',
        beschreibung:
          'Persönliche Beratung zu empfohlenen Impfungen und zum Gesundheitsschutz auf Ihrer Reise.',
        goae: 'GOÄ\u00a01 oder 3; bei ausführlicher Beratung 34 (analog)',
        preis: 'ca.\u00a020–40\u00a0€',
        hinweis:
          'Für private Reisen keine Kassenleistung. Manche Krankenkassen erstatten die Beratung freiwillig – bitte fragen Sie bei Ihrer Kasse nach.',
        pruefen:
          'Preis von der Praxis bestätigen. Umfang der Beratung bestätigen (z.\u00a0B. Malaria-Schutz, Reiseapotheke). Vergleichslisten nennen 20–56\u00a0€.',
      },
      {
        leistung: 'Reiseimpfung',
        beschreibung: 'Impfung einschließlich Eintrag in den Impfpass.',
        goae: 'GOÄ\u00a0375; jede weitere Impfung am selben Tag 377',
        preis: 'ca.\u00a07–11\u00a0€ je Impfung, zuzüglich Impfstoff',
        hinweis:
          'Für private Reisen keine Pflichtleistung der Kassen; viele erstatten die Kosten freiwillig. Standardimpfungen nach den Empfehlungen der STIKO sind Kassenleistung.',
        pruefen:
          'Preis von der Praxis bestätigen. Wie kommt der Impfstoff in die Praxis (Privatrezept für die Apotheke oder Vorrat der Praxis)? Ist die Praxis Gelbfieber-Impfstelle? Wenn nicht, einen Hinweis ergänzen, dass Gelbfieber-Impfungen nur in staatlich zugelassenen Impfstellen möglich sind.',
      },
    ],
  },
  {
    slug: 'vorsorge-auf-wunsch',
    titel: 'Vorsorge auf Wunsch',
    einleitung:
      'Die gesetzlichen Kassen übernehmen Früherkennungsuntersuchungen ab einem bestimmten Alter und in festen Abständen. Wünschen Sie eine Untersuchung früher, häufiger oder ohne medizinischen Anlass, ist sie in der Regel eine Selbstzahlerleistung. Wir besprechen vorher mit Ihnen, was die Untersuchung zeigen kann und was nicht. Bei Beschwerden oder einem Krankheitsverdacht sind die medizinisch notwendigen Untersuchungen Kassenleistung.',
    positionen: [
      {
        leistung: 'Check-up außerhalb des Kassenintervalls',
        beschreibung:
          'Gesundheitsuntersuchung mit körperlicher Untersuchung und Beratung, wenn der Anspruch über die Kasse noch nicht wieder besteht.',
        goae: 'GOÄ\u00a029; je nach Umfang weitere Ziffern, Laborwerte gesondert',
        preis: 'ca.\u00a060–90\u00a0€, zuzüglich Laborkosten',
        hinweis: 'Kassenleistung: einmalig im Alter von 18 bis 34\u00a0Jahren, ab 35\u00a0Jahren alle drei Jahre.',
        pruefen:
          'Preis von der Praxis bestätigen. Rechenwerte zum Regelhöchstsatz: GOÄ 29 allein 58,99\u00a0€; mit Blutentnahme (250) und Urinteststreifen (3511) 66,54\u00a0€; zusätzlich mit Ruhe-EKG (651) 93,08\u00a0€. GOÄ 29 ist nicht neben GOÄ 1, 3 und 5 bis 8 berechnungsfähig. Welche Untersuchungen und Laborwerte gehören in der Praxis üblicherweise dazu, und wer stellt die Laborwerte in Rechnung (Praxis oder Labor)?',
      },
      {
        leistung: 'Hautkrebs-Screening unter 35\u00a0Jahren oder außerhalb des Kassenintervalls',
        beschreibung: 'Untersuchung der gesamten Haut, bei Bedarf mit einer Auflichtlupe (Dermatoskop).',
        goae: 'GOÄ\u00a01, 7, 750',
        preis: 'ca.\u00a035–50\u00a0€',
        hinweis:
          'Kassenleistung ab 35\u00a0Jahren alle zwei Jahre. Einige Krankenkassen übernehmen die Untersuchung auch für Jüngere – bitte fragen Sie bei Ihrer Kasse nach.',
        pruefen:
          'Preis von der Praxis bestätigen. Hat die Praxis die KV-Genehmigung für das Hautkrebs-Screening? Nimmt sie an den Hamburger Sonderverträgen für Versicherte unter 35 teil (u.\u00a0a. AOK Rheinland/Hamburg, BKK-Vertragsarbeitsgemeinschaft Nord, BIG direkt gesund)? Für diese Versicherten wäre die Untersuchung Kassenleistung. Mit der KV Hamburg klären, ob und wann die Dermatoskopie privat berechnet werden darf.',
      },
      {
        leistung: 'Ultraschall der Bauchorgane',
        beschreibung:
          'Ultraschall von Leber, Gallenblase, Nieren, Milz und Bauchspeicheldrüse ohne medizinischen Anlass.',
        goae: 'GOÄ\u00a01, 5, 410, 420 (bis zu dreimal)',
        preis: 'ca.\u00a060–85\u00a0€',
        hinweis: 'Kassenleistung bei Beschwerden oder Krankheitsverdacht.',
        pruefen:
          'Preis von der Praxis bestätigen. Bietet die Praxis Ultraschall als Wunschleistung an? Vergleichslisten nennen 50–100\u00a0€.',
      },
      {
        leistung: 'Ultraschall der Schilddrüse',
        beschreibung:
          'Ultraschall zur Beurteilung von Größe und Struktur der Schilddrüse ohne medizinischen Anlass.',
        goae: 'GOÄ\u00a01, 5, 417',
        preis: 'ca.\u00a030–50\u00a0€',
        hinweis: 'Kassenleistung bei Beschwerden, bei Krankheitsverdacht oder zur Verlaufskontrolle.',
        pruefen:
          'Preis von der Praxis bestätigen. Bietet die Praxis diese Untersuchung als Wunschleistung an? Beschreibung von den Ärztinnen freigeben lassen.',
      },
      {
        leistung: 'Ultraschall der Bauchschlagader außerhalb des Kassen-Screenings',
        beschreibung: 'Ultraschall der Bauchschlagader (Bauchaorta) auf eine Erweiterung.',
        goae: 'GOÄ\u00a01, 410; gegebenenfalls 420',
        preis: 'ca.\u00a030–50\u00a0€',
        hinweis:
          'Kassenleistung: einmalig für Männer ab 65\u00a0Jahren sowie bei Beschwerden oder Krankheitsverdacht.',
        pruefen:
          'Preis von der Praxis bestätigen. Bietet die Praxis diese Untersuchung als Wunschleistung an? Rechenwerte zum Regelhöchstsatz: 37,53\u00a0€ (GOÄ 1, 410), mit einem weiteren Organ (420) 48,25\u00a0€.',
      },
      {
        leistung: 'Ruhe-EKG',
        beschreibung: 'Aufzeichnung der Herzströme in Ruhe, ohne medizinischen Anlass.',
        goae: 'GOÄ\u00a01, 651',
        preis: 'ca.\u00a027–37\u00a0€',
        hinweis: 'Kassenleistung bei Herzbeschwerden oder Krankheitsverdacht.',
        pruefen: 'Preis von der Praxis bestätigen. Bietet die Praxis das EKG als Wunschleistung an?',
      },
      {
        leistung: 'Belastungs-EKG',
        beschreibung: 'Aufzeichnung der Herzströme unter körperlicher Belastung, ohne medizinischen Anlass.',
        goae: 'GOÄ\u00a01, 652',
        preis: 'ca.\u00a060–70\u00a0€',
        hinweis: 'Kassenleistung bei begründetem Krankheitsverdacht.',
        pruefen:
          'Preis von der Praxis bestätigen. Bietet die Praxis das Belastungs-EKG als Wunschleistung an? Vergleichslisten nennen 47–60\u00a0€ ohne Beratung.',
      },
      {
        leistung: 'Blutentnahme und Beratung zu Laborwerten auf Wunsch',
        beschreibung: 'Fällt einmal je Laborauftrag an, zusätzlich zu den einzelnen Werten.',
        goae: 'GOÄ\u00a01, 250',
        preis: 'ca.\u00a012–15\u00a0€',
        hinweis:
          'Die einzelnen Laborwerte kommen hinzu. Laborleistungen kann auch das beauftragte Labor gesondert in Rechnung stellen.',
        pruefen:
          'Preis von der Praxis bestätigen. Rechnet die Praxis Wunsch-Laborwerte selbst ab, oder stellt das Labor eine eigene Rechnung? Gibt es eine Preisliste des Labors?',
      },
      {
        leistung: 'Laborwert Vitamin\u00a0D',
        beschreibung: 'Bestimmung des Vitamin-D-Spiegels im Blut auf eigenen Wunsch.',
        goae: 'GOÄ\u00a04138',
        preis: 'ca.\u00a028–32\u00a0€, zuzüglich Blutentnahme und Beratung',
        hinweis: 'Kassenleistung nur bei medizinischem Anlass.',
        pruefen:
          'Preis von der Praxis bestätigen (Praxis oder Labor rechnet ab?). Vitamin\u00a0D steht als Beispiel; weitere Werte nur nach Bestätigung ergänzen.',
      },
      {
        leistung: 'Laborwert PSA',
        beschreibung: 'Bestimmung des prostataspezifischen Antigens (PSA) im Blut auf eigenen Wunsch.',
        goae: 'GOÄ\u00a03908.H3',
        preis: 'ca.\u00a017–20\u00a0€, zuzüglich Blutentnahme und Beratung',
        hinweis:
          'Als Früherkennung derzeit keine Kassenleistung. Die Kasse zahlt den Wert bei Krankheitsverdacht oder zur Verlaufskontrolle. Die Tastuntersuchung der Prostata ist für Männer ab 45\u00a0Jahren einmal im Jahr Kassenleistung.',
        pruefen:
          'Preis von der Praxis bestätigen (Praxis oder Labor rechnet ab?). Hinweistext nach Erscheinen des IQWiG-Abschlussberichts zum PSA-Screening (erwartet Ende November 2026) noch einmal gegenlesen.',
      },
    ],
  },
  {
    slug: 'naturheilkunde',
    titel: 'Naturheilkundliche Leistungen',
    einleitung:
      'Naturheilverfahren bieten wir als Ergänzung zur wissenschaftlich fundierten Medizin an. Ob ein Verfahren für Sie infrage kommt, besprechen wir im persönlichen Gespräch.',
    positionen: [
      {
        leistung: 'Naturheilkundliche Verfahren',
        beschreibung: 'Ergänzende Verfahren, deren Art und Umfang wir persönlich mit Ihnen abstimmen.',
        goae: 'GOÄ, Ziffern je nach Verfahren',
        preis: 'auf Anfrage',
        hinweis:
          'Wir beraten Sie persönlich. Ob die Kasse die Kosten trägt oder Sie selbst zahlen, klären wir vor Beginn. Die voraussichtlichen Kosten erhalten Sie vorab schriftlich.',
        pruefen:
          'Welche naturheilkundlichen Verfahren bietet die Praxis tatsächlich an? Welche davon sind Selbstzahlerleistungen, mit welchen GOÄ-Ziffern und Orientierungswerten? Bis zur Bestätigung stehen hier bewusst keine einzelnen Verfahren und keine Beträge.',
      },
    ],
  },
];

export const abrechnungshinweise: string[] = [
  'Wir rechnen Selbstzahlerleistungen nach der Gebührenordnung für Ärzte (GOÄ) ab. Die Gebühr ergibt sich aus der Punktzahl der Leistung, dem Punktwert von 5,82873\u00a0Cent und dem Steigerungsfaktor.',
  'Alle genannten Beträge sind unverbindliche Orientierungswerte für einen durchschnittlichen Aufwand. Der Rechnungsbetrag richtet sich nach den im Einzelfall erbrachten Leistungen und kann davon abweichen.',
  'Festpreise, Pauschalen und Rabatte sieht die GOÄ nicht vor.',
  'Vor jeder Selbstzahlerleistung erhalten Sie eine schriftliche Information über die voraussichtlichen Kosten. Wir erbringen die Leistung erst, wenn Sie schriftlich zugestimmt haben.',
  'Die Rechnung führt jede Leistung einzeln auf – mit Datum, GOÄ-Nummer, Bezeichnung, Betrag und Steigerungsfaktor.',
  'Laborwerte und Impfstoffe kommen hinzu, soweit sie nicht ausdrücklich genannt sind. Laborleistungen kann das beauftragte Labor gesondert in Rechnung stellen.',
  'Bei Beschwerden oder Krankheitsverdacht sind die medizinisch notwendigen Untersuchungen Kassenleistung. Dasselbe gilt für die gesetzlichen Früherkennungsuntersuchungen im vorgesehenen Alter und Abstand.',
  'Manche Krankenkassen erstatten einzelne Selbstzahlerleistungen freiwillig. Bitte fragen Sie vor dem Termin bei Ihrer Kasse nach.',
  'Grundlage ist die derzeit gültige GOÄ (Stand: November 2026). Ändert sich die Gebührenordnung, passen wir die Orientierungswerte an.',
];

/* SEO/GEO 25.11.2026: Beschreibung mit Ort; weiter ohne Beträge und ohne Preis-Hervorhebung (recherche/recht.md § 3) */
export const selbstzahlerSeo: Seo = {
  title: 'Selbstzahlerleistungen und IGeL in Hamburg-Fuhlsbüttel',
  description:
    'Atteste, Tauglichkeitsuntersuchungen und Vorsorge auf Wunsch: voraussichtliche Kosten nach GOÄ und Abrechnung in unserer Praxis in Hamburg-Fuhlsbüttel.',
};

export const selbstzahlerOffen: string[] = [
  'Alle Beträge sind Entwürfe: abgeleitet aus der GOÄ (einfacher Satz bis Regelhöchstsatz) und aus veröffentlichten Listen anderer Praxen, nicht aus Angaben der Praxis. Bitte jede Position bestätigen, anpassen oder streichen.',
  'Rechenweg der Spannen: Keine Spanne setzt einen Faktor über dem Regelhöchstsatz (2,3 / 1,8 / 1,15) voraus. Bei Attesten und Laborwerten reicht sie vom einfachen Satz bis zum Regelhöchstsatz, bei Untersuchungen vom kleinsten bis zum größten Umfang, jeweils zum Regelhöchstsatz. Die Rechenwerte stehen an den Positionen. Tauchtauglichkeit: Die Spanne ca.\u00a080–115\u00a0€ gilt ohne Lungenfunktion (Ruhe- oder Belastungs-EKG); mit Lungenfunktion wären es bis ca.\u00a0150\u00a0€. Die Lungenfunktion bietet die Praxis nicht an.',
  'Von der Schlussredaktion geänderte Entwurfswerte: kurze Bescheinigung (vorher ca.\u00a05–8\u00a0€, jetzt ca.\u00a03–6\u00a0€) und ausführliches Attest (vorher ca.\u00a018–27\u00a0€, jetzt ca.\u00a08–18\u00a0€) lagen über dem Regelhöchstsatz; Stellungnahme (vorher ca.\u00a030–40\u00a0€) beginnt jetzt beim einfachen Satz; Führerschein-Untersuchung (vorher ca.\u00a060–90\u00a0€) ist an die genannten Ziffern angepasst und nennt die Variante mit EKG getrennt. Rechnet die Praxis Atteste regelmäßig über dem Regelhöchstsatz ab, braucht sie dafür im Einzelfall eine schriftliche Begründung (§\u00a012 Abs.\u00a03 GOÄ) – dann die Spannen und den Erklärtext gemeinsam anpassen.',
  'Mit welchem Steigerungsfaktor rechnet die Praxis Selbstzahlerleistungen ab (2,3 / 1,8 / 1,15 oder niedriger)? Davon hängen alle Spannen ab.',
  'Welche der gelisteten Leistungen bietet die Praxis tatsächlich als Wunschleistung an? Zu bestätigen sind vor allem Belastungs-EKG, Ultraschall auf Wunsch (Bauch, Schilddrüse, Bauchschlagader), Hautkrebs-Screening mit Dermatoskopie und Laborwerte auf Wunsch.',
  'Umsatzsteuer: Leistungen ohne therapeutisches Ziel (Atteste, Tauglichkeitsuntersuchungen) können umsatzsteuerpflichtig sein. Greift die Kleinunternehmerregelung (§\u00a019 UStG)? Bitte mit dem Steuerberater klären. Fällt Umsatzsteuer an, müssen die Spannen als Gesamtpreise einschließlich Steuer angegeben werden, und eine vorhandene USt-IdNr. gehört ins Impressum. Auf der Seite steht dazu bewusst noch nichts.',
  'Rechtliche Prüfung: Ob eine Darstellung mit Spannen und GOÄ-Ziffern rechtssicher ist, ist durch keine Quelle bestätigt (LG Düsseldorf, 34\u00a0O\u00a044/18: auch ein Circa-Betrag kann wie ein Festpreis wirken). Empfehlung: Seite vor dem Livegang von der Ärztekammer Hamburg gegenlesen lassen (Rechtsabteilung bzw. GOÄ-Abteilung).',
  'Darstellung (für die Umsetzung): Die Seite nicht „Preisliste“ nennen, Beträge nicht hervorheben, keine Pakete, keine Rabatte, kein „nur“. Empfohlene Spalten: Leistung, Abrechnung (GOÄ-Ziffern), voraussichtliche Kosten.',
  'Labor: Rechnet die Praxis Wunsch-Laborwerte selbst ab, oder stellt das Labor eine eigene Rechnung? Welche Preise hat das Labor? Der Text ist so formuliert, dass beides stimmt.',
  'Tauchtauglichkeit: Orientierungswert ca.\u00a080–115\u00a0€ ohne Lungenfunktion (mit Lungenfunktion bis ca.\u00a0150\u00a0€). Die GTÜM-Empfehlungen sehen eine Lungenfunktionsprüfung vor, die Praxis bietet sie aber nicht an: Wird sie extern eingeholt, oder untersucht die Praxis nicht vollständig nach GTÜM-Standard? Wie läuft die Untersuchung in der Praxis ab? Soll nach Alter unterschieden werden (bis 39\u00a0Jahre / ab 40\u00a0Jahren mit Belastungs-EKG)?',
  'Führerschein Klassen C und D: Umfang der Untersuchung (EKG, Urin, Labor) bestätigen. Der Text geht davon aus, dass Sehtest und Leistungstests für die Klasse D nicht in der Praxis stattfinden.',
  'Hautkrebs-Screening: KV-Genehmigung vorhanden? Teilnahme an den Hamburger Sonderverträgen für Versicherte unter 35? Darf die Dermatoskopie privat berechnet werden (Klärung mit der KV Hamburg)?',
  'Reisemedizin: Ist die Praxis Gelbfieber-Impfstelle? Woher kommt der Impfstoff (Privatrezept für die Apotheke oder Vorrat der Praxis)?',
  'Naturheilkunde: Welche Verfahren bietet die Praxis an, welche davon als Selbstzahlerleistung, mit welchen Ziffern und Orientierungswerten? Bis dahin steht nur „auf Anfrage“.',
  'Ablauf: Gibt es ein Formular für die schriftliche Kosteninformation und die Vereinbarung? Welche Zahlungsarten sind möglich? Wer erhält die Rechnung bei Untersuchungen auf Wunsch des Arbeitgebers?',
  'Bewusst nicht aufgenommen, bei Bedarf ergänzen: Sporttauglichkeit mit Belastungs-EKG, Ultraschall der Halsgefäße, weitere Laborwerte (z.\u00a0B. Vitamin\u00a0B12, TSH, HbA1c), Jugenduntersuchung J2. Die Lungenfunktion ist gestrichen und wird nicht genannt.',
  'Pflege: Es gilt weiter die bisherige GOÄ (Punktwert 5,82873\u00a0Cent). Tritt eine neue GOÄ in Kraft (ein Start zum 1.\u00a0Januar 2028 gilt als erreichbar, ein fester Termin steht nicht fest), müssen alle Positionen neu berechnet werden. Die Stand-Angabe in den Abrechnungshinweisen dann aktualisieren.',
  'Pflege: Der Gemeinsame Bundesausschuss überprüft Check-up und Hautkrebs-Screening bis Ende 2027. Die Ansprüche gelten bis dahin unverändert; Hinweise zu Altersgrenzen und Abständen danach prüfen.',
  'Datenqualität: Die Vergleichswerte aus fremden Praxislisten wurden automatisiert ausgelesen. Sie dienen nur der Einordnung und sollten nicht zitiert werden.',
];
