/**
 * Texte der Seite „Praxis“ (/praxis/).
 *
 * Namen, Qualifikationen und Werdegang der Ärztinnen sowie das Team stehen in
 * src/data/praxis.ts. `pruefen` und `offen` werden nicht veröffentlicht.
 */
import type { PraxisTexte } from './typen';
import { aerztinnen } from '../data/praxis';
import { aufzaehlung } from '../lib/zeiten';
import { nameImText, zusatzSatz } from '../lib/aerztinnen';

/* SEO/GEO 25.11.2026: Namen der Ärztinnen stehen in Beschreibung und Text, damit die Seite
   auch bei der Suche nach den Namen gefunden wird – immer aus praxis.ts, nie abgetippt.
   Im Fließtext „Dr. med.“ mit geschütztem Leerzeichen (nameImText, wie auf den Ärztinnen-Karten). */
const alleNamen = aerztinnen.map((a) => a.name);

export const praxisSeite: PraxisTexte = {
  kopf: {
    dachzeile: 'Unsere Praxis',
    titel: 'Hausärztlich tätig, internistisch ausgebildet',
    text: 'Wir sind eine internistische Hausarztpraxis im Hamburger Stadtteil Fuhlsbüttel. Hier lesen Sie, wie wir arbeiten und wer Sie bei uns erwartet.',
  },

  haltung: [
    {
      titel: 'Zeit für das Gespräch',
      text: [
        'Am Anfang steht das Gespräch. Wir möchten verstehen, was Sie zu uns führt, welche Beschwerden Sie haben und was Ihnen bei der Behandlung wichtig ist. Danach besprechen wir mit Ihnen, welche Untersuchungen sinnvoll sind.',
        'Befunde und Behandlungsmöglichkeiten erklären wir so, dass Sie gut entscheiden können. Fragen Sie nach, wenn etwas unklar bleibt.',
      ],
      pruefen: 'Passt die Überschrift „Zeit für das Gespräch“ zum Praxisalltag? Der Text nennt bewusst keine Termindauer.',
    },
    {
      titel: 'Ihre erste Anlaufstelle',
      text: [
        'Akute Beschwerden, Vorsorge oder eine chronische Erkrankung: Als Hausärztinnen sind wir in der Regel Ihre ersten Ansprechpartnerinnen. Mit der Zeit kennen wir Ihre Vorgeschichte und Ihre Medikamente. Das hilft, neue Beschwerden einzuordnen.',
        'Viele gesundheitliche Fragen lassen sich direkt in der Praxis klären. Wir begleiten Sie gern über viele Jahre – in gesunden Zeiten ebenso wie bei Krankheit.',
      ],
    },
    {
      titel: 'Abgestimmt mit Fachärztinnen und Fachärzten',
      text: [
        'Nicht jede Frage lässt sich in der Hausarztpraxis beantworten. Wenn eine Untersuchung oder Behandlung in einer fachärztlichen Praxis oder im Krankenhaus sinnvoll ist, stellen wir Ihnen die Überweisung oder Einweisung aus.',
        'Berichte und Befunde laufen bei uns zusammen. So behalten wir den Überblick. Wir achten darauf, dass Untersuchungen nicht unnötig doppelt stattfinden, und prüfen, ob Ihre Medikamente zueinander passen. Arztberichte können Sie uns auch online zusenden – über das Formular im Bereich Service.',
      ],
    },
  ],

  innereMedizin: {
    titel: 'Internistinnen als Hausärztinnen',
    text: [
      `${aufzaehlung(alleNamen.map(nameImText))} sind Fachärztinnen für Innere Medizin – und haben sich für die hausärztliche Versorgung entschieden. Mit Ihren Anliegen können Sie zuerst zu uns kommen; wir betreuen Sie langfristig.`,
      'Vielen Fragen gehen wir direkt in der Praxis nach, etwa mit Ultraschall, EKG, Belastungs-EKG und Labor. Chronische Erkrankungen begleiten wir regelmäßig, bei bestimmten Diagnosen auch in strukturierten Behandlungsprogrammen (DMP).',
    ],
    pruefen: 'Bitte fachlich freigeben: Beschreibung der Inneren Medizin und der hausärztlichen Tätigkeit. Sind beide Ärztinnen Fachärztinnen für Innere Medizin und hausärztlich tätig (so die Arztsuche der KV Hamburg)? Facharztbezeichnungen exakt nach Urkunde. Ultraschall, EKG und Belastungs-EKG als Untersuchungen in der Praxis bestätigen (EKG und Belastungs-EKG stammen aus dem Kundengespräch und sind öffentlich nicht belegt). An welchen Behandlungsprogrammen (DMP) nimmt die Praxis teil? Die Arztsuche der KV Hamburg nennt Diabetes Typ\u00a02, koronare Herzkrankheit und Osteoporose; der Text nennt bewusst keine einzelnen Programme.',
  },

  naturheilkunde: {
    titel: 'Naturheilverfahren als Ergänzung',
    text: [
      /* Zusatzbezeichnung der Ärztin zuordnen, die sie führt (recherche/recht.md, „Qualifikationen“) */
      `${zusatzSatz('Naturheilverfahren', 'In unserer Praxis ist die ärztliche Zusatzbezeichnung Naturheilverfahren vertreten.')} Zur Weiterbildung gehören etwa pflanzliche Arzneimittel, Ernährungs- und Bewegungstherapie und Fragen des Lebensstils.`,
      'Wir setzen Naturheilverfahren ergänzend zur wissenschaftlich fundierten Medizin ein, nicht an ihrer Stelle. Was Ihre Behandlung sinnvoll ergänzt und ob Ihre Kasse die Kosten übernimmt, besprechen wir persönlich.',
    ],
    pruefen: 'Welche Naturheilverfahren bietet die Praxis konkret an? Welche davon sind Kassenleistung, welche Selbstzahlerleistung? Gilt noch, dass naturheilkundliche Termine mittwochs als privatärztliche Konsultation stattfinden (Stand alte Website)? Schreibweise der Zusatzbezeichnung und verleihende Ärztekammer laut Urkunde bestätigen. Die Beispiele im ersten Absatz beschreiben die Weiterbildung, nicht das Angebot der Praxis – sobald bekannt, durch die tatsächlich angebotenen Verfahren ersetzen.',
  },

  werte: [
    {
      titel: 'Zuhören',
      text: 'Was Sie uns schildern, ist die Grundlage für alles Weitere. Deshalb fragen wir nach und lassen Sie ausreden.',
    },
    {
      titel: 'Verständlich erklären',
      text: 'Wir sprechen in klaren Worten statt in Fachbegriffen. Sie sollen wissen, was wir tun und warum.',
    },
    {
      titel: 'Sorgfältig abwägen',
      text: 'Wir orientieren uns am aktuellen Stand der Medizin und wägen Nutzen und Risiken einer Untersuchung oder Behandlung mit Ihnen ab. Manchmal ist auch Abwarten eine gute Entscheidung.',
    },
    {
      titel: 'Verlässlich begleiten',
      text: 'Als Hausarztpraxis begleiten wir Sie über lange Zeit. Wir behalten Befunde und Medikamente im Blick und stimmen uns mit den Ärztinnen und Ärzten ab, die Sie mitbehandeln.',
    },
  ],

  teamEinleitung: [
    'In unserer Praxis arbeiten zwei Ärztinnen und unser Praxisteam eng zusammen. Am Telefon und am Empfang nehmen wir Ihr Anliegen auf, organisieren Termine und kümmern uns um Rezepte und Überweisungen.',
    'Hier stellen wir uns vor.',
  ],

  /* SEO/GEO 25.11.2026: Titel mit „Hausärztinnen“ und Ort (ohne Zusatz von Basis); Beschreibung aus praxis.ts
     (gerendert 140 Zeichen – bei geänderten Namen die Länge prüfen) */
  seo: {
    title: 'Praxis und Team: Hausärztinnen in Hamburg-Fuhlsbüttel',
    description: `${aufzaehlung(alleNamen)} sind Fachärztinnen für Innere Medizin und in Hamburg-Fuhlsbüttel hausärztlich tätig.`,
  },

  offen: [
    'Status der zweiten Ärztin klären (angestellt oder Partnerin). Angestellte Ärztinnen müssen auf der Team-Seite als solche erkennbar sein (§\u00a019 Abs.\u00a04 Berufsordnung Hamburg).',
    'Kurzer Werdegang beider Ärztinnen (3–5 Stationen) und Namen sowie Aufgaben der Mitarbeitenden fehlen noch; sie werden in den zentralen Praxisdaten gepflegt.',
    'Konkrete Naturheilverfahren der Praxis benennen. Bis dahin beschreibt die Seite nur die Zusatz-Weiterbildung und verweist auf das persönliche Gespräch.',
    'Soll die psychosomatische Grundversorgung erwähnt werden? Sie ist in der Arztsuche der KV Hamburg als Leistung eingetragen, aber keine Zusatzbezeichnung – nur nach Bestätigung und in dieser Formulierung.',
    'Gibt es etwas zur Geschichte der Praxis, das auf die Seite soll (z.\u00a0B. seit wann am Standort)? Öffentlich ist dazu nichts Verlässliches belegt.',
    'Fotos: Teamfoto und Einzelporträts nur mit schriftlicher Einwilligung jeder abgebildeten Person.',
  ],
};
