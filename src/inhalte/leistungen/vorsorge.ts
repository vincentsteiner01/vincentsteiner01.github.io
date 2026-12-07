import type { Leistungsbereich } from '../typen';

/**
 * Leistungsbereich 01 – Vorsorge und Früherkennung (/leistungen/vorsorge/).
 *
 * Faktenstand: 16.11.2026. Quellen: recherche/medizin.md einschließlich
 * Gegenprüfung (G-BA-Richtlinien, BMG, KBV), recherche/praxis.md (KV-Register),
 * recherche/recht.md (HWG).
 *
 * Hinweise zur Pflege:
 * - Ansprüche, Altersgrenzen und Abstände gelten für gesetzlich Versicherte.
 * - Krebsfrüherkennung bewusst neutral beschrieben: was untersucht wird und
 *   wer Anspruch hat. Keine Wirk-, Erfolgs- oder Angstaussagen ergänzen.
 * - Keine Dauerangaben und keine Preise ergänzen, solange die Praxis sie
 *   nicht bestätigt hat. Orientierungswerte stehen in ../selbstzahler.ts.
 * - `pruefen` und `offen` werden nicht veröffentlicht.
 */
export const vorsorge: Leistungsbereich = {
  slug: 'vorsorge',
  nummer: '01',
  titel: 'Vorsorge und Früherkennung',
  claim: 'Regelmäßig nachsehen – auch ohne Beschwerden',
  teaser:
    'Check-up, Krebsfrüherkennung, Ultraschall der Bauchschlagader und J1: Wir erklären, welche Untersuchung Ihnen in welchem Alter zusteht, und nehmen uns Zeit dafür.',
  stichworte: [
    'Gesundheits-Check-up',
    'Hautkrebs-Screening',
    'Krebsfrüherkennung',
    'Ultraschall der Bauchschlagader',
    'Jugenduntersuchung J1',
  ],

  einleitung: [
    'Vorsorge heißt: nachsehen, bevor Beschwerden da sind. Gesetzlich Versicherte haben dafür Anspruch auf eine Reihe von Früherkennungsuntersuchungen. Welche das sind, hängt von Alter und Geschlecht ab.',
    'In unserer Hausarztpraxis in Hamburg-Fuhlsbüttel beraten wir Sie dazu, führen die Untersuchungen durch und besprechen die Ergebnisse mit Ihnen. Zu jeder Untersuchung sagen wir Ihnen offen, was sie zeigen kann und wo ihre Grenzen liegen. Ob Sie ein Angebot nutzen, entscheiden Sie selbst.',
  ],

  leistungen: [
    {
      slug: 'check-up',
      titel: 'Gesundheits-Check-up',
      kurz: 'Ausführliches Gespräch, körperliche Untersuchung und Blick in den Impfpass – ab 35\u00a0Jahren zusätzlich mit Blut- und Urinwerten.',
      text: [
        'Beim Gesundheits-Check-up nehmen wir uns Zeit für ein ausführliches Gespräch: über Ihre Vorgeschichte, Erkrankungen in Ihrer Familie und Ihre Lebensumstände. Dazu kommen eine körperliche Untersuchung von Kopf bis Fuß, die Blutdruckmessung und ein Blick in Ihren Impfpass.',
        'Ab 35\u00a0Jahren gehören Blut- und Urinwerte dazu: Blutfette, Nüchternblutzucker und ein Urintest mit Teststreifen. Einmalig können Sie sich ab 35\u00a0Jahren außerdem auf Hepatitis\u00a0B und Hepatitis\u00a0C testen lassen. Zwischen 18 und 34\u00a0Jahren wird Blut nur untersucht, wenn ein erhöhtes Risiko besteht – zum Beispiel bei starkem Übergewicht, Bluthochdruck oder bestimmten Erkrankungen in der Familie.',
        'Am Ende besprechen wir die Ergebnisse mit Ihnen und überlegen gemeinsam, was Sie für Ihre Gesundheit tun können. Bei Bedarf erhalten Sie eine Empfehlung für Präventionskurse Ihrer Krankenkasse.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Gesetzlich Versicherte ab 18\u00a0Jahren' },
        { label: 'Wie oft', wert: 'Einmalig zwischen 18 und 34\u00a0Jahren, ab 35\u00a0Jahren alle drei Jahre' },
        {
          label: 'Was wird gemacht',
          wert: 'Gespräch, körperliche Untersuchung, Blutdruckmessung, Impfpass-Kontrolle und Beratung; ab 35\u00a0Jahren Blutfette, Nüchternblutzucker und Urintest',
        },
        {
          label: 'Einmalig ab 35\u00a0Jahren',
          wert: 'Test auf Hepatitis\u00a0B und C; der Hepatitis-B-Test entfällt, wenn Sie dagegen geimpft sind',
        },
        { label: 'Vorbereitung', wert: 'Zur Blutabnahme nüchtern kommen, Impfpass mitbringen' },
        {
          label: 'Gut zu verbinden mit',
          wert: 'Hautkrebs-Screening; bei Männern ab 65\u00a0Jahren Ultraschall der Bauchschlagader',
        },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung: einmalig zwischen 18 und 34\u00a0Jahren, ab 35\u00a0Jahren alle drei Jahre.',
      pruefen:
        'Ablauf bestätigen: Finden Blutabnahme und Gespräch an einem oder an zwei Terminen statt? Wie lange dauert der Termin? Welche Regel gilt für das Nüchternsein (Stunden, Wasser, Medikamente)? Bietet die Praxis den Check-up außerhalb des Kassenintervalls als Selbstzahlerleistung an?',
    },
    {
      slug: 'hautkrebs-screening',
      titel: 'Hautkrebs-Screening',
      kurz: 'Untersuchung der gesamten Haut – für gesetzlich Versicherte ab 35\u00a0Jahren alle zwei Jahre.',
      text: [
        'Beim Hautkrebs-Screening sehen wir uns Ihre gesamte Haut in Ruhe an, einschließlich der Kopfhaut und der Hautfalten. Vorher stellen wir Ihnen einige gezielte Fragen – zum Beispiel zu Hautveränderungen, die Ihnen selbst aufgefallen sind.',
        'Anschließend besprechen wir mit Ihnen, was wir gesehen haben. Einzelne Stellen können wir zusätzlich mit dem Dermatoskop betrachten, einer beleuchteten Lupe. Fällt uns eine Hautstelle auf, überweisen wir Sie zur weiteren Abklärung an eine hautärztliche Praxis.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Gesetzlich Versicherte ab 35\u00a0Jahren' },
        { label: 'Wie oft', wert: 'Alle zwei Jahre' },
        {
          label: 'Was wird gemacht',
          wert: 'Kurzes Gespräch, Untersuchung der gesamten Haut einschließlich Kopfhaut und Hautfalten, Besprechung des Befunds',
        },
        { label: 'Bei Auffälligkeiten', wert: 'Überweisung an eine hautärztliche Praxis' },
        {
          label: 'Unter 35\u00a0Jahren',
          wert: 'Einige Krankenkassen übernehmen die Untersuchung auch für Jüngere – bitte fragen Sie vorab bei Ihrer Kasse nach',
        },
        { label: 'Gut zu verbinden mit', wert: 'Gesundheits-Check-up' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung ab 35\u00a0Jahren alle zwei Jahre.',
      pruefen:
        'Laut KV-Register (Stand 16.11.2026) ist das Hautkrebs-Screening nur für eine der beiden Ärztinnen genehmigt – Terminvergabe darauf abstimmen. Nimmt die Praxis an den Hamburger Sonderverträgen für Versicherte unter 35 teil (AOK Rheinland/Hamburg, BKK-Vertragsarbeitsgemeinschaft Nord, BIG direkt gesund)? Dann den Hinweis „Unter 35\u00a0Jahren“ konkreter fassen.',
    },
    {
      slug: 'prostata',
      titel: 'Krebsfrüherkennung für Männer',
      kurz: 'Jährliche Früherkennungsuntersuchung für Männer ab 45\u00a0Jahren – mit Gespräch und Abtasten der Prostata.',
      text: [
        'Männer ab 45\u00a0Jahren können einmal im Jahr eine Früherkennungsuntersuchung nutzen. Dazu gehören ein Gespräch, die Untersuchung der äußeren Geschlechtsorgane, das Abtasten der Prostata vom Enddarm aus und das Abtasten der benachbarten Lymphknoten.',
        'Wir erklären Ihnen vorab jeden Schritt und besprechen das Ergebnis direkt im Anschluss mit Ihnen.',
        'Der PSA-Test, eine Blutuntersuchung, gehört nicht zur gesetzlichen Früherkennung. Die Krankenkasse übernimmt ihn, wenn ein konkreter Krankheitsverdacht besteht. Zur Früherkennung ist er eine Selbstzahlerleistung. Ob der Test für Sie infrage kommt, besprechen wir offen mit Ihnen – mit seinen Vor- und Nachteilen.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Männer ab 45\u00a0Jahren' },
        { label: 'Wie oft', wert: 'Einmal im Jahr' },
        {
          label: 'Was wird gemacht',
          wert: 'Gespräch, Untersuchung der äußeren Geschlechtsorgane, Abtasten der Prostata und der Lymphknoten, Besprechung des Befunds',
        },
        { label: 'PSA-Test', wert: 'Nicht Teil der gesetzlichen Früherkennung; Beratung dazu im Termin' },
      ],
      kosten: 'kasse',
      kostenHinweis:
        'Kassenleistung für Männer ab 45\u00a0Jahren, einmal im Jahr. Der PSA-Test ist zur Früherkennung keine Kassenleistung.',
      pruefen:
        'Bietet die Praxis den PSA-Test als Selbstzahlerleistung an? Wenn nicht, den letzten Satz des dritten Absatzes („Ob der Test für Sie infrage kommt …“) und den Fakt „PSA-Test“ anpassen. Die PSA-Passage nach Erscheinen des IQWiG-Abschlussberichts zum PSA- und MRT-Screening (voraussichtlich 25.11.2026) und nach dem Beschluss des G-BA (spätestens Oktober 2027) gegenlesen.',
    },
    {
      slug: 'darmkrebs',
      titel: 'Darmkrebs-Früherkennung',
      kurz: 'Ab 50\u00a0Jahren: Beratung, Stuhltest für zu Hause und Überweisung zur Darmspiegelung.',
      text: [
        'Ab 50\u00a0Jahren können Frauen und Männer zwischen zwei Wegen wählen: einem Stuhltest alle zwei Jahre oder zwei Darmspiegelungen im Abstand von zehn Jahren. Wir beraten Sie zu beiden Möglichkeiten und besprechen mit Ihnen, was für und was gegen jeden Weg spricht.',
        'Den Stuhltest erhalten Sie bei uns. Die Probe entnehmen Sie zu Hause und geben sie möglichst innerhalb eines Tages wieder in der Praxis ab. Ist der Test auffällig, haben Sie Anspruch auf eine Darmspiegelung zur Abklärung.',
        'Die Darmspiegelung findet meist in einer Fachpraxis statt; die Überweisung dafür stellen wir Ihnen aus. Ihre Krankenkasse lädt Sie mit 50, 55, 60 und 65\u00a0Jahren zur Früherkennung ein. Der Anspruch besteht auch ohne Einladung.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Frauen und Männer ab 50\u00a0Jahren' },
        {
          label: 'Wie oft',
          wert: 'Stuhltest alle zwei Jahre oder zwei Darmspiegelungen im Abstand von zehn Jahren',
        },
        {
          label: 'Was wird gemacht',
          wert: 'Beratungsgespräch, Ausgabe und Rücknahme des Stuhltests, Überweisung zur Darmspiegelung',
        },
        {
          label: 'Stuhltest',
          wert: 'Probe zu Hause entnehmen und möglichst innerhalb eines Tages in der Praxis abgeben',
        },
        {
          label: 'Darmspiegelung',
          wert: 'Ambulant, meist in einer Fachpraxis; im Durchschnitt etwa 20 bis 30\u00a0Minuten; vorher wird der Darm mit einer Abführlösung gereinigt',
        },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung für Frauen und Männer ab 50\u00a0Jahren.',
      pruefen:
        'Ablauf bestätigen: Gibt die Praxis den Stuhltest aus und nimmt sie die Probe wieder an? Gibt es dafür feste Abgabezeiten (Abholung durch das Labor)? Stellt die Praxis die Überweisung zur Darmspiegelung aus?',
    },
    {
      slug: 'bauchaorta',
      titel: 'Ultraschall der Bauchschlagader',
      kurz: 'Einmalige Ultraschalluntersuchung der Bauchschlagader (Bauchaorta) für Männer ab 65\u00a0Jahren.',
      text: [
        'Männer ab 65\u00a0Jahren können einmalig ihre Bauchschlagader (Bauchaorta) per Ultraschall untersuchen lassen. Dabei messen wir den Durchmesser des Gefäßes. So lässt sich feststellen, ob die Bauchschlagader erweitert ist.',
        'Vor der Untersuchung erklären wir Ihnen, was sie zeigen kann und was nicht, und geben Ihnen die offizielle Versicherteninformation mit. Ist das Gefäß erweitert, besprechen wir mit Ihnen, welche Kontrollen sinnvoll sind.',
        'Für Frauen sieht die gesetzliche Krankenversicherung dieses Screening nicht vor.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Männer ab 65\u00a0Jahren' },
        { label: 'Wie oft', wert: 'Einmalig' },
        {
          label: 'Was wird gemacht',
          wert: 'Aufklärungsgespräch, Ultraschall des Bauches mit Messung der Bauchschlagader',
        },
        { label: 'Vorbereitung', wert: 'Ob Sie nüchtern kommen sollten, sagen wir Ihnen bei der Terminvereinbarung' },
        { label: 'Gut zu verbinden mit', wert: 'Gesundheits-Check-up' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung für Männer ab 65\u00a0Jahren, einmalig.',
      pruefen:
        'Bitte bestätigen, dass die Praxis das Screening als Kassenleistung erbringt. Im KV-Register gibt es dafür keinen eigenen Eintrag; hinterlegt ist bei beiden Ärztinnen die Genehmigung „Ultraschall (Abdomen und/oder Thorax)“. Dass das Screening darunter fällt, ist naheliegend, aber nicht belegt.',
    },
    {
      slug: 'j1',
      titel: 'Jugendgesundheitsuntersuchung J1',
      kurz: 'Gesundheitsuntersuchung für Jugendliche zwischen 12 und 14\u00a0Jahren – mit vertraulichem Gespräch und Blick auf den Impfschutz.',
      text: [
        'Zwischen 12 und 14\u00a0Jahren steht die J1 an, eine Gesundheitsuntersuchung speziell für Jugendliche. Wir messen Größe, Gewicht und Blutdruck, untersuchen Hals-, Brust- und Bauchorgane, achten auf die körperliche Entwicklung und die Haltung und sehen uns den Impfpass an.',
        'Genauso wichtig ist das Gespräch: über die Schule, das seelische Befinden und Themen wie Rauchen, Alkohol oder Drogen. Das Gespräch ist vertraulich, denn die ärztliche Schweigepflicht gilt auch bei Jugendlichen. Die Jugendlichen entscheiden selbst, ob eine Begleitperson mit ins Sprechzimmer kommt.',
        'Fehlende Impfungen können nachgeholt werden; dafür ist das Einverständnis der Eltern nötig. Einige Krankenkassen bieten für 16- und 17-Jährige zusätzlich eine J2 an. Sie ist keine Regelleistung – fragen Sie dazu bitte Ihre Krankenkasse.',
      ],
      fakten: [
        {
          label: 'Für wen',
          wert: 'Jugendliche ab dem 12.\u00a0Geburtstag bis zum Tag vor dem 15.\u00a0Geburtstag',
        },
        { label: 'Wie oft', wert: 'Einmalig' },
        {
          label: 'Was wird gemacht',
          wert: 'Vertrauliches Gespräch, körperliche Untersuchung, Größe, Gewicht, Blutdruck, Impfpass-Kontrolle',
        },
        { label: 'Mitbringen', wert: 'Gesundheitskarte, Impfpass und, falls vorhanden, das gelbe Untersuchungsheft' },
        {
          label: 'Begleitung',
          wert: 'Die Jugendlichen entscheiden selbst, ob jemand mit ins Sprechzimmer kommt',
        },
      ],
      kosten: 'kasse',
      kostenHinweis:
        'Die J1 ist Kassenleistung. Die J2 für 16- und 17-Jährige übernehmen nur einige Krankenkassen.',
      pruefen:
        'Bietet die Praxis die J1 an, und ab welchem Alter behandelt sie Jugendliche? J2: Nimmt die Praxis am Vertrag der KV Hamburg mit der TK teil (belegt nur für den Stand Januar 2026)? Wenn die J2 nicht angeboten wird, die beiden J2-Sätze und den zweiten Satz im Kostenhinweis streichen.',
    },
  ],

  vorbereitung: [
    'Sagen Sie uns bei der Terminvereinbarung, welche Untersuchungen Sie verbinden möchten. Dann planen wir genug Zeit ein.',
    'Kommen Sie zur Blutabnahme bitte nüchtern.',
    'Bringen Sie Ihre Gesundheitskarte und Ihren Impfpass mit.',
    'Notieren Sie sich vorab, welche Medikamente Sie einnehmen und welche Erkrankungen es in Ihrer Familie gibt.',
  ],

  fragen: [
    {
      frage: 'Welche Vorsorgeuntersuchungen stehen mir zu?',
      antwort: [
        'Das hängt von Ihrem Alter und Ihrem Geschlecht ab. Gesetzlich Versicherte können zwischen 18 und 34\u00a0Jahren einmal und ab 35\u00a0Jahren alle drei Jahre zum Gesundheits-Check-up kommen. Ab 35\u00a0Jahren kommt alle zwei Jahre das Hautkrebs-Screening dazu.',
        'Männer haben ab 45\u00a0Jahren einmal im Jahr Anspruch auf die Krebsfrüherkennung und ab 65\u00a0Jahren einmalig auf einen Ultraschall der Bauchschlagader. Die Darmkrebs-Früherkennung steht Frauen und Männern ab 50\u00a0Jahren offen. Für Jugendliche zwischen 12 und 14\u00a0Jahren gibt es die J1.',
        'Weitere Früherkennungsuntersuchungen kommen hinzu, etwa in der frauenärztlichen Praxis. Wenn Sie unsicher sind, was bei Ihnen ansteht, sprechen Sie uns an.',
      ],
    },
    {
      frage: 'Kann ich mehrere Untersuchungen an einem Termin verbinden?',
      antwort: [
        'Grundsätzlich ja. Check-up und Hautkrebs-Screening lassen sich verbinden, bei Männern ab 65\u00a0Jahren auch der Ultraschall der Bauchschlagader.',
        'Sagen Sie uns bitte schon bei der Terminvereinbarung, welche Untersuchungen Sie wünschen. Dann planen wir genug Zeit ein.',
      ],
      link: { label: 'Termin vereinbaren', href: '/kontakt/#termin' },
      pruefen:
        'Bestätigen, dass die Praxis diese Untersuchungen an einem Termin verbindet. Das Hautkrebs-Screening ist laut KV-Register nur für eine der beiden Ärztinnen genehmigt.',
    },
    {
      frage: 'Muss ich zum Check-up nüchtern kommen?',
      antwort: [
        'Wenn Blut abgenommen wird, kommen Sie bitte nüchtern. Das ist wichtig, damit sich unter anderem der Blutzucker beurteilen lässt.',
        'Was das für Essen, Trinken und Ihre Medikamente am Morgen bedeutet, besprechen wir mit Ihnen bei der Terminvereinbarung. Bringen Sie außerdem Ihren Impfpass mit.',
      ],
      pruefen:
        'Praxisregel ergänzen: Wie viele Stunden nüchtern? Ist Wasser erlaubt? Was gilt für Medikamente, zum Beispiel bei Diabetes?',
    },
    {
      frage: 'Was kostet mich die Vorsorge?',
      antwort: [
        'Die hier beschriebenen Früherkennungsuntersuchungen sind für gesetzlich Versicherte Kassenleistungen – innerhalb der genannten Altersgrenzen und Abstände. Sie brauchen dafür nur Ihre Gesundheitskarte.',
        'Wünschen Sie eine Untersuchung früher oder häufiger oder eine zusätzliche Leistung wie den PSA-Test, ist das in der Regel eine Selbstzahlerleistung. Sie wird nach der Gebührenordnung für Ärzte (GOÄ) abgerechnet. Über die voraussichtlichen Kosten informieren wir Sie vorher schriftlich.',
        'Wenn Sie privat versichert sind, richtet sich die Erstattung nach Ihrem Tarif.',
      ],
      link: { label: 'Zu den Selbstzahlerleistungen', href: '/selbstzahler/' },
      pruefen:
        'Bietet die Praxis Untersuchungen außerhalb der Kassenintervalle (Check-up, Hautkrebs-Screening) und den PSA-Test als Selbstzahlerleistung an? Wenn nicht, den zweiten Absatz und den Link streichen. „In der Regel“ steht dort, weil einige Krankenkassen das Hautkrebs-Screening auch unter 35\u00a0Jahren übernehmen.',
    },
    {
      frage: 'Ich habe Beschwerden. Soll ich bis zum nächsten Check-up warten?',
      antwort: [
        'Nein. Der Check-up dient der Früherkennung. Um Beschwerden abzuklären, ist er nicht gedacht. Wenn Sie sich krank fühlen oder Ihnen etwas Sorgen macht, haben Sie unabhängig davon Anspruch auf eine Untersuchung.',
        'Rufen Sie uns in diesem Fall bitte an oder vereinbaren Sie einen Termin.',
      ],
      link: { label: 'Bei akuten Beschwerden', href: '/leistungen/akut/' },
    },
  ],

  /* SEO/GEO 25.11.2026: „Gesundheits-Check-up“ vorn im Titel; „Krebs“ nur in der Beschreibung, nie im Titel (§ 12 HWG, Reichweite ungeklärt) */
  seo: {
    title: 'Gesundheits-Check-up und Vorsorge in Hamburg-Fuhlsbüttel',
    description:
      'Gesundheits-Check-up, Hautkrebs-Screening, Krebsfrüherkennung, Ultraschall der Bauchschlagader und J1 in unserer Hausarztpraxis in Hamburg-Fuhlsbüttel.',
  },

  offen: [
    'Angebot bestätigen: Führt die Praxis alle sechs Untersuchungen durch (Check-up, Hautkrebs-Screening, Krebsfrüherkennung für Männer, Darmkrebs-Früherkennung mit Stuhltest, Ultraschall der Bauchschlagader, J1)? Öffentlich belegt ist über das KV-Register nur das Hautkrebs-Screening ab 35.',
    'Hautkrebs-Screening: Die KV-Genehmigung ist nur für eine der beiden Ärztinnen hinterlegt. Terminvergabe und Vertretung klären.',
    'Im KV-Register steht zusätzlich „Lungenkrebs-Screening (Erstberatung)“. Die Früherkennung per Niedrigdosis-CT gibt es seit April 2026 für starke Raucherinnen und Raucher von 50 bis 75\u00a0Jahren. Soll das Eingangsgespräch als weitere Leistung auf die Seite?',
    'Sonderverträge in Hamburg klären: Hautkrebs-Screening unter 35 (AOK Rheinland/Hamburg, BKK-Vertragsarbeitsgemeinschaft Nord, BIG direkt gesund) und J2 (TK). Nimmt die Praxis teil?',
    'PSA-Test: Wird er als Selbstzahlerleistung angeboten? Der IQWiG-Abschlussbericht zum PSA- und MRT-Screening erscheint voraussichtlich am 25.11.2026 – Text danach gegenlesen.',
    'Ist mit „Jugendvorsorgeuntersuchung“ aus dem Gespräch nur die J1 gemeint oder auch die Untersuchung nach dem Jugendarbeitsschutzgesetz? Letztere ist hier nicht beschrieben.',
    'Dauer der Termine (Check-up, Hautkrebs-Screening, J1) und praxiseigene Vorbereitungshinweise fehlen. Keine offizielle Quelle nennt sie; deshalb stehen sie nicht im Text.',
    'Pflege: Der G-BA überprüft seit dem 15.10.2026 den Check-up und das Hautkrebs-Screening (Abschluss bis Ende 2027). Die Neufassung der Richtlinie zur J1 (Beschluss vom 20.08.2026) ist noch nicht in Kraft. Eine Änderung der Krebsfrüherkennungs-Richtlinie soll zum 01.01.2027 in Kraft treten. Die Ansprüche gelten bis dahin unverändert; Texte danach prüfen.',
    'Recht: Ob schon die Nennung von Krebsfrüherkennung im Leistungsspektrum unter §\u00a012 Abs.\u00a02 HWG fällt, ist nicht geklärt. Die Texte beschreiben die Untersuchungen deshalb nur sachlich. Im Zweifel die Rechtsabteilung der Ärztekammer Hamburg fragen.',
    'Stand-Hinweis: Die Recherche empfiehlt, bei Check-up, Hautkrebs-Screening und Krebsfrüherkennung für Männer einen sichtbaren Stand (Monat und Jahr) zu zeigen. Das Datenmodell hat dafür kein Feld – mit dem Template klären.',
    'Fachliche Freigabe aller Texte durch die Ärztinnen.',
  ],
};
