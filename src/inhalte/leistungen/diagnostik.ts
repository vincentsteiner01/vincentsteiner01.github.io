import type { Leistungsbereich } from '../typen';

/**
 * Leistungsbereich 02 – Diagnostik (/leistungen/diagnostik/).
 *
 * Faktenstand: 16.11.2026. Quellen: recherche/medizin.md einschließlich
 * Gegenprüfung (gesundheitsinformation.de, G-BA), recherche/praxis.md
 * (KV-Register), recherche/recht.md (HWG).
 *
 * Hinweise zur Pflege:
 * - Lungenfunktion und Langzeit-EKG werden bewusst nicht genannt.
 * - Der Ultraschall der Gefäße ist eine eigene Leistung, damit er sich leicht
 *   anpassen oder streichen lässt (keine KV-Genehmigung hinterlegt).
 * - Keine Aussagen wie „schmerzfrei“ oder „ohne Risiko“ ergänzen (§ 3 HWG),
 *   keine Gerätehersteller nennen, keine Dauerangaben der Praxis erfinden.
 * - Prostata-Ultraschall: Der Untersuchungsweg (durch die Bauchdecke oder vom
 *   Enddarm aus) ist bewusst offen gelassen, bis die Praxis ihn bestätigt.
 * - `pruefen` und `offen` werden nicht veröffentlicht.
 */
