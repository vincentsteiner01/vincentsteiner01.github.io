/**
 * Zentrale Praxisdaten. Alles, was an mehreren Stellen der Website vorkommt
 * (Name, Adresse, Telefon, Sprechzeiten, Links), wird nur hier gepflegt.
 *
 * `pruefen` markiert Angaben, die aus öffentlichen Quellen stammen oder
 * Annahmen sind und von der Praxis noch bestätigt werden müssen. Solange
 * ENTWURF = true ist, zeigt die Website an diesen Stellen eine dezente
 * Markierung. Vor dem Livegang: Angaben bestätigen, `pruefen` entfernen und
 * ENTWURF auf false setzen.
 */
export const ENTWURF = true;

/**
 * Darstellung – was Besucherinnen und Besucher sehen (auch im Entwurf). Seit dem
 * Kundenfeedback vom 25.11.2026 alles aus, damit die Seite „wie fertig“ wirkt:
 *   PRUEFHINWEISE  gepunktete Marken „noch zu bestätigen“, Entwurfshinweise (Selbstzahler,
 *                  Rechtstexte) und die ==OFFEN==-Markierungen in Impressum/Datenschutz.
 *                  Die offenen Punkte stehen weiter in OFFENE-PUNKTE.md und im Quelltext;
 *                  der Live-Build bricht bei offenen ==OFFEN==-Stellen trotzdem ab.
 *   BILDMARKEN     Marke „Symbolbild“ auf den Stockfotos (im Alternativtext bleibt „Symbolbild:“)
 *   BROTKRUMEN     Brotkrumen-Navigation („Startseite › …“) im Seitenkopf
 *   DACHZEILEN     kleine Zeilen in Versalien über den Überschriften
 * Wirkung: Basis.astro setzt Klassen am <html> (ohne-…), basis.css blendet aus;
 * Pruefen, Rechtstext und SeitenKopf rendern das Ausgeblendete gar nicht erst.
 */
export const PRUEFHINWEISE = false;
export const BILDMARKEN = false;
export const BROTKRUMEN = false;
export const DACHZEILEN = false;

export interface Zeitblock {
  von: string;
  bis: string;
  hinweis?: string;
}

export interface Sprechtag {
  tag: 'Montag' | 'Dienstag' | 'Mittwoch' | 'Donnerstag' | 'Freitag' | 'Samstag' | 'Sonntag';
  kurz: 'Mo' | 'Di' | 'Mi' | 'Do' | 'Fr' | 'Sa' | 'So';
  /** Wochentag wie in JavaScript: 0 = Sonntag … 6 = Samstag */
  wochentag: number;
  bloecke: Zeitblock[];
}

export interface Aerztin {
  slug: string;
  name: string;
  rolle: string;
  facharzt: string;
  zusatz: string[];
  sprachen: string[];
  schwerpunkte: string[];
  vita: string[];
  pruefen?: string;
}

export interface Teammitglied {
  name: string;
  rolle: string;
  pruefen?: string;
}

/** Wann die Google-Karte im Lageplan lädt – siehe praxis.karten.laden */
export type KartenLaden = 'einwilligung' | 'klick';

const DOMAIN = 'hausarztpraxis-fuhlsbuettel.de';

