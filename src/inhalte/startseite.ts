/**
 * Texte der Startseite.
 *
 * Kontaktdaten, Sprechzeiten und Namen stehen nicht hier, sondern in
 * src/data/praxis.ts. `offen` wird nicht veröffentlicht.
 */
import type { StartseiteTexte } from './typen';

export const startseite: StartseiteTexte = {
  hero: {
    titel: 'Innere Medizin mit Blick für den ganzen Menschen',
    /* Für Suche und KI-Antworten: Praxisart und Ort im ersten Satz, danach die Anlässe (Wunsch der Agentur, 25.11.2026) */
    text: 'Ihre internistische Hausarztpraxis in Hamburg-Fuhlsbüttel. Bei akuten Beschwerden, zur Vorsorge und bei chronischen Erkrankungen sind wir für Sie da – ergänzend auch mit Naturheilverfahren.',
  },

  leistungen: {
    dachzeile: 'Unsere Leistungen',
    titel: 'Ihre Begleitung für Gesundheit und Wohlbefinden',
    text: 'Von der Vorsorge bis zur Hilfe bei akuten Beschwerden: In sechs Bereichen sehen Sie, womit Sie zu uns kommen können.',
  },

  haltung: {
    dachzeile: 'Wie wir arbeiten',
    titel: 'Willkommen',
    text: 'Hinter Beschwerden steht oft mehr als ein einzelner Befund. Deshalb hören wir zu, fragen nach und betrachten Ergebnisse im Zusammenhang.',
    haelften: [
      {
        titel: 'Innere Medizin',
        text: 'Wir untersuchen und behandeln Erkrankungen der inneren Organe – von Herz und Kreislauf bis zum Stoffwechsel, mit Ultraschall, EKG und Blutabnahme direkt in der Praxis.',
      },
      {
        titel: 'Naturheilkunde',
        text: 'Naturheilverfahren ergänzen die Behandlung, wenn es medizinisch sinnvoll ist – als Ergänzung, nicht als Ersatz. Was für Sie in Frage kommt, klären wir im Gespräch.',
      },
    ],
  },

  team: {
    dachzeile: 'Unser Team',
    titel: 'Wer Sie bei uns erwartet',
    text: 'Zwei Ärztinnen und unser Praxisteam sind für Sie da – am Telefon, am Empfang und im Sprechzimmer.',
    absaetze: [
      'Unsere beiden Ärztinnen sind Fachärztinnen für Innere Medizin und hausärztlich tätig. Im Team vertreten sind außerdem die ärztlichen Zusatzbezeichnungen Naturheilverfahren und Notfallmedizin.',
      'Unser Praxisteam ist meist Ihr erster Kontakt. Es organisiert Termine, kümmert sich um Rezept- und Überweisungswünsche und unterstützt bei Untersuchungen. Auf der Seite „Praxis“ stellen wir uns vor.',
    ],
  },

  service: {
    dachzeile: 'Service',
    titel: 'Sagen Sie uns, was Sie brauchen',
    text: 'Folgerezept, Überweisung oder ein Arztbericht für Ihre Akte: Solche Anliegen können Sie uns jederzeit über das Formular im Bereich Service schicken. Wir bearbeiten sie während unserer Sprechzeiten.',
    karten: [
      {
        titel: 'Rezept oder Überweisung anfragen',
        text: 'Für Medikamente, die Sie bereits von uns bekommen, und für Überweisungen – über das Formular oder per E-Mail.',
      },
      {
        titel: 'Befund oder Arztbericht senden',
        text: 'Arztberichte und Laborwerte laden Sie verschlüsselt über das Formular hoch – bitte nicht per E-Mail.',
      },
      {
        titel: 'Termin vereinbaren',
        text: 'Rufen Sie uns während der Sprechzeiten an und nennen Sie kurz Ihr Anliegen. Bei akuten Beschwerden bitte möglichst früh am Tag.',
      },
    ],
  },

  selbstzahler: {
    titel: 'Selbstzahlerleistungen: Kosten vorab kennen',
    text: 'Manche Leistungen übernehmen die gesetzlichen Krankenkassen nicht, zum Beispiel Tauglichkeitsuntersuchungen und bestimmte Atteste.\nAuf unserer Selbstzahler-Seite finden Sie dazu Orientierungswerte nach der Gebührenordnung für Ärzte (GOÄ) – und vor jeder solchen Leistung informieren wir Sie über die voraussichtlichen Kosten.',
  },

  faq: {
    dachzeile: 'Häufige Fragen',
    titel: 'Gut zu wissen',
    text: 'Machen Sie Hausbesuche? Was bringe ich zum ersten Termin mit? Hier finden Sie Antworten auf Fragen, die uns im Praxisalltag oft gestellt werden.',
  },

  kontakt: {
    dachzeile: 'Kontakt und Anfahrt',
    titel: 'So erreichen Sie uns',
    text: 'Telefonisch sind wir während unserer Sprechzeiten für Sie da. Außerhalb dieser Zeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117. Bei lebensbedrohlichen Notfällen wählen Sie bitte sofort die 112.',
  },

  /* SEO/GEO 25.11.2026: Beschreibung nennt „Hausärztinnen“ (fehlt im Titel) und folgt dem freigegebenen Hero-Satz;
     Naturheilverfahren nicht mehr gleichrangig neben den Leistungen (der Hero sagt „ergänzend“). */
  seo: {
    title: 'Internistische Hausarztpraxis Fuhlsbüttel in Hamburg',
    description: 'Hausärztinnen in Hamburg-Fuhlsbüttel: zwei Fachärztinnen für Innere Medizin – bei akuten Beschwerden, zur Vorsorge und bei chronischen Erkrankungen.',
  },

  offen: [
    'Hero freigeben: Titel „Innere Medizin mit Blick für den ganzen Menschen“ (Alternative: „Zuhören, untersuchen, begleiten“). Unter den Knöpfen stehen die Sprechzeiten aus src/data/praxis.ts.',
    'Bestätigen, dass beide Ärztinnen Fachärztinnen für Innere Medizin sind und die Zusatzbezeichnungen Naturheilverfahren und Notfallmedizin in dieser Schreibweise in den Urkunden stehen (die Angaben zur zweiten Ärztin stammen aus der Arztsuche der KV Hamburg).',
    'Aufzählung „mit Ultraschall, EKG und Blutabnahme direkt in der Praxis“ (Abschnitt „Wie wir arbeiten“) bestätigen.',
    'Service-Karten: Formular und E-Mail-Adresse für Rezepte müssen zum Livegang eingerichtet sein. Gibt es Bedingungen, die hier stehen sollten – z.\u00a0B. Gesundheitskarte im laufenden Quartal eingelesen, Bearbeitungszeit für Rezepte und Überweisungen?',
    'Service-Karten, Technik: Der Satz „Ihre Dateien werden dabei verschlüsselt übertragen“ setzt voraus, dass die Website HTTPS erzwingt und der Weg vom Formular in die Praxis geschützt ist. Befunde lenkt die Startseite bewusst auf das Formular und nicht auf die E-Mail-Adresse; bitte mit der Datenschutzberatung der Praxis abstimmen.',
    'Abschnitt „Häufige Fragen“: Die beiden Beispielfragen (Hausbesuche, erster Termin) gehören zu den sechs Fragen, die auf der Startseite erscheinen. Ändert sich die Auswahl, die Beispiele anpassen. Die Antwort zu Hausbesuchen muss die Praxis noch bestätigen.',
    'Karte „Termin vereinbaren“ ist für die telefonische Terminvergabe formuliert. Sobald die Online-Terminbuchung eingerichtet ist, einen Satz dazu ergänzen.',
    'Bezeichnung der Sprechstunde für akute Beschwerden festlegen (Akut-, Infekt- oder Notfallsprechstunde) und mit der KV Hamburg abstimmen; die Startseite nennt sie deshalb nicht beim Namen.',
    'Aufgaben des Praxisteams bestätigen (Termine, Rezept- und Überweisungswünsche, Unterstützung bei Untersuchungen).',
    'Selbstzahler-Teaser: Beispiele (Tauglichkeitsuntersuchungen, Atteste) mit der endgültigen Selbstzahler-Seite abgleichen.',
    'Nimmt die Praxis neue Patientinnen und Patienten auf? Falls ja oder nur eingeschränkt, einen Hinweis im Hero oder im Kontakt-Abschnitt ergänzen.',
  ],
};
