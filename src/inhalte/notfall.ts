import type { NotfallInfo } from './typen';

/**
 * Notfall- und Bereitschaftsinformationen.
 *
 * Stand aller Nummern, Adressen und Zeiten: 16.11.2026, geprüft an den
 * offiziellen Quellen (siehe `quelle` an den Einträgen und `offen`).
 * - 112 / 116 117 / Arztruf Hamburg: kvhh.net und 116117.de
 * - Notfallpraxen: Live-Daten der Notfallpraxis-Suche des Arztruf Hamburg,
 *   in der Schlussredaktion zusätzlich mit der Übersicht auf kvhh.net abgeglichen
 * - Giftnotruf: giz-nord.de
 * - Apotheken-Notdienst: aponet.de; Telefonseelsorge: telefonseelsorge.de
 *
 * Das Feld `nummer` enthält bewusst normale Leerzeichen (wie in praxis.ts),
 * damit sich daraus ohne Sonderfälle ein tel:-Link bilden lässt. Im Fließtext
 * stehen geschützte Leerzeichen.
 */
export const notfall: NotfallInfo = {
  kurz: 'Notfall: 112 – außerhalb der Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117.',

  /* Notfallband (Startseite unter der PraxisTafel, FAQ, Service, Akutsprechstunde): kurz, aber
     vollständig – Herzinfarkt (Brustschmerz, Druck), Atemnot, Schlaganfall (Lähmung, Sprache,
     Sehen), Bewusstlosigkeit, Blutung und schwere Verletzung. Nicht aus `beispiele` kürzen. */
  band: {
    text: 'Bei Brustschmerzen oder Druck auf der Brust, akuter Atemnot, plötzlicher Lähmung, Sprach- oder Sehstörung, Bewusstlosigkeit, starker Blutung oder schwerer Verletzung wählen Sie bitte sofort die 112.',
    pruefen:
      'Notfalltext ärztlich freigeben: Er nennt die Leitsymptome für den Notruf 112 (Brustschmerz oder Druck auf der Brust, akute Atemnot, plötzliche Lähmung, Sprach- oder Sehstörung, Bewusstlosigkeit, starke Blutung oder schwere Verletzung) und steht im Notfallband auf Startseite, FAQ, Service und der Seite „Akutsprechstunde und Notfall“. Dieselbe Aufzählung steht in der FAQ „Was tue ich in einem Notfall?“ und im Abschnitt „Notfall“ der Akut-Seite.',
  },

  lebensgefahr: {
    titel: 'Lebensgefahr: sofort die 112',
    text: 'Bei lebensbedrohlichen Beschwerden wählen Sie bitte sofort den Notruf 112. Warten Sie nicht ab und kommen Sie in diesem Fall nicht erst in die Praxis.',
    beispiele: [
      'Brustschmerzen oder Druck auf der Brust',
      'akute Atemnot',
      'plötzliche Lähmungen, Sprach- oder Sehstörungen',
      'Bewusstlosigkeit oder starke Benommenheit',
      'starke Blutungen, die sich nicht stillen lassen',
      'schwere Verletzungen',
      'Krampfanfälle, die nicht aufhören',
    ],
  },

  // Quellen: https://www.kvhh.net/de/patienten/arztruf-hamburg.html
  //          https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php
  //          https://www.116117.de/de/patienten-navi.php
  bereitschaft: {
    titel: 'Praxis geschlossen: Arztruf Hamburg 116\u00a0117',
    text: [
      'Sie brauchen außerhalb unserer Sprechzeiten ärztliche Hilfe, und es ist nicht lebensbedrohlich? Dann wählen Sie die 116\u00a0117. Der Arztruf Hamburg ist rund um die Uhr erreichbar – kostenfrei und ohne Vorwahl, aus dem Festnetz und vom Handy.',
      'Am Telefon schildern Sie Ihre Beschwerden. Je nach Bedarf werden Sie telefonisch ärztlich beraten, eine Ärztin oder ein Arzt kommt zu Ihnen nach Hause, oder Sie werden an eine Notfallpraxis verwiesen. Wenn nötig, leitet der Arztruf Sie an den Rettungsdienst weiter.',
      'Unter 116117.de können Sie Ihre Beschwerden auch online einschätzen lassen. Eine Diagnose erhalten Sie dort nicht, aber eine Empfehlung, wohin Sie sich wenden können.',
      'Die Öffnungszeiten der Notfallpraxen können sich ändern, auch für einzelne Tage. Unsere Angaben haben wir im November 2026 geprüft. Aktuelle Zeiten nennt Ihnen der Arztruf unter 116\u00a0117 oder die Notfallpraxis-Suche auf arztruf-hamburg.de.',
    ],
  },

  notfallpraxen: [
    {
      name: 'Anlaufpraxis an der Asklepios Klinik Nord – Heidberg',
      adresse: 'Tangstedter Landstraße 400, 22417 Hamburg',
      zeiten: 'Montag, Dienstag, Donnerstag 19–22\u00a0Uhr; Mittwoch, Freitag 17–22\u00a0Uhr; Samstag, Sonntag und an Feiertagen 10–22\u00a0Uhr',
      text: 'Die Anlaufpraxis liegt auf dem Gelände der Klinik, nördlich von Fuhlsbüttel. Sie wird von der Kassenärztlichen Vereinigung Schleswig-Holstein betrieben.',
      quelle: 'https://arztruf-hamburg.de/de/notfallpraxis-suche.html',
      pruefen: 'Zeiten vor Livegang erneut prüfen (Stand: 16.11.2026).',
    },
    {
      name: 'Notfallpraxis am UKE',
      adresse: 'Martinistraße 52, 20246 Hamburg',
      zeiten: 'Montag bis Donnerstag 18–24\u00a0Uhr; Freitag 17–24\u00a0Uhr; Samstag, Sonntag und an Feiertagen 8–24\u00a0Uhr',
      text: 'Notfallpraxis der Kassenärztlichen Vereinigung Hamburg am Universitätsklinikum Hamburg-Eppendorf.',
      quelle: 'https://arztruf-hamburg.de/de/notfallpraxis-suche.html',
      pruefen: 'Zeiten vor Livegang erneut prüfen (Stand: 16.11.2026).',
    },
    {
      name: 'Notfallpraxis am Bundeswehrkrankenhaus',
      adresse: 'Lesserstraße 180, 22049 Hamburg',
      zeiten: 'Montag, Dienstag, Donnerstag, Freitag 18–24\u00a0Uhr; Mittwoch 13–24\u00a0Uhr; Samstag, Sonntag und an Feiertagen 8–24\u00a0Uhr',
      text: 'Notfallpraxis der Kassenärztlichen Vereinigung Hamburg am Bundeswehrkrankenhaus.',
      quelle: 'https://arztruf-hamburg.de/de/notfallpraxis-suche.html',
      pruefen: 'Zeiten vor Livegang erneut prüfen (Stand: 16.11.2026).',
    },
  ],

  weitere: [
    {
      name: 'Giftinformationszentrum-Nord',
      nummer: '0551 19240',
      zeiten: 'rund um die Uhr',
      text: 'Beratung bei Vergiftungen und bei Verdacht auf eine Vergiftung. Halten Sie wenn möglich die Verpackung des Mittels bereit. Bei Bewusstlosigkeit, Atemnot oder Krampfanfällen wählen Sie sofort die 112.',
      quelle: 'https://www.giz-nord.de/',
    },
    {
      name: 'Apotheken-Notdienst',
      nummer: '0800 00 22 8 33',
      text: 'Welche Apotheke in Ihrer Nähe Notdienst hat, erfahren Sie unter dieser Nummer kostenlos aus dem Festnetz. Vom Handy wählen Sie die 22\u00a08\u00a033 (69\u00a0Cent pro Minute). Online finden Sie die Notdienst-Apotheken unter aponet.de.',
      quelle: 'https://www.aponet.de/artikel/apotheken-rund-um-die-uhr-im-notdienst-18271',
    },
    {
      name: 'Telefonseelsorge',
      nummer: '0800 111 0 111',
      zeiten: 'Tag und Nacht',
      text: 'Bei seelischen Krisen und Sorgen – kostenfrei und anonym. Weitere Nummern sind 0800\u00a0111\u00a00\u00a0222 und 116\u00a0123. Über telefonseelsorge.de erreichen Sie die Beratung auch per Chat und E-Mail. Bei akuter Gefahr für Sie oder andere wählen Sie die 112.',
      quelle: 'https://www.telefonseelsorge.de/',
    },
    {
      name: 'Kinderärztlicher Notfalldienst an der Asklepios Klinik Nord – Heidberg',
      adresse: 'Tangstedter Landstraße 400, 22417 Hamburg',
      zeiten: 'Samstag, Sonntag und an Feiertagen 10–18\u00a0Uhr',
      text: 'Für kranke Kinder am Wochenende und an Feiertagen. Montags bis freitags haben abends die kinderärztlichen Notfallpraxen am Altonaer Kinderkrankenhaus und am Kinderkrankenhaus Wilhelmstift geöffnet. Im Zweifel berät Sie der Arztruf unter 116\u00a0117.',
      quelle: 'https://arztruf-hamburg.de/de/notfallpraxis-suche.html',
      pruefen: 'Zeiten vor Livegang erneut prüfen (Stand: 16.11.2026). Soll dieser Hinweis für Eltern auf der Website stehen?',
    },
    {
      name: 'Arztruf Hamburg für gehörlose Menschen',
      zeiten: 'rund um die Uhr',
      text: 'Gehörlose und hörgeschädigte Menschen erreichen den Arztruf Hamburg per Fax unter 040\u00a022\u00a0802-400.',
      quelle: 'https://www.kvhh.net/de/patienten/arztruf-hamburg.html',
    },
  ],

  hinweisOnline: 'Formulare und E-Mails lesen wir nur während unserer Sprechzeiten. Für akute Beschwerden und Notfälle sind sie nicht geeignet.',

  offen: [
    'Alle Zeiten der Notfallpraxen stammen aus der Notfallpraxis-Suche des Arztruf Hamburg (https://arztruf-hamburg.de/de/notfallpraxis-suche.html, abgerufen am 16.11.2026). Vor dem Livegang und danach regelmäßig prüfen – die Kassenärztliche Vereinigung ändert Zeiten auch für einzelne Tage.',
    'Im Text zum Bereitschaftsdienst steht „im November 2026 geprüft“. Diese Angabe bei jeder Prüfung der Zeiten aktualisieren.',
    'Quellen zum Bereitschaftsdienst (abgerufen am 16.11.2026): https://www.kvhh.net/de/patienten/arztruf-hamburg.html, https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php und https://www.116117.de/de/patienten-navi.php.',
    'Die Anlaufpraxis in Heidberg wird von der Kassenärztlichen Vereinigung Schleswig-Holstein betrieben. Die Zeiten stammen aus der Hamburger Suche und stimmen mit der Übersicht der Kassenärztlichen Vereinigung Hamburg überein (https://www.kvhh.net/de/patienten/arztruf-hamburg.html, abgerufen am 16.11.2026). Bei der Kassenärztlichen Vereinigung Schleswig-Holstein selbst wurden sie nicht gegengeprüft.',
    'Schlussredaktion am 16.11.2026: Zeiten und Adressen der drei Notfallpraxen und des kinderärztlichen Notfalldienstes zusätzlich mit der Übersicht auf kvhh.net abgeglichen (dort Seitenstand 12.03.2024, Angaben identisch). Nummern von Giftinformationszentrum-Nord, Apotheken-Notdienst und Telefonseelsorge an den eingetragenen Quellen bestätigt.',
    'Heidberg, UKE und Bundeswehrkrankenhaus liegen jeweils rund 5\u00a0km Luftlinie von der Praxis entfernt. Deshalb wird keine der drei als „nächste Notfallpraxis“ bezeichnet. Soll die Praxis eine davon bevorzugt nennen?',
    'Kinderärztlicher Notfalldienst: Soll der Hinweis auf der Website stehen? Behandelt die Praxis Kinder und Jugendliche über die Jugendvorsorge hinaus?',
    'Gibt es eine Ansage auf dem Anrufbeantworter, die außerhalb der Sprechzeiten auf 116\u00a0117 und 112 hinweist? Wortlaut dann an die Website angleichen.',
  ],
};