export const praxis = {
  name: 'Internistische Hausarztpraxis Fuhlsbüttel',
  nameZeile1: 'Internistische Hausarztpraxis',
  nameZeile2: 'Fuhlsbüttel',
  kurzname: 'Hausarztpraxis Fuhlsbüttel',
  leitsatz: 'Ihre Begleitung für Gesundheit und Wohlbefinden',
  url: `https://www.${DOMAIN}`,

  adresse: {
    strasse: 'Heschredder 71',
    plz: '22335',
    ort: 'Hamburg',
    stadtteil: 'Fuhlsbüttel',
    bezirk: 'Hamburg-Nord',
  },
  geo: { lat: 53.62964, lng: 10.01819 },

  telefon: { anzeige: '040 50 47 50', href: 'tel:+4940504750' },
  fax: { anzeige: '040 50 38 20' },
  email: {
    allgemein: `info@${DOMAIN}`,
    /** Postfach für Rezepte, Überweisungen und Befunde. Muss bei Strato existieren. */
    rezepte: `rezepte@${DOMAIN}`,
    pruefenRezepte: 'Postfach rezepte@ bei Strato anlegen bzw. bestätigen.',
  },

  /**
   * Online-Terminbuchung über T2Med (PatMed-Terminservice). Die Praxis kopiert
   * die Adresse aus T2Med: Terminkalender › Einstellungen › Online-Terminbuchung.
   * Format: https://www.termin-patmed.de/p/<profilpfad>
   * Solange das Feld leer ist, führen alle Termin-Buttons zur telefonischen
   * Terminvereinbarung.
   */
  terminUrl: '',

  /** Nutzt die Praxis die PatMed-App (Rezepte und Dokumente per App)? Erst nach Bestätigung auf true setzen. */
  patmedAktiv: false,

  karten: {
    /** Google-Eintrag der Praxis (Link der Agentur vom 25.11.2026) – „In Google Maps ansehen“ und strukturierte Daten (hasMap) */
    google: 'https://share.google/drezyKklYT9xiomem',
    route: 'https://www.google.com/maps/dir/?api=1&destination=Heschredder+71%2C+22335+Hamburg',
    /** Eingebettete Google-Karte im Lageplan – lädt nie ohne Einwilligung (siehe `laden`) */
    einbettung: 'https://www.google.com/maps?q=Heschredder+71,+22335+Hamburg&z=16&hl=de&output=embed',
    /**
     * Wann die Google-Karte lädt (seit 25.11.2026; vorher lud sie ohne Einwilligung sofort):
     *   'einwilligung'  kleines Banner auf allen Seiten („Ablehnen“ / „Erlauben“, Baustein Einwilligung).
     *                   Nach „Erlauben“ lädt die Karte auf Start- und Kontaktseite von selbst; die
     *                   Entscheidung liegt 12 Monate im Browser (localStorage „hausarzt-einwilligung“)
     *                   und lässt sich über „Datenschutz-Einstellungen“ in der Fußzeile ändern.
     *                   Ohne Einwilligung bleibt die Zwei-Klick-Lösung (Lageskizze mit „Karte laden“).
     *   'klick'         nur die Zwei-Klick-Lösung: kein Banner, kein Knopf in der Fußzeile, nichts im
     *                   Browser gespeichert.
     * Die Datenschutzerklärung beschreibt 'einwilligung' und folgt dem Schalter nicht automatisch:
     * Bei 'klick' den Abschnitt „Karte und Link zum Kartendienst“ anpassen (Banner, Speicherung und
     * den Link „Datenschutz-Einstellungen öffnen“ streichen – sonst meldet pruefe-build einen Anker).
     */
    laden: 'einwilligung' as KartenLaden,
    osm: 'https://www.openstreetmap.org/?mlat=53.62964&mlon=10.01819#map=17/53.62964/10.01819',
  },

  notfall: {
    rettungsdienst: { nummer: '112', href: 'tel:112' },
    bereitschaft: { nummer: '116 117', href: 'tel:116117', name: 'Arztruf Hamburg' },
  },
} as const;

/** Sprechzeiten: häufigste Angabe der öffentlichen Verzeichnisse – von der Praxis zu bestätigen. */
export const sprechzeiten: Sprechtag[] = [
  { tag: 'Montag', kurz: 'Mo', wochentag: 1, bloecke: [{ von: '9:00', bis: '11:30' }, { von: '16:00', bis: '18:00' }] },
  { tag: 'Dienstag', kurz: 'Di', wochentag: 2, bloecke: [{ von: '9:00', bis: '11:30' }, { von: '16:00', bis: '18:00' }] },
  { tag: 'Mittwoch', kurz: 'Mi', wochentag: 3, bloecke: [{ von: '9:00', bis: '11:30' }] },
  { tag: 'Donnerstag', kurz: 'Do', wochentag: 4, bloecke: [{ von: '9:00', bis: '11:30' }, { von: '16:00', bis: '18:00' }] },
  { tag: 'Freitag', kurz: 'Fr', wochentag: 5, bloecke: [{ von: '9:00', bis: '11:30' }] },
];

/**
 * Schließzeiten (Urlaub, Feiertage, Fortbildung). An diesen Tagen zeigt die
 * Website „Heute geschlossen“ und den Vertretungshinweis.
 * Datumsformat: JJJJ-MM-TT, `bis` einschließlich.
 */
export interface Schliesszeit {
  von: string;
  bis: string;
  grund: string;
  vertretung?: string;
}

export const schliesszeiten: Schliesszeit[] = [
  { von: '2026-12-24', bis: '2026-12-26', grund: 'Weihnachten' },
  { von: '2026-12-31', bis: '2027-01-01', grund: 'Jahreswechsel' },
];

/** Zeiten der Akutsprechstunde – nur hier pflegen (auch Faktenliste auf /leistungen/akut/). */
const akutZeiten = 'Montag bis Freitag von 11:00 bis 11:30 Uhr';

