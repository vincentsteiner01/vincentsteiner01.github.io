import type { Leistungsbereich } from '../typen';

/**
 * Leistungsbereich 04 – Impfungen und Reiseberatung
 *
 * Quellen: recherche/medizin.md (Abschnitt 4 mit Gegenprüfung: STIKO-Empfehlungen 2026,
 * COVID-19-Aktualisierung vom Juli 2026, Reiseimpfempfehlungen von STIKO und DTG),
 * recherche/faq.md (Grippe, Kombination mit COVID-19), recherche/igel.md (Reisemedizin),
 * recherche/recht.md (keine Festpreise, keine Wirkversprechen).
 * Der Zeitraum „Oktober bis Mitte Dezember“ für die Grippeimpfung stammt aus den
 * Antworten des Robert Koch-Instituts auf häufige Fragen, nicht aus der STIKO-Empfehlung
 * selbst (dort: „im Herbst/Winter“). Deshalb nennt der Text beide Quellen getrennt.
 *
 * Hinweise zur Pflege:
 * - Impfempfehlungen ändern sich. Die Übersicht bei „standardimpfungen“ jeden Herbst
 *   mit dem aktuellen Impfkalender der STIKO abgleichen.
 * - Keine Impfstoff- oder Herstellernamen, keine Aussagen zur Wirksamkeit.
 * - Preise stehen nur auf der Selbstzahler-Seite, hier bewusst keine Beträge.
 */