export const diagnostik: Leistungsbereich = {
  slug: 'diagnostik',
  nummer: '02',
  titel: 'Diagnostik',
  claim: 'Genau hinsehen, verständlich erklären',
  teaser:
    'Ultraschall, EKG, Blut- und Urinuntersuchungen: Viele Fragen lassen sich direkt in unserer Praxis klären. Die Ergebnisse besprechen wir in Ruhe mit Ihnen.',
  stichworte: ['Ultraschall', 'EKG und Belastungs-EKG', 'Blut- und Urinuntersuchungen', 'Dermatoskopie'],

  einleitung: [
    'Bevor wir behandeln, wollen wir verstehen, was Ihnen fehlt. Am Anfang stehen das Gespräch und die körperliche Untersuchung. Reicht das nicht aus, können wir direkt in unserer Hausarztpraxis in Hamburg-Fuhlsbüttel weiter untersuchen: mit Ultraschall, EKG, Blut- und Urinuntersuchungen sowie der Dermatoskopie (Betrachtung der Haut mit einer beleuchteten Lupe).',
    'Wir erklären Ihnen vorab, wozu eine Untersuchung dient, und besprechen das Ergebnis anschließend mit Ihnen. Ist eine weitergehende Abklärung nötig, überweisen wir Sie an eine Fachpraxis.',
  ],

  leistungen: [
    {
      slug: 'ultraschall',
      titel: 'Ultraschall (Sonographie)',
      kurz: 'Organe sichtbar machen mit Schallwellen: Schilddrüse und Hals, Brustkorb, Bauch, Harnblase und Prostata.',
      text: [
        'Mit dem Ultraschall können wir Organe direkt in der Praxis ansehen. Das Gerät arbeitet mit Schallwellen, nicht mit Röntgenstrahlen. Dabei führen wir den Schallkopf mit etwas Gel über die Haut.',
        'Die Untersuchung ist oft nach wenigen Minuten vorbei, manchmal dauert sie gut eine halbe Stunde – je nachdem, welche und wie viele Organe wir ansehen. Was wir sehen, besprechen wir mit Ihnen.',
      ],
      fakten: [
        {
          label: 'Schilddrüse und Hals',
          wert: 'Größe und Struktur der Schilddrüse, zum Beispiel bei Verdacht auf eine Vergrößerung',
        },
        {
          label: 'Brustkorb',
          wert: 'Äußerer Rand der Lunge, zum Beispiel bei Verdacht auf Flüssigkeit zwischen Lunge und Brustwand (Pleuraerguss)',
        },
        {
          label: 'Bauch',
          wert: 'Leber, Gallenblase, Bauchspeicheldrüse, Milz, Nieren und Bauchschlagader, zum Beispiel bei Verdacht auf Gallensteine',
        },
        {
          label: 'Harnblase und Prostata',
          wert: 'Die Harnblase lässt sich besser beurteilen, wenn sie etwas gefüllt ist; wie wir die Prostata untersuchen, erklären wir Ihnen vorab',
        },
        {
          label: 'Vorbereitung',
          wert: 'Meist keine. Für den Bauch kann es nötig sein, nüchtern zu kommen – das sagen wir Ihnen bei der Terminvereinbarung',
        },
      ],
      kosten: 'beides',
      kostenHinweis:
        'Kassenleistung, wenn Beschwerden oder ein Krankheitsverdacht abgeklärt werden. Ultraschall ohne medizinischen Anlass ist in der Regel eine Selbstzahlerleistung.',
      pruefen:
        'Beschreibung der Organe ärztlich freigeben; bei der Schilddrüse steht bewusst nur „Größe und Struktur“, weil mehr nicht belegt ist. Prostata: Untersucht die Praxis durch die Bauchdecke oder vom Enddarm aus? Die Quelle (gesundheitsinformation.de) beschreibt für die Prostata nur den Weg über den After; „durch die Bauchdecke“ war nicht belegt und steht deshalb nicht mehr im Text. Je nach Antwort den Fakt „Harnblase und Prostata“ und den Vorbereitungshinweis zur gefüllten Blase ergänzen. „Ultraschall (Uro-Genitalorgane)“ ist laut KV-Register nur für eine der beiden Ärztinnen genehmigt. Bietet die Praxis Ultraschall ohne medizinischen Anlass als Selbstzahlerleistung an?',
    },
    {
      slug: 'ultraschall-gefaesse',
      titel: 'Ultraschall der Gefäße',
      kurz: 'Blutgefäße mit Ultraschall beurteilen – zum Beispiel, ob ein Gefäß verengt oder erweitert ist.',
      text: [
        'Mit Ultraschall lassen sich auch Blutgefäße darstellen. So kann sichtbar werden, ob ein Gefäß verengt oder erweitert ist.',
        'Welche Gefäße wir in der Praxis untersuchen und wann wir Sie für eine weitergehende Untersuchung an eine Fachpraxis überweisen, besprechen wir mit Ihnen.',
      ],
      kosten: 'beides',
      kostenHinweis:
        'Ob die Untersuchung in Ihrem Fall Kassenleistung ist oder selbst zu zahlen wäre, klären wir vor dem Termin mit Ihnen.',
      pruefen:
        'Im KV-Register ist für keine der beiden Ärztinnen die Genehmigung „Ultraschall (Gefäße)“ hinterlegt. Bitte klären: Welche Gefäße untersucht die Praxis (Halsschlagadern, Bauchschlagader, Beingefäße)? Mit Doppler- oder Duplex-Technik? Als Kassenleistung, als Selbstzahlerleistung oder gar nicht? Je nach Antwort Text und Kostenangabe anpassen oder die Leistung streichen.',
    },
    {
      slug: 'ekg',
      titel: 'EKG',
      kurz: 'Das Ruhe-EKG zeichnet in wenigen Minuten auf, wie schnell und wie regelmäßig Ihr Herz schlägt.',
      text: [
        'Ein EKG (Elektrokardiogramm) zeichnet die elektrische Aktivität Ihres Herzens auf. Es zeigt, wie schnell und wie regelmäßig Ihr Herz schlägt.',
        'Das Ruhe-EKG wird im Liegen aufgezeichnet. Dafür befestigen wir Elektroden auf Ihrer Haut; die Messung selbst dauert etwa eine bis fünf Minuten. Eine besondere Vorbereitung ist nicht nötig.',
      ],
      fakten: [
        { label: 'Was wird gemacht', wert: 'Aufzeichnung von Herzfrequenz und Herzrhythmus im Liegen' },
        { label: 'Dauer', wert: 'Die Messung dauert etwa 1 bis 5\u00a0Minuten' },
        {
          label: 'Vorbereitung',
          wert: 'Keine; bei starker Behaarung werden die Stellen für die Elektroden rasiert',
        },
      ],
      kosten: 'beides',
      kostenHinweis:
        'Kassenleistung, wenn die Untersuchung medizinisch begründet ist – zum Beispiel bei Beschwerden. Ohne medizinischen Anlass und bei Eignungsuntersuchungen ist das EKG eine Selbstzahlerleistung.',
      pruefen:
        'Bietet die Praxis das EKG auch ohne medizinischen Anlass als Selbstzahlerleistung an? Ein Langzeit-EKG ist im KV-Register nicht hinterlegt und deshalb nicht genannt.',
    },
    {
      slug: 'belastungs-ekg',
      titel: 'Belastungs-EKG',
      kurz: 'EKG unter körperlicher Anstrengung: Es zeigt, wie Ihr Herz arbeitet, wenn Sie sich belasten.',
      text: [
        'Beim Belastungs-EKG zeichnen wir die Herzströme auf, während Sie sich körperlich anstrengen – in der Regel auf einem Fahrrad-Ergometer. Die Belastung wird dabei nach und nach gesteigert: Die Pedale lassen sich immer schwerer treten.',
        'Währenddessen behalten wir das EKG im Blick und messen regelmäßig Ihren Blutdruck. Zeigen sich Veränderungen im EKG, beenden wir die Belastung. Sagen Sie uns bitte auch sofort, wenn Sie sich unwohl fühlen.',
      ],
      fakten: [
        {
          label: 'Was wird gemacht',
          wert: 'EKG und Blutdruckmessung bei ansteigender körperlicher Belastung',
        },
        {
          label: 'Vorbereitung',
          wert: 'Was Sie mitbringen und vorher beachten sollten, erfahren Sie bei der Terminvereinbarung',
        },
      ],
      kosten: 'beides',
      kostenHinweis:
        'Kassenleistung, wenn die Untersuchung medizinisch begründet ist. Ohne medizinischen Anlass und bei Eignungsuntersuchungen ist das Belastungs-EKG eine Selbstzahlerleistung.',
      pruefen:
        'Gerät und Ablauf bestätigen (Fahrrad-Ergometer?). Dauer, Kleidung (z.\u00a0B. Sportschuhe) und Vorbereitung (Essen, Medikamente) nennt keine offizielle Quelle; diese Angaben müssen von der Praxis kommen. Bietet die Praxis das Belastungs-EKG auch ohne medizinischen Anlass als Selbstzahlerleistung an?',
    },
    {
      slug: 'blutuntersuchung',
      titel: 'Blutuntersuchungen',
      kurz: 'Blutwerte geben Hinweise, zum Beispiel zu Blutzucker und Blutfetten – wir ordnen sie gemeinsam mit Ihnen ein.',
      text: [
        'Blutuntersuchungen geben uns wichtige Hinweise – zum Beispiel zu Blutzucker und Blutfetten. Das Blut nehmen wir in der Praxis ab; anschließend wird es im Labor untersucht.',
        'Ein einzelner Wert lässt meist noch nicht auf eine Krankheit schließen. Ernährung, Sport und Medikamente können Blutwerte beeinflussen, und die Normalbereiche unterscheiden sich je nach Labor. Deshalb sehen wir uns Ihre Werte immer im Zusammenhang an und ordnen sie für Sie ein.',
      ],
      fakten: [
        {
          label: 'Vorbereitung',
          wert: 'Ob Sie nüchtern kommen sollten, erfahren Sie bei der Terminvereinbarung; manche Werte steigen nach dem Essen an',
        },
        {
          label: 'Ergebnisse',
          wert: 'Wie und wann Sie Ihre Werte erfahren, vereinbaren wir bei der Blutabnahme',
        },
        {
          label: 'Im Check-up enthalten',
          wert: 'Ab 35\u00a0Jahren Blutfette und Nüchternblutzucker, einmalig ein Test auf Hepatitis\u00a0B und C',
        },
      ],
      kosten: 'beides',
      kostenHinweis:
        'Kassenleistung, wenn die Untersuchung medizinisch begründet ist oder zum Check-up gehört. Blutwerte auf eigenen Wunsch ohne medizinischen Anlass sind Selbstzahlerleistungen.',
      pruefen:
        'Bitte ergänzen: Zeiten für Blutabnahmen, Weg der Befundmitteilung (Folgetermin, Telefon, App) und übliche Dauer bis zum Ergebnis. Welche Werte bestimmt die Praxis selbst, was geht an ein Fremdlabor? Bietet die Praxis Laborwerte auf Wunsch an, und rechnet dann das Labor getrennt ab?',
    },
    {
      slug: 'urinuntersuchung',
      titel: 'Urinuntersuchung',
      kurz: 'Ein Teststreifen prüft den Urin unter anderem auf Eiweiß, Zucker, Blut und Hinweise auf eine Infektion.',
      text: [
        'Für die Untersuchung geben Sie eine Urinprobe ab. Mit einem Teststreifen prüfen wir sie unter anderem auf Eiweiß, Zucker, rote und weiße Blutkörperchen sowie Nitrit. Weiße Blutkörperchen und Nitrit können auf eine bakterielle Infektion hinweisen. Wie Sie die Probe abgeben, erklären wir Ihnen in der Praxis.',
        'Der Urintest gehört ab 35\u00a0Jahren zum Gesundheits-Check-up. Außerdem setzen wir ihn ein, wenn Beschwerden abgeklärt werden sollen. Das Ergebnis besprechen wir mit Ihnen.',
      ],
      fakten: [
        {
          label: 'Was wird gemacht',
          wert: 'Untersuchung mit Teststreifen auf Eiweiß, Zucker, rote und weiße Blutkörperchen und Nitrit',
        },
        { label: 'Im Check-up enthalten', wert: 'Ab 35\u00a0Jahren' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung bei medizinischem Anlass und als Teil des Check-ups ab 35\u00a0Jahren.',
      pruefen:
        'Ablauf bestätigen: Wird die Probe in der Praxis gewonnen oder von zu Hause mitgebracht (Morgenurin, Mittelstrahl)? Finden weitergehende Urinuntersuchungen in der Praxis oder im Fremdlabor statt?',
    },
    {
      slug: 'dermatoskopie',
      titel: 'Dermatoskopie (Auflichtmikroskopie)',
      kurz: 'Muttermale und Hautveränderungen mit einer beleuchteten Lupe vergrößert betrachten.',
      text: [
        'Das Dermatoskop ist eine beleuchtete Lupe, die wir auf die Haut aufsetzen. Damit können wir Muttermale und andere Hautveränderungen vergrößert betrachten.',
        'Wir setzen die Dermatoskopie ein, wenn uns eine Hautstelle auffällt oder wenn Sie uns eine Veränderung zeigen möchten – zum Beispiel beim Hautkrebs-Screening. Auffällige Befunde lassen wir in einer hautärztlichen Praxis weiter abklären.',
      ],
      fakten: [
        { label: 'Was wird gemacht', wert: 'Betrachtung einzelner Hautstellen mit einer beleuchteten Lupe' },
        { label: 'Bei Auffälligkeiten', wert: 'Überweisung an eine hautärztliche Praxis' },
      ],
      kosten: 'beides',
      kostenHinweis:
        'Beim Hautkrebs-Screening ab 35\u00a0Jahren kann die Dermatoskopie Teil der Kassenleistung sein. Ob in anderen Fällen Kosten für Sie entstehen, sagen wir Ihnen vor der Untersuchung.',
      pruefen:
        'Bitte klären, wenn nötig mit der KV Hamburg: Bietet die Praxis die Dermatoskopie außerhalb des Kassen-Screenings als Selbstzahlerleistung an, und darf sie neben dem Screening privat berechnet werden? Seit dem 01.04.2020 ist sie fakultativer (nicht verpflichtender) Bestandteil der Screening-Ziffern. Das Hautkrebs-Screening ist laut KV-Register nur für eine der beiden Ärztinnen genehmigt.',
    },
  ],

  vorbereitung: [
    'Ob Sie nüchtern kommen sollten, sagen wir Ihnen bei der Terminvereinbarung. Das betrifft vor allem Blutabnahmen und den Ultraschall des Bauches.',
    'Für den Ultraschall der Harnblase sollte die Blase etwas gefüllt sein. Gehen Sie deshalb bitte nicht direkt vorher zur Toilette.',
    'Für ein Ruhe-EKG ist keine besondere Vorbereitung nötig.',
    'Bringen Sie frühere Befunde, Arztbriefe und eine Liste Ihrer Medikamente mit.',
  ],

  fragen: [
    {
      frage: 'Muss ich zur Untersuchung nüchtern kommen?',
      antwort: [
        'Das kommt auf die Untersuchung an. Für Blutabnahmen wird Nüchternheit oft empfohlen, weil manche Werte nach dem Essen ansteigen. Auch für den Ultraschall des Bauches kann es nötig sein, nüchtern zu kommen.',
        'Für ein Ruhe-EKG ist keine besondere Vorbereitung nötig. Was für Ihren Termin gilt, sagen wir Ihnen bei der Terminvereinbarung.',
      ],
      pruefen:
        'Praxisregel ergänzen: Wie viele Stunden nüchtern? Ist Wasser erlaubt? Was gilt für Medikamente am Morgen?',
    },
    {
      frage: 'Wie erfahre ich meine Ergebnisse?',
      antwort: [
        'Wir besprechen Ihre Ergebnisse mit Ihnen und ordnen sie ein. Manche Ergebnisse liegen sofort vor, zum Beispiel beim Ultraschall. Laborwerte brauchen etwas länger.',
        'Auf welchem Weg Sie Ihre Laborwerte erfahren, vereinbaren wir bei der Blutabnahme mit Ihnen.',
      ],
      pruefen:
        'Weg der Befundmitteilung festlegen (Folgetermin, Telefonzeit, App) und übliche Dauer bis zum Laborergebnis ergänzen. Meldet sich die Praxis bei auffälligen Werten von sich aus?',
    },
    {
      frage: 'Übernimmt meine Krankenkasse die Kosten?',
      antwort: [
        'Ist eine Untersuchung medizinisch notwendig, um Beschwerden oder einen Krankheitsverdacht abzuklären, ist sie für gesetzlich Versicherte eine Kassenleistung.',
        'Untersuchungen ohne medizinischen Anlass sind in der Regel Selbstzahlerleistungen – zum Beispiel ein Ultraschall auf eigenen Wunsch. Sie werden nach der Gebührenordnung für Ärzte (GOÄ) abgerechnet. Über die voraussichtlichen Kosten informieren wir Sie vorher schriftlich.',
      ],
      link: { label: 'Zu den Selbstzahlerleistungen', href: '/selbstzahler/' },
    },
    {
      frage: 'Kann ich Befunde aus anderen Praxen mitbringen?',
      antwort: [
        'Ja, gern. Frühere Befunde, Arztbriefe und Laborwerte helfen uns, Ihre Ergebnisse einzuordnen.',
        'Bringen Sie die Unterlagen zum Termin mit oder senden Sie sie uns vorab über das Formular im Bereich Service.',
      ],
      link: { label: 'Befunde senden', href: '/service/#befunde' },
    },
    {
      frage: 'Was passiert, wenn eine Untersuchung in der Praxis nicht ausreicht?',
      antwort: [
        'Dann besprechen wir mit Ihnen die nächsten Schritte. In der Regel überweisen wir Sie an eine Fachpraxis; die Überweisung erhalten Sie von uns.',
      ],
      link: { label: 'Mehr zu Überweisungen', href: '/service/#ueberweisung' },
    },
  ],

  /* SEO/GEO 25.11.2026: „Hamburg-Fuhlsbüttel“ (beide Suchwörter) und die Praxisart in Titel bzw. Beschreibung */
  seo: {
    title: 'Diagnostik: Ultraschall, EKG, Labor in Hamburg-Fuhlsbüttel',
    description:
      'Ultraschall von Schilddrüse, Bauch und Brustkorb, EKG, Belastungs-EKG, Blut- und Urinwerte: Diagnostik direkt in unserer Praxis in Hamburg-Fuhlsbüttel.',
  },

  offen: [
    'Leistungsumfang bestätigen: Ultraschall (Schilddrüse und Hals, Brustkorb, Bauch, Harnblase und Prostata, Gefäße), EKG, Belastungs-EKG, Blut- und Urinuntersuchungen, Dermatoskopie. Öffentlich belegt sind über das KV-Register nur die Ultraschall-Genehmigungen für Abdomen/Thorax und Schilddrüse (beide Ärztinnen) sowie Uro-Genitalorgane und Weichteile (eine Ärztin).',
    'Ultraschall der Gefäße: Im KV-Register ist dafür keine Genehmigung hinterlegt. Klären, ob und in welcher Form die Praxis die Untersuchung anbietet – sonst die Leistung streichen.',
    'Ultraschall der Prostata: Untersucht die Praxis durch die Bauchdecke oder vom Enddarm aus? Der Text lässt den Weg offen, weil die Quelle für die Prostata nur den Weg über den After beschreibt. Davon hängt auch ab, ob der Hinweis zur gefüllten Blase für die Prostata-Untersuchung gilt.',
    'Im KV-Register steht zusätzlich „Ultraschall (Weichteile)“. Er fehlt in der Leistungsliste aus dem Gespräch und ist deshalb nicht beschrieben. Aufnehmen?',
    'Lungenfunktion und Langzeit-EKG sind bewusst nicht aufgeführt (gestrichen bzw. nicht im KV-Register).',
    'Welche Untersuchungen bietet die Praxis ohne medizinischen Anlass als Selbstzahlerleistung an (Ultraschall, EKG, Belastungs-EKG, Laborwerte, Dermatoskopie)? Davon hängen die Kostenhinweise ab; sie müssen zur Seite Selbstzahlerleistungen passen.',
    'Praxisangaben fehlen: Zeiten für Blutabnahmen, Weg und Dauer der Befundmitteilung, Dauer und Vorbereitung beim Belastungs-EKG, Regeln zum Nüchternsein, eigenes Labor oder Fremdlabor.',
    'Fachliche Freigabe aller Texte durch die Ärztinnen, besonders der Organbeschreibungen beim Ultraschall. Für die Schilddrüse belegt die Quelle nur das Beispiel „vergrößerte Schilddrüse“.',
  ],
};