export const sprechzeitenHinweise = {
  zusatz: 'Weitere Termine nach Vereinbarung.',
  akut: {
    titel: 'Akutsprechstunde',
    zeiten: akutZeiten,
    text: `${akutZeiten} – bitte melden Sie sich vorher telefonisch an.`,
    pruefen: 'Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Uhrzeit und Ablauf bestätigen.',
  },
  pruefen:
    'Sprechzeiten bestätigen: Öffentliche Verzeichnisse nennen unterschiedliche Stände. Gilt die Mittwochsregel (privatärztliche Termine, Hausbesuche) und die Impfsprechstunde am Donnerstag noch?',
};

export const aerztinnen: Aerztin[] = [
  {
    slug: 'knoeppel-frenz',
    name: 'Dr. med. Annett Knöppel-Frenz',
    rolle: 'Praxisinhaberin',
    facharzt: 'Fachärztin für Innere Medizin',
    zusatz: ['Naturheilverfahren'],
    sprachen: ['Deutsch'],
    schwerpunkte: ['Hausärztliche Versorgung', 'Vorsorge und Früherkennung', 'Naturheilkundliche Begleitung'],
    vita: [],
    pruefen: 'Rolle, Schwerpunkte und kurzer Werdegang (3–5 Stationen) fehlen noch.',
  },
  {
    slug: 'schmidt',
    name: 'Dr. med. Lisa Schmidt',
    rolle: 'Fachärztin',
    facharzt: 'Fachärztin für Innere Medizin',
    zusatz: ['Notfallmedizin'],
    sprachen: ['Deutsch', 'Englisch'],
    schwerpunkte: ['Hausärztliche Versorgung', 'Chronische Erkrankungen', 'Ultraschalldiagnostik'],
    vita: [],
    pruefen:
      'Name und Qualifikation stammen aus der Arztsuche der KV Hamburg. Bitte bestätigen, ebenso Rolle (angestellt oder Partnerin), Schwerpunkte und Werdegang.',
  },
];

export const team: Teammitglied[] = [
  { name: 'Name folgt', rolle: 'Medizinische Fachangestellte', pruefen: 'Namen und Aufgaben der vier Mitarbeitenden fehlen noch.' },
  { name: 'Name folgt', rolle: 'Medizinische Fachangestellte' },
  { name: 'Name folgt', rolle: 'Medizinische Fachangestellte' },
  { name: 'Name folgt', rolle: 'Medizinische Fachangestellte' },
];

export const anfahrt = {
  oepnv: [
    { titel: 'U-Bahn', text: 'U1 bis Fuhlsbüttel, von dort etwa 10 Minuten zu Fuß.' },
    { titel: 'S-Bahn', text: 'S1 bis Hamburg Airport, von dort etwa 20 Minuten zu Fuß.' },
    { titel: 'Bus', text: 'Haltestellen in der Nähe: Fehrsweg (etwa 5 Minuten zu Fuß) und Ratsmühlendamm (etwa 6 Minuten zu Fuß).' },
  ],
  pruefenOepnv: 'Wege aus Kartendaten berechnet. Buslinien und Gehzeiten bitte prüfen.',
  parken: 'Parkmöglichkeiten finden Sie in den umliegenden Wohnstraßen.',
  pruefenParken: 'Gibt es eigene oder reservierte Parkplätze für Patientinnen und Patienten?',
  zugang: '',
  pruefenZugang: 'Angaben zur Barrierefreiheit fehlen: Etage, Stufen, Aufzug, Türbreite, WC.',
  orientierung: 'Die Praxis liegt an der Ecke Heschredder/Etzestraße, wenige Gehminuten vom Erdkampsweg.',
};

export const navigation = [
  { titel: 'Praxis', href: '/praxis/' },
  { titel: 'Leistungen', href: '/leistungen/' },
  { titel: 'Selbstzahler', href: '/selbstzahler/' },
  { titel: 'Service', href: '/service/' },
  { titel: 'Fragen', href: '/faq/' },
  { titel: 'Kontakt', href: '/kontakt/' },
] as const;

/** Ziel und Beschriftung der Termin-Buttons – abhängig davon, ob die Online-Buchung schon eingerichtet ist. */
export const termin = praxis.terminUrl
  ? { href: praxis.terminUrl as string, label: 'Termin online buchen', kurz: 'Termin buchen', extern: true }
  : { href: '/kontakt/#termin', label: 'Termin vereinbaren', kurz: 'Termin', extern: false };
