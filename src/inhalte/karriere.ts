/**
 * Texte der Seite „Karriere“ (/karriere/).
 *
 * Adresse und E-Mail-Adressen stehen in src/data/praxis.ts und werden im Text
 * nur umschrieben; die Verkehrsmittel („Gut erreichbar“) kommen aus anfahrt.oepnv.
 * `pruefen` und `offen` werden nicht veröffentlicht.
 */
import type { KarriereTexte } from './typen';
import { anfahrt } from '../data/praxis';
import { aufzaehlung } from '../lib/zeiten';

export const karriere: KarriereTexte = {
  kopf: {
    dachzeile: 'Karriere',
    titel: 'Arbeiten in unserer Praxis',
    text: 'Sie arbeiten gern mit Menschen und suchen eine Praxis, in der Sie länger bleiben möchten? Dann freuen wir uns über Ihre Bewerbung – auch initiativ.',
  },

  einleitung: [
    'Wir sind eine hausärztliche Praxis in Hamburg-Fuhlsbüttel mit zwei Ärztinnen und einem kleinen Team. Zu uns kommen Menschen mit ganz unterschiedlichen Anliegen – zur Vorsorge, mit akuten Beschwerden oder mit chronischen Erkrankungen.',
    'Wer bei uns arbeitet, ist für viele Patientinnen und Patienten das erste Gesicht und die erste Stimme der Praxis. Wenn Sie diese Aufgabe gern und sorgfältig übernehmen, möchten wir Sie kennenlernen – auch dann, wenn gerade keine Stelle ausgeschrieben ist.',
  ],

  stellenKopf: {
    dachzeile: 'Wen wir suchen',
    titel: 'Offene Stellen',
  },

  stellen: [
    {
      titel: 'Medizinische Fachangestellte (m/w/d)',
      umfang: 'Vollzeit oder Teilzeit',
      text: [
        'Sie empfangen unsere Patientinnen und Patienten, unterstützen die Ärztinnen bei Untersuchungen und halten die Abläufe in der Praxis zusammen.',
        'Berufserfahrung ist willkommen, aber keine Voraussetzung. Auch wenn Sie nach einer Pause wieder einsteigen oder aus einem anderen Beruf kommen, sprechen Sie uns an. Dann klären wir gemeinsam, welche Aufgaben zu Ihnen passen.',
      ],
      aufgaben: [
        'Patientinnen und Patienten empfangen, Telefon und Termine betreuen',
        'Untersuchungen vorbereiten und dabei assistieren, zum Beispiel bei EKG und Ultraschall',
        'Blut abnehmen und Laborproben vorbereiten',
        'Impfungen vorbereiten und dokumentieren',
        'Rezepte, Überweisungen und Bescheinigungen vorbereiten',
        'In der Praxissoftware dokumentieren und abrechnen',
      ],
      profil: [
        'Abgeschlossene Ausbildung als Medizinische Fachangestellte oder Medizinischer Fachangestellter – oder eine vergleichbare Qualifikation im Gesundheitswesen',
        'Freude am Umgang mit Menschen und ein freundlicher, ruhiger Ton, auch wenn viel zu tun ist',
        'Sorgfältige und verlässliche Arbeitsweise',
        'Bereitschaft, sich in die Praxissoftware und in digitale Abläufe einzuarbeiten',
      ],
      pruefen: 'Aktuell offene Stellen bestätigen: Wird derzeit eine Medizinische Fachangestellte (m/w/d) gesucht – in Vollzeit, in Teilzeit, ab wann? Aufgaben und Anforderungen freigeben. Die Offenheit für Wiedereinstieg und Quereinstieg stammt aus der Stellenanzeige der alten Website (Stand 2021); gilt sie noch?',
    },
    {
      titel: 'Auszubildende zur/zum Medizinischen Fachangestellten (m/w/d)',
      umfang: 'Duale Ausbildung in Praxis und Berufsschule',
      text: [
        'Sie interessieren sich für Medizin, arbeiten gern mit Menschen und suchen eine Ausbildungspraxis? In einer Hausarztpraxis lernen Sie den Beruf in seiner Breite kennen – vom Empfang über Untersuchungen bis zur Praxisorganisation.',
        'Die Ausbildung findet im Wechsel in der Praxis und in der Berufsschule statt und dauert in der Regel drei Jahre.',
      ],
      aufgaben: [
        'Patientinnen und Patienten empfangen und betreuen',
        'Bei Untersuchungen und Behandlungen assistieren',
        'Blutdruckmessung, EKG und Blutabnahme erlernen',
        'Terminplanung, Praxisabläufe und Abrechnung kennenlernen',
      ],
      profil: [
        'Interesse an Medizin und an der Arbeit mit Menschen',
        'Freundlicher Umgang und Einfühlungsvermögen',
        'Zuverlässigkeit und Freude am Lernen',
        'Sorgfalt, auch bei Organisation und Dokumentation',
      ],
      pruefen: 'Aktuell offene Stellen bestätigen: Bildet die Praxis aus, und zu welchem Ausbildungsbeginn? Der Hinweis auf eine Ausbildungspraxis stammt aus der Stellenanzeige der alten Website (Stand 2021). Gewünschte Voraussetzungen freigeben. Die Ausbildungsdauer von drei Jahren steht in der Ausbildungsverordnung; eine Verkürzung ist im Einzelfall möglich, daher „in der Regel“.',
    },
  ],

  vorteile: [
    {
      titel: 'Ein kleines Team',
      text: 'Zwei Ärztinnen und ein überschaubares Team: Die Wege sind kurz, Absprachen laufen direkt.',
    },
    {
      titel: 'Vielseitige Aufgaben',
      text: 'Vorsorge, Ultraschall, EKG, Impfungen, Betreuung chronisch kranker Menschen: In einer Hausarztpraxis nutzen Sie ein breites Spektrum Ihres Berufs.',
    },
    {
      titel: 'Langfristige Zusammenarbeit',
      text: 'Wir suchen Kolleginnen und Kollegen, die gern länger bleiben. Arbeitszeiten, Einarbeitung und Vergütung besprechen wir offen im persönlichen Gespräch.',
    },
    {
      titel: 'Gut erreichbar',
      /* Aus praxis.ts – vorher fehlte die S-Bahn, die Kontaktseite und FAQ nennen */
      text: `Die Praxis liegt in einem Wohngebiet in Hamburg-Fuhlsbüttel und ist mit ${aufzaehlung(anfahrt.oepnv.map((o) => o.titel))} erreichbar.`,
    },
  ],

  bewerbung: {
    titel: 'So bewerben Sie sich',
    text: [
      'Senden Sie uns Ihre Bewerbung per Post an die Praxisadresse oder an unsere allgemeine E-Mail-Adresse. Ein kurzes Anschreiben, Ihr Lebenslauf und Ihre Zeugnisse genügen. Bitte schicken Sie uns keine Originale.',
      'Bitte nutzen Sie für Ihre Bewerbung nicht das Formular im Bereich Service und nicht die E-Mail-Adresse für Rezepte. Beide Wege sind für Anliegen von Patientinnen und Patienten gedacht.',
      'Ihre Unterlagen behandeln wir vertraulich und verwenden sie nur für das Bewerbungsverfahren. Kommt keine Anstellung zustande, löschen wir sie sechs Monate nach Abschluss des Verfahrens. Näheres steht in unserer Datenschutzerklärung.',
      'E-Mails sind auf dem Übertragungsweg nicht durchgängig vor fremdem Zugriff geschützt. Wenn Sie Ihre Unterlagen nicht auf diesem Weg senden möchten, wählen Sie bitte den Postweg.',
    ],
    pruefen: 'Bewerbungsweg bestätigen (Post und allgemeine E-Mail-Adresse) und, falls gewünscht, eine Ansprechperson nennen. Löschfrist für Bewerbungsunterlagen bestätigen: Hier und in der Datenschutzerklärung (Abschnitt „Bewerbungen“) stehen vorläufig sechs Monate nach Abschluss des Verfahrens – bei einer anderen Entscheidung beide Stellen gemeinsam ändern.',
  },

  /* SEO/GEO 25.11.2026: Suchwörter „MFA“ und „Ausbildung“ mit Ort – bewusst nicht „MFA-Stellen“ (offene Stellen unbestätigt).
     „Ausbildung“ hängt an der Stelle „Auszubildende …“ oben: Bildet die Praxis nicht aus, die Stelle streichen und den Titel
     auf 'Karriere: Arbeiten als MFA in Hamburg-Fuhlsbüttel' ändern (Beschreibung ebenso anpassen). */
  seo: {
    title: 'Karriere: MFA und Ausbildung in Hamburg-Fuhlsbüttel',
    description: 'Arbeiten in unserer Hausarztpraxis in Hamburg-Fuhlsbüttel: Informationen für Medizinische Fachangestellte (m/w/d), zu Ausbildung und Initiativbewerbung.',
  },

  offen: [
    'Aktuell offene Stellen bestätigen (Medizinische Fachangestellte, Ausbildung). Wenn nichts frei ist: Seite als Einladung zur Initiativbewerbung belassen oder vorerst ausblenden? Bildet die Praxis nicht aus, auch Seitentitel und Beschreibung ohne „Ausbildung“ fassen (siehe seo).',
    'Konkrete Vorteile ergänzen, soweit zutreffend und gewünscht – z.\u00a0B. Vergütung, Arbeitszeiten, Urlaub, Fortbildung, Zuschuss zur Fahrkarte. Bisher steht dazu bewusst nichts im Text.',
    'Selbstbeschreibung aus der alten Stellenanzeige („humorvolles Team“, „langfristige berufliche Heimat“): noch passend? Dann kann der Ton persönlicher werden.',
    'Offenheit für Quereinstieg und Wiedereinstieg bestätigen.',
    'Löschfrist für Bewerbungsunterlagen bestätigen (Karriereseite und Datenschutzerklärung nennen einheitlich sechs Monate nach Abschluss des Verfahrens) und Datenschutzhinweise für Bewerberinnen und Bewerber festlegen.',
    'Vorteil „Gut erreichbar“: Die Verkehrsmittel kommen aus praxis.ts (anfahrt.oepnv, aus Kartendaten) – dort bestätigen.',
  ],
};
