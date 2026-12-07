import type { Leistungsbereich } from '../typen';
import { zusatzSatz } from '../../lib/aerztinnen';

/**
 * Leistungsbereich 03 – Behandlung
 *
 * Quellen: recherche/medizin.md (Abschnitte 3, 6 und 7, jeweils mit Gegenprüfung),
 * recherche/praxis.md (Leistungen laut Arztsuche der KV Hamburg), recherche/recht.md
 * (Heilmittelwerbegesetz, Berufsordnung), recherche/faq.md (Hausbesuche, Akutfälle).
 *
 * Hinweise zur Pflege:
 * - DMP: genannt sind nur die drei Programme, die im KV-Register eingetragen sind.
 * - Naturheilverfahren: beschrieben wird, was die Zusatz-Weiterbildung umfasst –
 *   nicht, was die Praxis anbietet. Das muss die Praxis erst bestätigen. Die Ärztin mit der
 *   Zusatzbezeichnung nennt der erste Satz aus praxis.ts (zusatzSatz, wie auf /praxis/ und in den FAQ).
 * - Telefonnummer, E-Mail und Sprechzeiten stehen in src/data/praxis.ts.
 */
export const behandlung: Leistungsbereich = {
  slug: 'behandlung',
  nummer: '03',
  titel: 'Behandlung',
  claim: 'Hausärztliche Betreuung – akut und auf Dauer',
  teaser:
    'Wir behandeln akute Beschwerden und begleiten Sie bei chronischen Erkrankungen – mit regelmäßigen Kontrollen, Medikamentencheck und Naturheilverfahren als Ergänzung.',
  stichworte: [
    'Chronische Erkrankungen',
    'Behandlungsprogramme (DMP)',
    'Medikamentencheck',
    'Akute Beschwerden',
    'Naturheilverfahren',
  ],
  einleitung: [
    'Als Hausärztinnen in Hamburg-Fuhlsbüttel sind wir Ihre erste Anlaufstelle – bei einem akuten Infekt genauso wie bei einer Erkrankung, die Sie über Jahre begleitet. Wir behalten Ihre Vorgeschichte, Ihre Befunde und Ihre Medikamente im Blick und stimmen die Behandlung mit Ihnen ab.',
    'Grundlage ist die wissenschaftlich fundierte Innere Medizin. Naturheilverfahren können die Behandlung ergänzen, wenn es zu Ihnen und Ihrer Erkrankung passt. Ist eine fachärztliche Mitbehandlung sinnvoll, überweisen wir Sie und führen die Ergebnisse bei uns zusammen.',
  ],
  leistungen: [
    {
      slug: 'chronische-erkrankungen',
      titel: 'Chronische Erkrankungen',
      kurz: 'Regelmäßige Kontrollen und eine abgestimmte Behandlung – zum Beispiel bei Bluthochdruck, Diabetes oder koronarer Herzkrankheit.',
      text: [
        'Manche Erkrankungen begleiten einen Menschen über Jahre – zum Beispiel Bluthochdruck, Diabetes mellitus Typ\u00a02 oder eine koronare Herzkrankheit (verengte Herzkranzgefäße). Dann kommt es auf eine verlässliche Betreuung an: Wir sehen Sie in regelmäßigen Abständen, kontrollieren die wichtigen Werte und passen die Behandlung an, wenn sich etwas verändert.',
        'Dazu gehören das Gespräch über Ihren Alltag, Blutdruck- und Laborkontrollen und bei Bedarf weitere Untersuchungen in der Praxis. Befunde aus anderen Praxen oder aus dem Krankenhaus beziehen wir ein.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Menschen mit einer dauerhaften Erkrankung, die regelmäßig ärztlich kontrolliert werden sollte' },
        { label: 'Wie oft', wert: 'Nach Absprache – abhängig von Erkrankung und Verlauf' },
        { label: 'Mitbringen', wert: 'Medikationsplan, selbst gemessene Werte (z.\u00a0B. Blutdruck oder Blutzucker), aktuelle Befunde' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      pruefen:
        'Beispiele (Bluthochdruck, Diabetes mellitus Typ\u00a02, koronare Herzkrankheit) bestätigen oder ergänzen. Gibt es feste Kontrollintervalle oder besondere Schwerpunkte?',
    },
    {
      slug: 'dmp',
      titel: 'Strukturierte Behandlungsprogramme (DMP)',
      kurz: 'Regelmäßige Kontrolltermine und Schulungen bei Diabetes Typ\u00a02, koronarer Herzkrankheit und Osteoporose.',
      text: [
        'Für einige chronische Erkrankungen bieten die gesetzlichen Krankenkassen strukturierte Behandlungsprogramme an, kurz DMP (Disease-Management-Programme). Sie sehen regelmäßige Kontrolltermine, eine abgestimmte Behandlung und Schulungen vor.',
        'In unserer Praxis können Sie an den Programmen für Diabetes mellitus Typ\u00a02, koronare Herzkrankheit und Osteoporose (Knochenschwund) teilnehmen. Die Teilnahme ist freiwillig, für Sie kostenfrei und jederzeit widerrufbar. Ob ein Programm für Sie infrage kommt, besprechen wir in der Sprechstunde.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Gesetzlich Versicherte mit Diabetes mellitus Typ\u00a02, koronarer Herzkrankheit oder Osteoporose' },
        { label: 'Wie oft', wert: 'Kontrolltermine je nach Absprache alle drei oder sechs Monate' },
        { label: 'Teilnahme', wert: 'Freiwillig, kostenfrei und jederzeit widerrufbar' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung – die Teilnahme ist für gesetzlich Versicherte kostenfrei',
      pruefen:
        'Laut Arztsuche der KV Hamburg eingetragen: DMP Diabetes mellitus Typ\u00a02, koronare Herzkrankheit und Osteoporose. Bitte bestätigen. Asthma, COPD und Diabetes Typ\u00a01 sind dort nicht eingetragen und deshalb nicht genannt.',
    },
    {
      slug: 'medikamentencheck',
      titel: 'Medikamentencheck und Medikationsplan',
      kurz: 'Wir prüfen gemeinsam, ob Ihre Medikamente zusammenpassen, und halten sie in einem Medikationsplan fest.',
      text: [
        'Wer mehrere Medikamente einnimmt, verliert leicht den Überblick – besonders, wenn mehrere Praxen verordnen. Wir gehen Ihre Medikamente mit Ihnen durch: Was nehmen Sie wofür, in welcher Dosis und zu welcher Tageszeit? Passt alles zusammen?',
        'Das Ergebnis halten wir übersichtlich in einem Medikationsplan fest, den Sie als Ausdruck mitnehmen können. Gesetzlich Versicherte haben Anspruch auf einen Medikationsplan, wenn sie gleichzeitig mindestens drei verordnete Medikamente über mindestens 28\u00a0Tage anwenden. Gemeint sind Medikamente, die im ganzen Körper wirken, etwa Tabletten.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Alle, die dauerhaft mehrere Medikamente einnehmen' },
        { label: 'Mitbringen', wert: 'Alle Medikamente oder deren Packungen – auch rezeptfreie Mittel, pflanzliche Präparate und Nahrungsergänzungsmittel' },
        { label: 'Anspruch', wert: 'Medikationsplan für gesetzlich Versicherte ab drei gleichzeitig verordneten Medikamenten über mindestens 28\u00a0Tage' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      pruefen:
        'Ablauf bestätigen: eigener Termin oder im Rahmen der Sprechstunde? Nimmt die Praxis an der Erprobung des elektronischen Medikationsplans teil (Hamburg ist Modellregion)? Bis dahin steht im Text bewusst nur der Ausdruck.',
    },
    {
      slug: 'akute-erkrankungen',
      titel: 'Akute Erkrankungen',
      kurz: 'Infekte, Schmerzen und andere plötzliche Beschwerden: Wir untersuchen Sie und besprechen mit Ihnen die Behandlung.',
      text: [
        'Fieber, Husten, ein Magen-Darm-Infekt oder plötzliche Schmerzen: Bei akuten Beschwerden untersuchen wir Sie, besprechen die Behandlung und stellen bei Bedarf ein Rezept oder eine Krankschreibung aus. Das E-Rezept können Sie mit Ihrer Gesundheitskarte in der Apotheke einlösen. Die Krankschreibung übermitteln wir elektronisch an Ihre gesetzliche Krankenkasse – Ihren Arbeitgeber informieren Sie bitte trotzdem selbst.',
        'Bitte melden Sie sich bei akuten Beschwerden möglichst früh am Tag telefonisch bei uns, damit wir Sie gut einplanen können. Wie die Akutsprechstunde abläuft und wohin Sie sich außerhalb unserer Sprechzeiten wenden können, lesen Sie auf der Seite „Akutsprechstunde und Notfall“.',
        'Bei lebensbedrohlichen Beschwerden – zum Beispiel starken Brustschmerzen, schwerer Atemnot oder Anzeichen eines Schlaganfalls – wählen Sie bitte sofort den Notruf 112.',
      ],
      fakten: [
        { label: 'Anmeldung', wert: 'Bitte telefonisch, möglichst früh am Tag' },
        { label: 'Außerhalb der Sprechzeiten', wert: 'Ärztlicher Bereitschaftsdienst unter 116\u00a0117 – bei Lebensgefahr Notruf 112' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      link: { label: 'Zur Akutsprechstunde', href: '/leistungen/akut/' },
      pruefen:
        'Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Uhrzeit und Ablauf bestätigen. Die telefonische Krankschreibung ist bewusst nicht erwähnt, weil die Rechtslage in Bewegung ist.',
    },
    {
      slug: 'naturheilverfahren',
      titel: 'Naturheilverfahren als Ergänzung',
      kurz: 'Naturheilkundliche Verfahren können die internistische Behandlung ergänzen – nach persönlichem Gespräch.',
      text: [
        `${zusatzSatz('Naturheilverfahren', 'In unserer Praxis ist die ärztliche Zusatzbezeichnung Naturheilverfahren vertreten.')} Dahinter steht eine Zusatz-Weiterbildung, die die Anerkennung als Fachärztin oder Facharzt voraussetzt. Naturheilverfahren verstehen wir als Ergänzung zur wissenschaftlich fundierten Inneren Medizin – nicht als Ersatz.`,
        'Nach der aktuellen Weiterbildungsordnung der Ärztekammer Hamburg umfasst diese Weiterbildung unter anderem pflanzliche Arzneimittel (Phytotherapie), Ernährungstherapie, Bewegungs- und Atemtherapie, Wasser- und Bäderanwendungen sowie die Ordnungstherapie. Bei ihr geht es um Lebensstil, Entspannung und Achtsamkeit.',
        'Welche Verfahren wir in der Praxis anwenden und ob eines davon Ihre Behandlung ergänzen kann, besprechen wir persönlich mit Ihnen. Vor Beginn klären wir auch, ob die Krankenkasse die Kosten übernimmt oder ob es sich um eine Selbstzahlerleistung handelt.',
      ],
      fakten: [
        { label: 'Einordnung', wert: 'Ergänzung zur internistischen Diagnostik und Behandlung' },
        { label: 'Qualifikation', wert: 'Ärztliche Zusatzbezeichnung Naturheilverfahren' },
        { label: 'Erster Schritt', wert: 'Persönliches Gespräch in der Sprechstunde' },
      ],
      kosten: 'beides',
      kostenHinweis: 'Ob Kassen- oder Selbstzahlerleistung, klären wir vor Beginn mit Ihnen',
      pruefen:
        'Welche Verfahren bietet die Praxis konkret an, und welche davon sind Kassen- bzw. Selbstzahlerleistung? Erst danach einzelne Verfahren als Angebot nennen – der Text beschreibt bisher nur den Inhalt der Weiterbildung. Führt nur eine Ärztin die Zusatzbezeichnung, und wie lautet sie laut Urkunde (der erste Satz nennt sie aus praxis.ts)? Gilt die frühere Regel (naturheilkundliche Termine mittwochs, privatärztlich) noch?',
    },
    {
      slug: 'psychosomatische-grundversorgung',
      titel: 'Psychosomatische Grundversorgung',
      kurz: 'Wenn körperliche Beschwerden und seelische Belastungen zusammenhängen: Zeit für ein ausführliches Gespräch.',
      text: [
        'Körperliche Beschwerden und seelische Belastungen hängen oft zusammen. In der psychosomatischen Grundversorgung (psychosomatisch: Körper und Seele betreffend) nehmen wir uns Zeit für ein ausführliches Gespräch, ordnen Ihre Beschwerden ein und besprechen die nächsten Schritte.',
        'Wenn eine Psychotherapie oder eine fachärztliche Behandlung sinnvoll ist, unterstützen wir Sie auf dem Weg dorthin.',
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      pruefen:
        'Bei der KV Hamburg als Leistung eingetragen, nicht als Zusatzbezeichnung. Soll sie auf der Website stehen, und passt die Beschreibung?',
    },
    {
      slug: 'hausbesuche',
      titel: 'Hausbesuche',
      kurz: 'Für Patientinnen und Patienten, die aus gesundheitlichen Gründen nicht in die Praxis kommen können.',
      text: [
        'Wenn Sie wegen einer Erkrankung nicht in die Praxis kommen können, kann ein Hausbesuch infrage kommen. Ob er nötig und möglich ist, klären wir am Telefon. Bitte rufen Sie uns dafür während unserer Sprechzeiten an – das können auch Angehörige oder Pflegekräfte übernehmen.',
        'Außerhalb unserer Sprechzeiten vermittelt der ärztliche Bereitschaftsdienst unter 116\u00a0117 bei Bedarf einen Hausbesuch.',
      ],
      fakten: [
        { label: 'Anmeldung', wert: 'Telefonisch während unserer Sprechzeiten – auch durch Angehörige oder Pflegekräfte' },
        { label: 'Praxis geschlossen', wert: 'Ärztlicher Bereitschaftsdienst 116\u00a0117' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung, wenn der Weg in die Praxis wegen der Erkrankung nicht möglich oder nicht zumutbar ist',
      pruefen:
        'Haupteintrag (die Seite „Akutsprechstunde und Notfall“ verweist hierher). Hausbesuche bestätigen: Für wen (nur eigene Patientinnen und Patienten, Pflegeheime), in welchem Gebiet, an welchen Tagen und bis wann anzumelden? Früher fanden Hausbesuche mittwochs statt – gilt das noch?',
    },
  ],
  vorbereitung: [
    'Bringen Sie bitte Ihre Gesundheitskarte und, falls vorhanden, Ihren Medikationsplan mit.',
    'Für den Medikamentencheck: alle Medikamente oder deren Packungen, auch die rezeptfreien.',
    'Aktuelle Befunde, Arztbriefe und Entlassungsberichte aus dem Krankenhaus helfen uns bei der Einordnung. Sie können sie auch vorab über das Formular im Bereich Service senden.',
    'Wenn Sie zu Hause Blutdruck oder Blutzucker messen: Bringen Sie Ihre aufgeschriebenen Werte mit.',
    'Notieren Sie sich vorab Ihre Fragen. So geht im Gespräch nichts verloren.',
  ],
  fragen: [
    {
      frage: 'Was bedeutet die Teilnahme an einem DMP für mich?',
      antwort: [
        'DMP steht für Disease-Management-Programm, auf Deutsch: strukturiertes Behandlungsprogramm. Sie kommen regelmäßig zur Kontrolle – je nach Absprache alle drei oder sechs Monate – und können an Schulungen zu Ihrer Erkrankung teilnehmen.',
        'Die Teilnahme ist freiwillig und für gesetzlich Versicherte kostenfrei. Sie können sie jederzeit widerrufen. In unserer Praxis sind die Programme für Diabetes mellitus Typ\u00a02, koronare Herzkrankheit und Osteoporose möglich.',
      ],
      pruefen: 'Liste der DMP bestätigen (laut KV-Arztsuche: Diabetes mellitus Typ\u00a02, koronare Herzkrankheit, Osteoporose).',
    },
    {
      frage: 'Was bringe ich zum Medikamentencheck mit?',
      antwort: [
        'Bitte bringen Sie alles mit, was Sie regelmäßig oder bei Bedarf einnehmen: verordnete Medikamente, rezeptfreie Mittel, pflanzliche Präparate und Nahrungsergänzungsmittel. Die Packungen genügen.',
        'Hilfreich sind außerdem ein vorhandener Medikationsplan und Arztbriefe anderer Praxen oder aus dem Krankenhaus. Sagen Sie bei der Terminvereinbarung bitte, dass es um einen Medikamentencheck geht. Dann planen wir genug Zeit ein.',
      ],
      link: { label: 'Termin vereinbaren', href: '/kontakt/#termin' },
      pruefen: 'Ablauf bestätigen: Gibt es für den Medikamentencheck einen eigenen, längeren Termin, oder findet er in der normalen Sprechstunde statt?',
    },
    {
      frage: 'Ersetzen Naturheilverfahren eine internistische Behandlung?',
      antwort: [
        'Nein. Naturheilverfahren setzen wir ergänzend ein – auf der Grundlage einer internistischen Untersuchung und Diagnose. Notwendige Medikamente oder Behandlungen ersetzen sie nicht.',
        'Ob ein Verfahren für Sie infrage kommt, besprechen wir persönlich. Dabei klären wir auch, ob die Krankenkasse die Kosten trägt oder ob es eine Selbstzahlerleistung ist.',
      ],
      link: { label: 'Zu den Selbstzahlerleistungen', href: '/selbstzahler/' },
      pruefen: 'Konkretes naturheilkundliches Angebot und Kostenregelung der Praxis fehlen noch.',
    },
    {
      frage: 'Ich bin akut krank. Wie bekomme ich schnell Hilfe?',
      antwort: [
        'Rufen Sie uns bitte möglichst früh am Tag an. Wir besprechen mit Ihnen, wann Sie kommen können. Auch bei Fieber, Husten oder Magen-Darm-Beschwerden melden Sie sich bitte vorher telefonisch an.',
        'Außerhalb unserer Sprechzeiten erreichen Sie den ärztlichen Bereitschaftsdienst kostenfrei unter 116\u00a0117. Bei lebensbedrohlichen Beschwerden wählen Sie bitte sofort den Notruf 112.',
      ],
      link: { label: 'Zur Akutsprechstunde', href: '/leistungen/akut/' },
      pruefen: 'Ablauf und Zeiten der Akutsprechstunde bestätigen.',
    },
    {
      frage: 'Machen Sie Hausbesuche?',
      antwort: [
        'Ja, für unsere Patientinnen und Patienten, die aus gesundheitlichen Gründen nicht in die Praxis kommen können. Ob ein Hausbesuch nötig ist, klären wir gemeinsam am Telefon. Bitte rufen Sie uns dafür während unserer Sprechzeiten an.',
      ],
      link: { label: 'Kontakt und Sprechzeiten', href: '/kontakt/' },
      pruefen: 'Tage, Einzugsgebiet und Anmeldefrist für Hausbesuche fehlen noch.',
    },
  ],
  /* SEO/GEO 25.11.2026: Beschreibung mit Ort und den drei DMP aus dem KV-Register; Hausbesuche bewusst nicht (unbestätigt).
     „koronare Herzkrankheit“ ausgeschrieben wie im Text (kein „KHK“); akute Beschwerden haben eine eigene Seite. */
  seo: {
    title: 'Hausärztliche Behandlung in Hamburg-Fuhlsbüttel',
    description:
      'Chronische Erkrankungen, DMP bei Diabetes Typ\u00a02, koronarer Herzkrankheit und Osteoporose, Medikationsplan: hausärztliche Behandlung in Hamburg-Fuhlsbüttel.',
  },
  offen: [
    'DMP: Laut Arztsuche der KV Hamburg sind Diabetes mellitus Typ\u00a02, koronare Herzkrankheit und Osteoporose eingetragen – bitte bestätigen. Asthma, COPD und Diabetes Typ\u00a01 sind dort nicht eingetragen und stehen deshalb nicht im Text.',
    'Naturheilverfahren: Welche Verfahren bietet die Praxis konkret an (z.\u00a0B. Phytotherapie, Ernährungstherapie, Neuraltherapie, ausleitende Verfahren)? Welche sind Kassen-, welche Selbstzahlerleistung? Erst danach können einzelne Verfahren als Angebot genannt und Preise auf der Selbstzahler-Seite ergänzt werden.',
    'Naturheilverfahren: Führt nur eine der beiden Ärztinnen die Zusatzbezeichnung? Genaue Schreibweise laut Urkunde der Ärztekammer. Seit 25.11.2026 nennt der erste Satz die Ärztin aus praxis.ts (aerztinnen.zusatz) – wie /praxis/ und die FAQ; dort bestätigen.',
    'Naturheilkundliche Termine: Gilt die frühere Regel der alten Website (mittwochs, privatärztlich) noch?',
    'Psychosomatische Grundversorgung: Soll die Leistung auf der Website stehen? Bei der KV ist sie als Leistung eingetragen, nicht als Zusatzbezeichnung.',
    'Hausbesuche: Tage, Einzugsgebiet, Anmeldefrist; werden Pflegeheime betreut?',
    'Medikamentencheck: eigener Termin oder Teil der Sprechstunde? Nimmt die Praxis an der Erprobung des elektronischen Medikationsplans teil?',
    'Akute Erkrankungen: Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Uhrzeit und Ablauf bestätigen. Werden Videosprechstunden angeboten?',
    'Chronische Erkrankungen: Beispiele im Text (Bluthochdruck, Diabetes mellitus Typ\u00a02, koronare Herzkrankheit) bestätigen oder ergänzen.',
    'Hausarztprogramm (hausarztzentrierte Versorgung): Nimmt die Praxis teil? Falls ja, hier oder im Bereich Service ergänzen.',
    'Vorbereitung: Der Hinweis, Befunde vorab über das Formular im Bereich Service zu senden, setzt voraus, dass das Formular mit Datei-Upload zum Livegang freigeschaltet ist.',
    'Naturheilverfahren: Der zweite Absatz beschreibt die Inhalte der Zusatz-Weiterbildung nach der aktuellen Weiterbildungsordnung der Ärztekammer Hamburg, nicht das Angebot der Praxis. Bitte prüfen, ob diese Aufzählung bleiben soll, solange das eigene Angebot nicht benannt ist.',
    'Kostenhinweis „Kassenleistung“: Für Privatversicherte gilt die Abrechnung nach der Gebührenordnung für Ärzte (GOÄ). Soll das an jeder Leistung stehen oder einmal zentral?',
  ],
};
