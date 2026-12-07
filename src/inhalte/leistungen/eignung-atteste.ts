import type { Leistungsbereich } from '../typen';

/**
 * Leistungsbereich 05: Eignungsuntersuchungen und Atteste (/leistungen/eignung-atteste/).
 *
 * Quellen: recherche/medizin.md (Abschnitt 5 und Gegenprüfung), recherche/igel.md
 * (Abschnitte 4 A und B), recherche/faq.md (2.2), recherche/recht.md (Abschnitt 3).
 *
 * Hinweise für die Pflege:
 * - Alle drei Leistungen sind Selbstzahlerleistungen nach GOÄ. Beträge stehen
 *   bewusst nur in src/inhalte/selbstzahler.ts, hier wird darauf verwiesen.
 * - Tauchtauglichkeit: Der Text beschreibt, was die Fachgesellschaft GTÜM
 *   vorsieht, behauptet aber nicht, dass die Praxis jede Teiluntersuchung
 *   (insbesondere die Lungenfunktion) selbst durchführt. Siehe `pruefen`.
 * - Führerschein: Nur die Bescheinigung nach Anlage 5 Nr. 1 FeV. Sehvermögen
 *   und Leistungstests der Klasse D erfolgen an anderer Stelle.
 */
export const eignungAtteste: Leistungsbereich = {
  slug: 'eignung-atteste',
  nummer: '05',
  titel: 'Eignungsuntersuchungen und Atteste',
  claim: 'Für Tauchsport, Führerschein, Schule und Beruf',
  teaser:
    'Tauchtauglichkeit, ärztliche Untersuchung für den Lkw- und Busführerschein, Atteste für Schule, Studium und Beruf – in der Regel als Selbstzahlerleistung.',
  stichworte: [
    'Tauchtauglichkeit',
    'Lkw- und Busführerschein',
    'Atteste für Schule und Studium',
    'Bescheinigungen für den Beruf',
  ],
  einleitung: [
    'Manchmal brauchen Sie von uns kein Rezept, sondern eine Bescheinigung: für den Tauchkurs, für den Lkw- oder Busführerschein, für Schule, Hochschule oder Arbeitgeber. In unserer Hausarztpraxis in Hamburg-Fuhlsbüttel untersuchen wir Sie dafür und halten das Ergebnis schriftlich fest.',
    'Diese Untersuchungen und Bescheinigungen sind in der Regel keine Leistungen der gesetzlichen Krankenkassen. Wir berechnen sie nach der Gebührenordnung für Ärzte (GOÄ) und informieren Sie vorab schriftlich über die voraussichtlichen Kosten. Orientierungspreise finden Sie in unserer Kostenübersicht für Selbstzahler.',
  ],
  leistungen: [
    {
      slug: 'tauchtauglichkeit',
      titel: 'Tauchtauglichkeitsuntersuchung',
      kurz: 'Ärztliche Untersuchung und Bescheinigung für alle, die tauchen oder mit dem Tauchen beginnen möchten.',
      text: [
        'Bei der Tauchtauglichkeitsuntersuchung prüfen wir, ob aus ärztlicher Sicht etwas gegen das Tauchen spricht. Das Ergebnis halten wir in einer Bescheinigung fest, die Sie zum Beispiel bei Ihrer Tauchschule oder Ihrem Verein vorlegen können. Ob Sie tauchtauglich sind, zeigt erst die Untersuchung.',
        'Für Inhalt und Abstände der Untersuchung gibt es Empfehlungen der Gesellschaft für Tauch- und Überdruckmedizin (GTÜM). Demnach gehören zur Untersuchung ein Gespräch über Ihre gesundheitliche Vorgeschichte, eine körperliche Untersuchung einschließlich des Nervensystems, der Blick auf die Trommelfelle, ein EKG in Ruhe (Aufzeichnung der Herzströme) und eine Prüfung der Lungenfunktion. Ab 40\u00a0Jahren sehen die Empfehlungen zusätzlich ein Belastungs-EKG vor, also ein EKG unter körperlicher Anstrengung.',
        'Welche dieser Untersuchungen wir in unserer Praxis durchführen und ob für einzelne – zum Beispiel die Prüfung der Lungenfunktion – ein Termin an anderer Stelle nötig ist, besprechen wir mit Ihnen bei der Terminvereinbarung.',
      ],
      fakten: [
        {
          label: 'Wie oft',
          wert: 'Laut GTÜM mit 16–39\u00a0Jahren spätestens alle drei Jahre, ab 40\u00a0Jahren sowie mit 8–15\u00a0Jahren jährlich',
        },
        {
          label: 'Umfang',
          wert: 'Richtet sich nach Alter und Vorgeschichte; Einzelheiten klären wir bei der Terminvereinbarung',
        },
        {
          label: 'Mitbringen',
          wert: 'Formular Ihrer Tauchschule oder Ihres Verbands, falls vorhanden; Medikamentenliste und Vorbefunde',
        },
      ],
      kosten: 'selbstzahler',
      kostenHinweis: 'Nach GOÄ – Orientierungspreise in der Kostenübersicht für Selbstzahler',
      pruefen:
        'Untersuchungsumfang bestätigen. Die GTÜM sieht Ruhe-EKG und Lungenfunktion (Spirometrie) als feste Bestandteile vor, ab 40\u00a0Jahren zusätzlich ein Belastungs-EKG (im aktuellen GTÜM-Untersuchungsbogen „ab 40. Lebensjahr obligat“, in der älteren Abrechnungsempfehlung „empfohlen“). Die Lungenfunktion wurde als Praxisleistung gestrichen: Wird sie für die Tauchtauglichkeit trotzdem im Haus gemessen, extern eingeholt, oder untersucht die Praxis nicht vollständig nach GTÜM? Laut GTÜM dürfen ihre Tauglichkeitszertifikate nur Ärztinnen und Ärzte ausstellen, die sich an ihre Empfehlungen halten. Deshalb nennt der Text die Lungenfunktion nur als Empfehlung der GTÜM und weist darauf hin, dass einzelne Teile an anderer Stelle nötig sein können; die Faktenbox nennt den Umfang bewusst nur allgemein. Je nach Antwort den zweiten und dritten Absatz sowie den Fakt „Umfang“ anpassen. Außerdem: Belastungs-EKG im Haus? Werden auch Kinder und Jugendliche von 8 bis 15\u00a0Jahren untersucht (sonst den Hinweis streichen)? Mitbring-Liste bestätigen.',
    },
    {
      slug: 'fuehrerschein-lkw-bus',
      titel: 'Führerschein-Untersuchung für Lkw und Bus (Klassen C und D)',
      kurz: 'Ärztliche Untersuchung mit Bescheinigung nach Anlage\u00a05 der Fahrerlaubnis-Verordnung – für Erteilung und Verlängerung.',
      text: [
        'Für die Führerscheinklassen C, C1, CE und C1E (Lkw) sowie D, D1, DE und D1E (Bus) brauchen Sie eine ärztliche Bescheinigung – wenn Sie die Fahrerlaubnis beantragen und bei jeder Verlängerung. Grundlage ist Anlage\u00a05 der Fahrerlaubnis-Verordnung (FeV). Wir führen die Untersuchung durch und tragen das Ergebnis in den amtlichen Vordruck ein.',
        'Was untersucht wird, gibt der Vordruck vor. Wir fragen nach Ihrer gesundheitlichen Vorgeschichte, messen Größe, Gewicht, Blutdruck und Puls, untersuchen den Urin und prüfen Ihr Gehör. Außerdem geht es um Herz und Kreislauf, Blut, Nieren, Stoffwechsel (zum Beispiel Diabetes), Nervensystem, seelische Erkrankungen, Sucht und Tagesschläfrigkeit.',
        'Wichtig für Ihre Planung: Den Nachweis über Ihr Sehvermögen stellen wir nicht aus. Sie erhalten ihn gesondert, zum Beispiel in einer augenärztlichen Praxis. Für die Busklassen ist bei der Erteilung und bei Verlängerungen ab 50\u00a0Jahren außerdem ein Gutachten über Belastbarkeit, Orientierung, Konzentration, Aufmerksamkeit und Reaktion nötig. Das erstellen Ärztinnen und Ärzte für Arbeits- oder Betriebsmedizin oder eine amtlich anerkannte Begutachtungsstelle für Fahreignung.',
      ],
      fakten: [
        {
          label: 'Für wen',
          wert: 'Klassen C, C1, CE, C1E (Lkw) und D, D1, DE, D1E (Bus) – bei Erteilung und Verlängerung',
        },
        {
          label: 'Wie oft',
          wert: 'Die Fahrerlaubnis wird für längstens fünf Jahre erteilt; für jede Verlängerung ist eine neue Bescheinigung nötig',
        },
        {
          label: 'Gültigkeit',
          wert: 'Bei Antragstellung darf die ärztliche Bescheinigung höchstens ein Jahr alt sein, der Sehnachweis höchstens zwei Jahre',
        },
        {
          label: 'Antrag',
          wert: 'Die Verlängerung können Sie frühestens sechs Monate vor Ablauf beantragen',
        },
        {
          label: 'Mitbringen',
          wert: 'Amtlicher Vordruck, falls Sie ihn schon haben; Ausweis, Medikamentenliste und Vorbefunde',
        },
        {
          label: 'Nicht bei uns',
          wert: 'Nachweis über das Sehvermögen; Gutachten zu den Leistungstests für die Busklassen',
        },
      ],
      kosten: 'selbstzahler',
      kostenHinweis: 'Nach GOÄ – Orientierungspreise in der Kostenübersicht für Selbstzahler',
      pruefen:
        'Bitte bestätigen: (1) Umfang in der Praxis – mit oder ohne EKG und Labor, Urinuntersuchung im Haus? (2) Liegt der amtliche Vordruck nach Anlage\u00a05 FeV in der Praxis vor, oder bringen Patientinnen und Patienten ihn mit? (3) Keine der Ärztinnen führt Arbeits- oder Betriebsmedizin – nur dann stimmt der Satz, dass der Sehnachweis nicht in der Praxis ausgestellt wird. (4) Akzeptiert die Hamburger Fahrerlaubnisbehörde (LBV) die Bescheinigung jeder approbierten Ärztin? Das folgt aus dem Wortlaut der FeV, ist laut Recherche aber nicht gesondert bestätigt. (5) Mitbring-Liste und Dauer des Termins.',
    },
    {
      slug: 'atteste',
      titel: 'Atteste und Bescheinigungen für Schule, Studium und Beruf',
      kurz: 'Ärztliche Bescheinigungen, zum Beispiel zur Sporttauglichkeit, bei Prüfungsunfähigkeit oder zur Einstellung.',
      text: [
        'Schulen, Hochschulen, Sportvereine und Arbeitgeber verlangen manchmal eine ärztliche Bescheinigung – zum Beispiel zur Sporttauglichkeit, bei Prüfungsunfähigkeit oder im Rahmen einer Einstellungsuntersuchung. Was wir bescheinigen, richtet sich nach dem, was wir im Gespräch und in der Untersuchung feststellen.',
        'Sagen Sie uns am besten schon bei der Terminvereinbarung, wofür Sie das Attest benötigen und bis wann. Bringen Sie vorhandene Formulare mit. Je nach Anlass genügt ein kurzes Gespräch, oder es ist eine Untersuchung nötig.',
        'Was ein Attest kostet, richtet sich nach Umfang und Aufwand. Die Krankschreibung für Ihren Arbeitgeber gehört nicht zu den Selbstzahlerleistungen – sie ist eine Kassenleistung.',
      ],
      fakten: [
        {
          label: 'Beispiele',
          wert: 'Sporttauglichkeit, Prüfungsunfähigkeit, Bescheinigungen für Schule und Hochschule, Einstellungsuntersuchung',
        },
        {
          label: 'Mitbringen',
          wert: 'Formular oder Schreiben der Stelle, die das Attest verlangt',
        },
      ],
      kosten: 'selbstzahler',
      kostenHinweis: 'Nach GOÄ, in der Regel keine Kassenleistung – Orientierungspreise in der Kostenübersicht für Selbstzahler',
      pruefen:
        'Bitte bestätigen: Welche Atteste stellt die Praxis tatsächlich aus (Sporttauglichkeit, auch mit Belastungs-EKG? Prüfungsunfähigkeit? Einstellungsuntersuchung?) – nicht Zutreffendes aus den Beispielen streichen. Wie lange dauert die Bearbeitung? Wer erhält bei Einstellungsuntersuchungen die Rechnung, Arbeitgeber oder Patientin bzw. Patient?',
    },
  ],
  vorbereitung: [
    'Vereinbaren Sie bitte einen Termin und nennen Sie dabei den Anlass. So können wir genug Zeit einplanen.',
    'Bringen Sie vorhandene Formulare mit – etwa den Vordruck der Fahrerlaubnisbehörde, das Formular Ihrer Tauchschule oder das Schreiben von Schule, Hochschule oder Arbeitgeber.',
    'Hilfreich sind außerdem Ihr Ausweis, eine Liste Ihrer Medikamente und vorhandene Befunde, zum Beispiel Arztbriefe oder frühere Bescheinigungen.',
    'Die Kosten besprechen wir vor der Untersuchung mit Ihnen. Sie erhalten vorab eine schriftliche Kosteninformation und anschließend eine Rechnung nach GOÄ.',
  ],
  fragen: [
    {
      frage: 'Was kosten Eignungsuntersuchungen und Atteste?',
      antwort: [
        'Eignungsuntersuchungen und Atteste gehören in der Regel nicht zum Leistungskatalog der gesetzlichen Krankenkassen. Wir berechnen sie nach der Gebührenordnung für Ärzte (GOÄ). Der Betrag hängt davon ab, was im Einzelfall untersucht und bescheinigt wird.',
        'Vor der Untersuchung informieren wir Sie schriftlich über die voraussichtlichen Kosten. Orientierungspreise finden Sie in unserer Kostenübersicht für Selbstzahler.',
        'Manche Krankenkassen beteiligen sich freiwillig an sportmedizinischen Untersuchungen. Ob das für Sie gilt, erfahren Sie bei Ihrer Krankenkasse.',
      ],
      link: { label: 'Zur Kostenübersicht für Selbstzahler', href: '/selbstzahler/' },
    },
    {
      frage: 'Stellen Sie auch den Nachweis über das Sehvermögen für den Lkw- oder Busführerschein aus?',
      antwort: [
        'Nein. Diesen Nachweis dürfen nur bestimmte Stellen ausstellen, zum Beispiel augenärztliche Praxen oder Ärztinnen und Ärzte für Arbeits- oder Betriebsmedizin. Bei uns erhalten Sie die Bescheinigung über die ärztliche Untersuchung nach Anlage\u00a05 der Fahrerlaubnis-Verordnung.',
        'Für den Antrag bei der Fahrerlaubnisbehörde brauchen Sie beide Nachweise. Die ärztliche Bescheinigung darf dann höchstens ein Jahr alt sein, der Sehnachweis höchstens zwei Jahre.',
      ],
      pruefen:
        'Bestätigen, dass keine der Ärztinnen die Gebietsbezeichnung Arbeitsmedizin oder die Zusatzbezeichnung Betriebsmedizin führt. Nur dann ist das „Nein“ richtig.',
    },
    {
      frage: 'Wie oft sollte ich meine Tauchtauglichkeit untersuchen lassen?',
      antwort: [
        'Die Gesellschaft für Tauch- und Überdruckmedizin (GTÜM) empfiehlt die Untersuchung von 16 bis 39\u00a0Jahren spätestens alle drei Jahre. Ab 40\u00a0Jahren empfiehlt sie eine Untersuchung pro Jahr, ebenso für Kinder und Jugendliche von 8 bis 15\u00a0Jahren.',
        'Verlangt Ihre Tauchschule, Ihr Verband oder Ihr Reiseveranstalter ein bestimmtes Formular, bringen Sie es bitte zum Termin mit.',
      ],
    },
    {
      frage: 'Was brauchen Sie von mir für ein Attest, und wie lange dauert es?',
      antwort: [
        'Bitte bringen Sie das Formular oder das Schreiben der Stelle mit, die das Attest verlangt, und sagen Sie uns, bis wann Sie es benötigen. Je nach Anlass ist dafür eine Untersuchung nötig.',
        'Wie schnell ein Attest fertig ist, hängt von Anlass und Umfang ab. Melden Sie sich deshalb am besten früh bei uns.',
      ],
      pruefen:
        'Bearbeitungszeit für Atteste (in Werktagen) und gewünschten Anfrageweg bestätigen: nur im Termin, telefonisch oder auch über das Formular im Bereich Service?',
    },
  ],
  /* SEO/GEO 25.11.2026: die zwei konkreten Suchen im Titel (61 Zeichen, pruefe-build erlaubt 65), „Atteste“ in H1 und Beschreibung;
     kein „Taucherärztin“, keine GTÜM, kein „Sportattest“, solange die Praxis das nicht bestätigt */
  seo: {
    title: 'Tauchtauglichkeit und Lkw-Führerschein in Hamburg-Fuhlsbüttel',
    description:
      'Tauchtauglichkeit, Untersuchung für den Lkw- und Busführerschein, Atteste für Schule, Studium und Beruf – in unserer Hausarztpraxis in Hamburg-Fuhlsbüttel.',
  },
  offen: [
    'Tauchtauglichkeit: Untersucht die Praxis nach den Empfehlungen der GTÜM? Die Lungenfunktion (laut GTÜM fester Bestandteil) wurde als Praxisleistung gestrichen – wird sie für die Tauchtauglichkeit trotzdem gemessen, extern eingeholt oder entfällt sie? Davon hängt ab, wie der Untersuchungsumfang beschrieben werden darf.',
    'Tauchtauglichkeit: Belastungs-EKG ab 40\u00a0Jahren im Haus? Werden auch Kinder und Jugendliche (8 bis 15\u00a0Jahre) untersucht? Ist eine der Ärztinnen in der Taucherarztliste der GTÜM geführt (nur dann erwähnen)?',
    'Führerschein Klassen C und D: Umfang der Untersuchung in der Praxis (EKG, Urin, Labor), Vordruck vorhanden oder mitzubringen, Dauer des Termins. Bestätigen, dass der Nachweis über das Sehvermögen und die Leistungstests der Klasse D nicht in der Praxis möglich sind (keine Arbeits- oder Betriebsmedizin).',
    'Führerschein: Akzeptiert die Hamburger Fahrerlaubnisbehörde (LBV) die Bescheinigung nach Anlage\u00a05 Nr.\u00a01 FeV von jeder approbierten Ärztin? Laut Recherche folgt das aus dem Verordnungstext, ist aber nicht gesondert bestätigt.',
    'Führerschein: Bietet die Praxis auch die Untersuchung für die Fahrerlaubnis zur Fahrgastbeförderung an (Taxi, Mietwagen)? Steht nicht in der Leistungsliste und wurde nicht recherchiert; bei Bedarf ergänzen.',
    'Atteste: Welche Bescheinigungen stellt die Praxis aus (Sporttauglichkeit, Prüfungsunfähigkeit, Einstellungsuntersuchung)? Bearbeitungszeit und Anfrageweg? Wer ist bei Einstellungsuntersuchungen Rechnungsempfänger?',
    'Jugendarbeitsschutz: Bietet die Praxis die Untersuchung nach dem Jugendarbeitsschutzgesetz an? Die Kosten trägt das Land (§\u00a044 JArbSchG), sie wäre also keine Selbstzahlerleistung und müsste gesondert beschrieben werden.',
    'Kosten: Beträge stehen nur in der Kostenübersicht für Selbstzahler und müssen dort von der Praxis bestätigt werden. Umsatzsteuer für Tauglichkeitsuntersuchungen und Atteste mit dem Steuerberater klären (Kleinunternehmerregelung §\u00a019 UStG).',
    'Termine: Dauer der Untersuchungen und ob dafür eigene Termine außerhalb der regulären Sprechstunde vergeben werden. Vorbereitungshinweise für ein Belastungs-EKG (Kleidung, Essen, Medikamente) fehlen und müssen von der Praxis kommen.',
    'Zuständigkeit: Führen beide Ärztinnen die Eignungsuntersuchungen durch? Die Seite schreibt die Leistungen bewusst keiner Ärztin zu.',
    'Pflege: Die Texte beruhen auf der geltenden GOÄ. Tritt eine neue GOÄ in Kraft (laut Bundesärztekammer und PKV-Verband ist der 1. Januar 2028 erreichbar, beschlossen ist nichts), Kostenhinweise prüfen.',
  ],
};