export const impfungenReise: Leistungsbereich = {
  slug: 'impfungen-reise',
  nummer: '04',
  titel: 'Impfungen und Reiseberatung',
  claim: 'Impfschutz prüfen, auffrischen, Reisen vorbereiten',
  teaser:
    'Wir prüfen Ihren Impfpass nach den Empfehlungen der Ständigen Impfkommission (STIKO), holen fällige Impfungen nach und beraten Sie vor Reisen zu Impfungen und Gesundheitsschutz.',
  stichworte: ['Impfpass-Check', 'Auffrischimpfungen', 'Grippeschutzimpfung', 'Reiseberatung', 'Reiseimpfungen'],
  einleitung: [
    'Impfungen gehören zur hausärztlichen Vorsorge – in jedem Alter. Welche Impfungen für Sie empfohlen sind, hängt von Ihrem Alter, von Vorerkrankungen, Ihrem Beruf und Ihren Reiseplänen ab. In unserer Praxis in Hamburg-Fuhlsbüttel orientieren wir uns an den aktuellen Empfehlungen der Ständigen Impfkommission (STIKO) beim Robert Koch-Institut.',
    'Bringen Sie Ihren Impfpass am besten zu Ihrem nächsten Termin mit. Wir schauen gemeinsam, was aktuell ist, was aufgefrischt werden sollte und was vor einer Reise zu bedenken ist. Vor jeder Impfung klären wir Sie auf und beantworten Ihre Fragen.',
  ],
  leistungen: [
    {
      slug: 'impfberatung',
      titel: 'Impfberatung und Impfpass-Check',
      kurz: 'Wir sehen Ihren Impfpass durch und besprechen, welche Impfungen für Sie empfohlen sind.',
      text: [
        'Wann wurden Sie zuletzt geimpft, und wogegen? Wir sehen Ihren Impfpass durch und vergleichen ihn mit den aktuellen Empfehlungen der STIKO. Dabei berücksichtigen wir Ihr Alter, Vorerkrankungen, Ihren Beruf und geplante Reisen.',
        'Fällige Impfungen besprechen wir mit Ihnen und holen sie nach – wenn möglich gleich beim selben Termin. Ist Ihr Impfpass nicht mehr auffindbar, sprechen Sie uns bitte an. Dann klären wir gemeinsam, welche Impfungen nachgeholt werden sollten.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Alle, die ihren Impfschutz prüfen lassen möchten' },
        { label: 'Wann', wert: 'Bei jedem Termin möglich – zum Beispiel beim Check-up' },
        { label: 'Mitbringen', wert: 'Impfpass und Gesundheitskarte' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      pruefen:
        'Wird bei fehlendem Impfpass in der Praxis ein neuer ausgestellt? Dann kann der Text das ausdrücklich sagen. Können fällige Impfungen in der Regel beim selben Termin erfolgen (Impfstoff vorrätig)? Der Text sagt dazu bewusst nur „wenn möglich“.',
    },
    {
      slug: 'standardimpfungen',
      titel: 'Standard- und Auffrischimpfungen für Erwachsene',
      kurz: 'Von Tetanus bis Gürtelrose: die von der STIKO empfohlenen Impfungen für Erwachsene im Überblick.',
      text: [
        'Die STIKO empfiehlt Erwachsenen eine Reihe von Impfungen – einige für alle, andere ab einem bestimmten Alter. Die Übersicht zeigt die wichtigsten Empfehlungen (Stand: November 2026). Welche Impfung bei Ihnen ansteht, klären wir anhand Ihres Impfpasses.',
        'Bei chronischen Erkrankungen, einer Immunschwäche, in der Schwangerschaft oder bei beruflichem Risiko können zusätzliche Impfungen oder andere Altersgrenzen gelten. Auch Impfungen, die in Kindheit oder Jugend versäumt wurden, lassen sich zum Teil nachholen. Sprechen Sie uns an.',
      ],
      fakten: [
        { label: 'Tetanus und Diphtherie', wert: 'Auffrischung alle 10\u00a0Jahre' },
        { label: 'Keuchhusten (Pertussis)', wert: 'Einmalig, zusammen mit der nächsten fälligen Auffrischung gegen Tetanus und Diphtherie' },
        { label: 'Masern', wert: 'Einmalig für nach 1970 Geborene, die nicht oder in der Kindheit nur einmal geimpft wurden oder deren Impfstatus unklar ist' },
        { label: 'Grippe (Influenza)', wert: 'Ab 60\u00a0Jahren jährlich im Herbst oder Winter' },
        { label: 'Pneumokokken (Bakterien)', wert: 'Ab 60\u00a0Jahren einmalig' },
        { label: 'Gürtelrose (Herpes zoster)', wert: 'Ab 60\u00a0Jahren zwei Impfungen im Abstand von 2 bis 6\u00a0Monaten; ab 18\u00a0Jahren bei Immunschwäche oder schwerer Grunderkrankung' },
        { label: 'COVID-19', wert: 'Ab 75\u00a0Jahren jährlich, möglichst im Spätsommer oder Frühherbst; außerdem unter anderem bei bestimmten Grunderkrankungen und für Menschen, die in einer Pflegeeinrichtung leben' },
        { label: 'RSV (Atemwegsvirus)', wert: 'Ab 75\u00a0Jahren einmalig; von 60 bis 74\u00a0Jahren bei schwerer Grunderkrankung und für Menschen, die in einer Pflegeeinrichtung leben' },
        { label: 'FSME (durch Zecken übertragen)', wert: 'Nur bei möglichem Zeckenkontakt in Risikogebieten; Hamburg ist kein Risikogebiet' },
        { label: 'HPV (Humane Papillomviren)', wert: 'Für Kinder und Jugendliche: empfohlen im Alter von 9 bis 14\u00a0Jahren; Nachholen bis zum Tag vor dem 18.\u00a0Geburtstag' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Die von der STIKO empfohlenen Standardimpfungen sind Kassenleistung',
      pruefen:
        'Welche dieser Impfungen führt die Praxis selbst durch (vor allem COVID-19, RSV, FSME, HPV)? Übersicht jeden Herbst mit dem aktuellen Impfkalender der STIKO abgleichen. Die Kassenleistung der Gürtelrose-Impfung ab 18\u00a0Jahren bei Risiko ist nur über Sekundärquellen belegt.',
    },
    {
      slug: 'grippeschutzimpfung',
      titel: 'Grippeschutzimpfung',
      kurz: 'Jedes Jahr neu: die Impfung gegen die saisonale Grippe – empfohlen ab 60\u00a0Jahren und für Risikogruppen.',
      text: [
        'Die STIKO empfiehlt die Grippeimpfung jedes Jahr im Herbst oder Winter. Als Zeitraum nennt das Robert Koch-Institut Oktober bis Mitte Dezember. Auch später in der Saison kann die Impfung noch nachgeholt werden.',
        'Empfohlen ist sie unter anderem für alle ab 60\u00a0Jahren, für Schwangere, für Menschen mit chronischen Erkrankungen, für Bewohnerinnen und Bewohner von Pflegeeinrichtungen und für medizinisches Personal. Für Menschen ab 60\u00a0Jahren sieht die STIKO besondere Impfstoffe vor (Hochdosis-Impfstoff oder Impfstoff mit Wirkverstärker).',
        'Die Grippeimpfung kann am selben Termin wie eine COVID-19-Impfung gegeben werden, dann jeweils in einen anderen Arm. Wie wir die Impfung in der aktuellen Saison organisieren, erfahren Sie telefonisch oder an der Anmeldung.',
      ],
      fakten: [
        { label: 'Für wen', wert: 'Unter anderem: alle ab 60\u00a0Jahren, Schwangere, Menschen mit chronischen Erkrankungen, Bewohnerinnen und Bewohner von Pflegeeinrichtungen, medizinisches Personal' },
        { label: 'Wann', wert: 'Jährlich, am besten von Oktober bis Mitte Dezember' },
        { label: 'Mitbringen', wert: 'Impfpass und Gesundheitskarte' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung für alle, denen die STIKO die Impfung empfiehlt',
      pruefen:
        'Organisation bestätigen: Impfung mit oder ohne Termin? Gibt es feste Impftage oder weiterhin die Impfsprechstunde am Donnerstagnachmittag (alte Website, Stand 2021)? Ab wann ist der Impfstoff in der Praxis verfügbar?',
    },
    {
      slug: 'reiseberatung',
      titel: 'Reisemedizinische Beratung',
      kurz: 'Vor der Reise: Beratung zu empfohlenen Impfungen und zum Gesundheitsschutz unterwegs.',
      text: [
        'Vor einer Fernreise besprechen wir mit Ihnen, welche Impfungen für Ihr Reiseziel empfohlen sind und worauf Sie unterwegs achten sollten – zum Beispiel beim Schutz vor Malaria oder bei der Reiseapotheke. Die Beratung richtet sich nach Reiseziel, Reisedauer, Art der Reise und Ihrer Gesundheit.',
        'Kommen Sie möglichst früh: Manche Impfungen brauchen mehrere Termine, und Impfserien sollten spätestens zwei Wochen vor der Abreise abgeschlossen sein. Wir nutzen die Beratung auch, um Ihren allgemeinen Impfschutz zu prüfen und Lücken zu schließen.',
        'Die reisemedizinische Beratung für private Reisen ist in der Regel eine Selbstzahlerleistung. Wir rechnen sie nach der Gebührenordnung für Ärzte (GOÄ) ab und informieren Sie vorab über die voraussichtlichen Kosten. Ob Ihre Krankenkasse die Beratung erstattet, erfahren Sie bei Ihrer Kasse.',
      ],
      fakten: [
        { label: 'Wann', wert: 'Möglichst früh vor der Abreise – manche Impfungen brauchen mehrere Termine' },
        { label: 'Mitbringen', wert: 'Impfpass, Reiseziel und Reiseroute, Reisedaten, Medikationsplan' },
      ],
      kosten: 'selbstzahler',
      kostenHinweis: 'Bei privaten Reisen in der Regel Selbstzahlerleistung nach GOÄ – Orientierungswerte in der Kostenübersicht für Selbstzahler',
      pruefen:
        'Bestätigen, dass die Reiseberatung angeboten und als Selbstzahlerleistung nach GOÄ abgerechnet wird; Orientierungswert mit der Selbstzahler-Seite abstimmen. Empfohlenen Vorlauf (z.\u00a0B. 4–6\u00a0Wochen) als Praxisangabe ergänzen? Umfang der Beratung bestätigen (Malaria-Schutz, Reiseapotheke). Gibt es einen Reise-Fragebogen vorab?',
    },
    {
      slug: 'reiseimpfungen',
      titel: 'Reiseimpfungen',
      kurz: 'Impfungen für Ihr Reiseziel – nach den Reiseimpfempfehlungen der STIKO und der Fachgesellschaft für Reisemedizin.',
      text: [
        'Welche Impfungen für eine Reise empfohlen sind, hängt vom Ziel und von der Art der Reise ab. Grundlage sind die Reiseimpfempfehlungen der STIKO und der Deutschen Gesellschaft für Tropenmedizin, Reisemedizin und Globale Gesundheit (DTG). Welche Impfungen wir in der Praxis vornehmen, besprechen wir in der Beratung.',
        'Reiseimpfungen für private Reisen sind meist Selbstzahlerleistungen. Die Kosten setzen sich aus der ärztlichen Leistung nach der Gebührenordnung für Ärzte (GOÄ) und dem Impfstoff zusammen. Viele Krankenkassen erstatten Reiseimpfungen als freiwillige Leistung. Fragen Sie bitte vorab bei Ihrer Kasse nach.',
        'Die Gelbfieber-Impfung dürfen nur staatlich zugelassene Gelbfieber-Impfstellen durchführen. Wenn Ihr Reiseziel sie erfordert, wenden Sie sich bitte an eine solche Impfstelle.',
      ],
      fakten: [
        { label: 'Zeitpunkt', wert: 'Impfserien spätestens zwei Wochen vor Reisebeginn abschließen' },
        { label: 'Gelbfieber', wert: 'Nur in staatlich zugelassenen Gelbfieber-Impfstellen' },
      ],
      kosten: 'selbstzahler',
      kostenHinweis: 'Bei privaten Reisen meist Selbstzahlerleistung nach GOÄ – viele Krankenkassen erstatten die Kosten freiwillig',
      pruefen:
        'Welche Reiseimpfungen bietet die Praxis an? Ist die Praxis Gelbfieber-Impfstelle (vermutlich nein – der Text nennt nur die allgemeine Regel)? Wird der Impfstoff verordnet oder ist er vorrätig?',
    },
  ],
  vorbereitung: [
    'Bringen Sie Ihren Impfpass mit – auch ältere Impfbücher oder Impfbescheinigungen, falls vorhanden.',
    'Denken Sie an Ihre Gesundheitskarte und, falls vorhanden, an Medikationsplan und Allergiepass.',
    'Sagen Sie uns bitte, wenn Sie schwanger sind, eine Immunschwäche haben oder Medikamente einnehmen, die die Blutgerinnung hemmen.',
    'Vor einer Reise: Notieren Sie Reiseziel, Reiseroute, Reisedauer und Abreisedatum.',
    'Wenn Sie am Impftag Fieber haben oder sich krank fühlen, rufen Sie uns bitte vorher an.',
  ],
  fragen: [
    {
      frage: 'Welche Impfungen sind für Erwachsene empfohlen?',
      antwort: [
        'Tetanus und Diphtherie sollten alle zehn Jahre aufgefrischt werden, einmalig zusammen mit Keuchhusten. Ab 60\u00a0Jahren empfiehlt die STIKO zusätzlich Impfungen gegen Pneumokokken und Gürtelrose sowie jährlich gegen Grippe. Ab 75\u00a0Jahren kommen die Impfung gegen RSV (ein Atemwegsvirus) und die jährliche Impfung gegen COVID-19 hinzu.',
        'Bei Vorerkrankungen können andere Altersgrenzen gelten. Bringen Sie Ihren Impfpass einfach zum nächsten Termin mit – wir sehen ihn für Sie durch.',
      ],
      link: { label: 'Termin vereinbaren', href: '/kontakt/#termin' },
    },
    {
      frage: 'Wann sollte ich mich gegen Grippe impfen lassen?',
      antwort: [
        'Am besten von Oktober bis Mitte Dezember. Auch später in der Saison kann die Impfung noch nachgeholt werden.',
        'Wenn für Sie auch eine COVID-19-Impfung empfohlen ist, können beide Impfungen am selben Termin gegeben werden – jeweils in einen anderen Arm. Bitte bringen Sie Ihren Impfpass mit.',
      ],
      pruefen: 'Grippeimpfung mit oder ohne Termin? Gibt es feste Impftage? Danach einen Satz zur Anmeldung ergänzen.',
    },
    {
      frage: 'Für wen wird die COVID-19-Impfung noch empfohlen?',
      antwort: [
        'Die STIKO empfiehlt die jährliche Impfung allen ab 75\u00a0Jahren. Außerdem gilt die Empfehlung unter anderem für Menschen mit bestimmten Grunderkrankungen, für Bewohnerinnen und Bewohner von Pflegeeinrichtungen und für Personal in Medizin und Pflege. Empfohlen wird die Impfung im Spätsommer oder Frühherbst.',
        'Ob die Impfung für Sie empfohlen ist, besprechen wir persönlich mit Ihnen.',
      ],
      pruefen: 'Bietet die Praxis COVID-19-Impfungen an? Falls nein, Frage entfernen oder um einen Hinweis ergänzen, wo geimpft wird.',
    },
    {
      frage: 'Wer bezahlt Reiseberatung und Reiseimpfungen?',
      antwort: [
        'Bei privaten Reisen sind Beratung und Impfungen meist Selbstzahlerleistungen. Wir rechnen sie nach der Gebührenordnung für Ärzte (GOÄ) ab; hinzu kommen die Kosten für den Impfstoff. Vorab informieren wir Sie über die voraussichtlichen Kosten.',
        'Viele Krankenkassen erstatten Reiseimpfungen als freiwillige Leistung. Fragen Sie bitte vor dem Termin bei Ihrer Kasse nach. Die von der STIKO empfohlenen Standardimpfungen, die wir bei dieser Gelegenheit auffrischen, sind Kassenleistung.',
      ],
      link: { label: 'Zu den Selbstzahlerleistungen', href: '/selbstzahler/' },
      pruefen: 'Abrechnung der Reiseberatung bestätigen und Orientierungswerte mit der Selbstzahler-Seite abstimmen.',
    },
    {
      frage: 'Wie früh vor einer Reise sollte ich zur Beratung kommen?',
      antwort: [
        'So früh wie möglich. Manche Impfungen bestehen aus mehreren Terminen, und Impfserien sollten spätestens zwei Wochen vor der Abreise abgeschlossen sein.',
        'Wenn Ihre Reise kurzfristig ansteht, rufen Sie uns trotzdem an. Dann besprechen wir, was sich bis zur Abreise noch einrichten lässt.',
      ],
      link: { label: 'Termin vereinbaren', href: '/kontakt/#termin' },
      pruefen: 'Empfohlenen Vorlauf (z.\u00a0B. 4–6\u00a0Wochen) als Praxisangabe ergänzen?',
    },
  ],
  /* SEO/GEO 25.11.2026: „Reiseimpfungen“ im Titel (häufigste Suche), „Reiseberatung“ bleibt in H1 und Beschreibung;
     keine Jahreszahl und kein Gelbfieber (Status als Impfstelle unbekannt) */
  seo: {
    title: 'Impfungen und Reiseimpfungen in Hamburg-Fuhlsbüttel',
    description:
      'Impfpass-Check und Impfungen nach STIKO-Empfehlung, Grippeschutzimpfung, Reiseberatung und Reiseimpfungen in unserer Hausarztpraxis in Hamburg-Fuhlsbüttel.',
  },
  offen: [
    'Welche Impfungen führt die Praxis tatsächlich durch (vor allem COVID-19, RSV, Gürtelrose, FSME, HPV)? Sind Impfstoffe vorrätig oder werden sie verordnet?',
    'Organisation: Impfungen mit oder ohne Termin? Gibt es noch die Impfsprechstunde am Donnerstagnachmittag (alte Website, Stand 2021)?',
    'Grippesaison: Ab wann ist der Impfstoff verfügbar, gibt es feste Impftage? Dann kann ein saisonaler Hinweis auf die Startseite.',
    'Reiseberatung: Wird sie angeboten und nach der Gebührenordnung für Ärzte (GOÄ) abgerechnet? Orientierungswert mit der Selbstzahler-Seite abstimmen. Empfohlener Vorlauf vor der Reise (z.\u00a0B. 4–6\u00a0Wochen)? Fragebogen vorab?',
    'Welche Reiseimpfungen bietet die Praxis an? Ist die Praxis Gelbfieber-Impfstelle? Vermutlich nein – der Text nennt deshalb nur die allgemeine Regel und verspricht keine Vermittlung.',
    'Reisemedizin: Bei der KV Hamburg ist keine Zusatzbezeichnung wie Tropenmedizin eingetragen. Der Text spricht deshalb nur von reisemedizinischer Beratung und trifft keine Aussage zur Qualifikation.',
    'Stand der Impfempfehlungen: Impfkalender der STIKO 2026 einschließlich der COVID-19-Aktualisierung vom Juli 2026 (jährliche Impfung erst ab 75\u00a0Jahren). Jeden Herbst prüfen und dabei den sichtbaren Stand-Hinweis bei den Standardimpfungen („Stand: November 2026“) anpassen.',
    'Gürtelrose-Impfung ab 18\u00a0Jahren bei Risiko: Kassenleistung nur über Sekundärquellen belegt; regionale Impfvereinbarung der KV Hamburg nicht geprüft.',
    'Vorbereitungshinweise (Schwangerschaft, Immunschwäche, gerinnungshemmende Medikamente, Fieber am Impftag) bitte ärztlich freigeben.',
    'Jugendliche: Sollen HPV-Impfung und Meningokokken-ACWY-Impfung (mit 12 bis 14\u00a0Jahren, passend zur Jugendvorsorge) hier ausdrücklich genannt werden?',
    'Fehlender Impfpass: Stellt die Praxis einen neuen aus?',
  ],
};
