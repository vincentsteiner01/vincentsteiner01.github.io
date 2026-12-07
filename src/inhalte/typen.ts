/**
 * Datentypen für alle redaktionellen Inhalte der Website.
 *
 * Grundregeln für Inhalte:
 * - Texte sind reiner Text (kein HTML, kein Markdown). Absätze = Einträge im Array.
 * - Deutsche Typografie direkt im Text: „Anführungszeichen“, Gedankenstrich –,
 *   Zeitspannen mit Halbgeviertstrich (9:00–11:30 Uhr), geschütztes Leerzeichen
 *   als   (z. B. 'Dr. med.', '35 Jahren', '§ 12').
 * - `pruefen` und `offen` werden nur im Entwurfsmodus angezeigt bzw. gar nicht
 *   veröffentlicht. Dort steht, was die Praxis noch bestätigen muss.
 */

export type Kosten = 'kasse' | 'selbstzahler' | 'beides';

export interface Fakt {
  /** z. B. „Für wen“, „Wie oft“, „Dauer“, „Vorbereitung“ */
  label: string;
  wert: string;
  /** Von der Praxis zu bestätigen (nur im Entwurfsmodus sichtbar, als Marke neben dem Wert) */
  pruefen?: string;
}

export interface Leistung {
  /** Anker auf der Bereichsseite, nur a–z, 0–9 und Bindestrich */
  slug: string;
  titel: string;
  /** Ein Satz für Karten und Übersichten, höchstens 140 Zeichen */
  kurz: string;
  /** 1–3 Absätze, patientenverständlich, Sie-Form, keine Heilversprechen */
  text: string[];
  fakten?: Fakt[];
  /** Entfällt bei reinen Informationsabschnitten (z. B. Notfallnummern) – dann keine Kosten-Kennzeichnung */
  kosten?: Kosten;
  /** z. B. „Kassenleistung ab 35 Jahren alle drei Jahre“ */
  kostenHinweis?: string;
  /** Verweis unter der Leistung, z. B. { href: '/kontakt/#termin', label: 'Zu Telefon und Sprechzeiten' } */
  link?: { href: string; label: string };
  /** Von der Praxis zu bestätigen (nur im Entwurfsmodus sichtbar) */
  pruefen?: string;
}

export interface FrageAntwort {
  frage: string;
  /** 1–3 Absätze */
  antwort: string[];
  /**
   * Zusätzliche Absätze, die nur erscheinen, wenn die Online-Terminbuchung eingerichtet ist
   * (praxis.terminUrl gesetzt). Sie stehen nach der Antwort. Ausgewertet auf /faq/.
   */
  online?: string[];
  /** Optionaler Verweis, z. B. { label: 'Zum Rezeptformular', href: '/service/#anfrage' } */
  link?: { label: string; href: string };
  /** true = erscheint zusätzlich im FAQ-Ausschnitt auf der Startseite (insgesamt 5–6 Fragen) */
  startseite?: boolean;
  pruefen?: string;
}

export interface Leistungsbereich {
  slug: 'vorsorge' | 'diagnostik' | 'behandlung' | 'impfungen-reise' | 'eignung-atteste' | 'akut';
  /** „01“ bis „06“ */
  nummer: string;
  titel: string;
  /** Kurzer Untertitel, höchstens 60 Zeichen */
  claim: string;
  /** Teaser für die Übersicht, höchstens 180 Zeichen */
  teaser: string;
  /** 3–5 Stichworte für die Karte auf der Startseite */
  stichworte: string[];
  /** 1–2 Absätze Einleitung auf der Bereichsseite */
  einleitung: string[];
  leistungen: Leistung[];
  /** Optional: „So bereiten Sie sich vor“ */
  vorbereitung?: string[];
  fragen?: FrageAntwort[];
  seo: { title: string; description: string };
  /** Offene Punkte für die Praxis – werden nicht veröffentlicht */
  offen: string[];
}

export interface FaqGruppe {
  slug: string;
  titel: string;
  fragen: FrageAntwort[];
}

export interface Preisposition {
  leistung: string;
  /** Ein Satz: Was ist das, für wen? */
  beschreibung?: string;
  /** GOÄ-Ziffern zur Orientierung, z. B. „GOÄ 1, 8, 651“ */
  goae?: string;
  /** Orientierungspreis, immer als Spanne oder mit „ca.“/„ab“, z. B. „ca. 60–90 €“ */
  preis: string;
  /** z. B. „Kassenleistung im Rahmen der Früherkennung ab 35 Jahren“ */
  hinweis?: string;
  pruefen?: string;
}

export interface Preisgruppe {
  slug: string;
  titel: string;
  einleitung?: string;
  positionen: Preisposition[];
}

export interface Textblock {
  titel: string;
  text: string[];
  pruefen?: string;
}

export interface Seo {
  /**
   * Höchstens 60 Zeichen so, wie die Seite ihn ausgibt (bewusste Ausnahme: /leistungen/eignung-atteste/ mit 61).
   * Ohne „Fuhlsbüttel“ im Titel hängt Basis „ | Hausarztpraxis Fuhlsbüttel“ (29 Zeichen) an – dann höchstens
   * 31 Zeichen. pruefe-build meldet erst ab 65.
   */
  title: string;
  /** 120–155 Zeichen */
  description: string;
}

export interface Kopf {
  /** Kurze Zeile über der Überschrift, höchstens 40 Zeichen */
  dachzeile: string;
  titel: string;
  text: string;
}

/** Kopf und SEO der Leistungsübersicht /leistungen/ */
export interface LeistungenUebersicht {
  kopf: Kopf & {
    /** kursive Zeile unter der H1 (das Praxismotto) */
    untertitel: string;
  };
  seo: Seo;
}

export interface StartseiteTexte {
  /** Ohne Dachzeile: unter den Knöpfen stehen stattdessen die Sprechzeiten (aus src/data/praxis.ts) */
  hero: { titel: string; text: string };
  leistungen: Kopf;
  /**
   * „Zwei Hälften, ein Blatt“: bildschirmbreiter Split, links Innere Medizin, rechts Naturheilkunde,
   * das Ginkgoblatt sitzt genau auf der Mittellinie (ohne Satz darunter, seit dem 25.11.2026).
   */
  haltung: Kopf & {
    haelften: [{ titel: string; text: string }, { titel: string; text: string }];
  };
  team: Kopf & { absaetze: string[] };
  service: Kopf & {
    karten: { titel: string; text: string }[];
  };
  selbstzahler: { titel: string; text: string };
  faq: Kopf;
  kontakt: Kopf;
  seo: Seo;
  offen: string[];
}

export interface PraxisTexte {
  kopf: Kopf;
  haltung: Textblock[];
  innereMedizin: Textblock;
  naturheilkunde: Textblock;
  werte: { titel: string; text: string }[];
  teamEinleitung: string[];
  seo: Seo;
  offen: string[];
}

export interface Stelle {
  titel: string;
  umfang: string;
  text: string[];
  aufgaben: string[];
  profil: string[];
  pruefen?: string;
}

export interface KarriereTexte {
  kopf: Kopf;
  einleitung: string[];
  /** Kopf des Stellenabschnitts (Überschrift h2) */
  stellenKopf: { dachzeile: string; titel: string };
  stellen: Stelle[];
  vorteile: { titel: string; text: string }[];
  bewerbung: Textblock;
  seo: Seo;
  offen: string[];
}

export interface Abschnitt {
  titel: string;
  text: string[];
  /** kurze Hinweise als Liste */
  hinweise?: string[];
  /** nummerierte Schritte */
  schritte?: string[];
  /**
   * Nur für die Online-Terminbuchung: erscheint ausschließlich, wenn praxis.terminUrl gesetzt ist.
   * `text` folgt auf die Absätze, `hinweise` auf die Hinweise, `schritte` ist die Buchungsanleitung.
   */
  online?: { text?: string[]; hinweise?: string[]; schritte?: string[] };
  pruefen?: string;
}

export interface Formularfeld {
  label: string;
  hilfe?: string;
  platzhalter?: string;
}

export interface ServiceTexte {
  kopf: Kopf;
  termin: Abschnitt;
  rezept: Abschnitt;
  ueberweisung: Abschnitt;
  befunde: Abschnitt;
  email: Abschnitt;
  /** Wird nur angezeigt, wenn die Praxis die PatMed-App nutzt */
  patmed: Abschnitt;
  krankschreibung: Abschnitt;
  formular: {
    titel: string;
    einleitung: string;
    hinweisNotfall: string;
    hinweisDatenschutz: string;
    /** Text neben der Pflicht-Checkbox (Kenntnisnahme der Datenschutzhinweise, keine Einwilligung) */
    checkbox: string;
    senden: string;
    /** `beschreibung`: Meta-Beschreibung der Danke-Seite (70–165 Zeichen) */
    erfolg: { titel: string; text: string; beschreibung: string };
    /**
     * `text` erscheint auch im Formular (mit JavaScript, z. B. bei Verbindungsfehlern) – deshalb neutral.
     * `beschreibung`: Meta-Beschreibung der Fehlerseite (70–165 Zeichen).
     * `zurueck`: nur auf der Fehlerseite (ohne JavaScript) – Hinweis zur Zurück-Taste des Browsers.
     */
    fehler: { titel: string; text: string; beschreibung: string; zurueck: string };
    /** Schlüssel exakt: anliegen, vorname, nachname, geburtsdatum, telefon, email, versicherung, medikamente, fachrichtung, nachricht, dateien */
    felder: Record<string, Formularfeld>;
    /** Beschriftungen der vier Anliegen: rezept, ueberweisung, befund, sonstiges */
    anliegen: Record<string, { label: string; text: string }>;
  };
  seo: Seo;
  offen: string[];
}

export interface KontaktTexte {
  kopf: Kopf;
  termin: Abschnitt;
  erreichbarkeit: Abschnitt;
  anfahrt: Abschnitt;
  neupatienten: Abschnitt;
  seo: Seo;
  offen: string[];
}

export interface Anlaufstelle {
  name: string;
  /** Telefonnummer in lesbarer Form, falls vorhanden */
  nummer?: string;
  adresse?: string;
  zeiten?: string;
  text: string;
  /** Offizielle Quelle (URL), nur für die interne Prüfung */
  quelle?: string;
  pruefen?: string;
}

export interface NotfallInfo {
  /** Ein Satz für die schmale Hinweisleiste */
  kurz: string;
  /**
   * Standardtext des Notfallbands (Baustein Notfallband, auch unter der PraxisTafel):
   * kurz, aber mit allen Leitsymptomen, bei denen sofort die 112 gilt.
   */
  band: { text: string; pruefen?: string };
  lebensgefahr: { titel: string; text: string; beispiele: string[] };
  bereitschaft: { titel: string; text: string[] };
  notfallpraxen: Anlaufstelle[];
  weitere: Anlaufstelle[];
  /** Hinweis, dass Formulare und E-Mails nur zu den Sprechzeiten gelesen werden */
  hinweisOnline: string;
  offen: string[];
}
