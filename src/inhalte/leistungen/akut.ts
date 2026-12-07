import type { Leistungsbereich } from '../typen';
import { sprechzeitenHinweise } from '../../data/praxis';

/**
 * Leistungsbereich 06: Akutsprechstunde und Notfall (/leistungen/akut/).
 *
 * Quellen: recherche/medizin.md (Abschnitte 3.3 und 6, Gegenprüfung),
 * recherche/faq.md (2.1 bis 2.3, FAQ-Entwürfe), recherche/praxis.md (Gegenprüfung
 * zur Bezeichnung der Sprechstunde), recherche/recht.md (Abschnitte 2 und 6).
 *
 * Hinweise für die Pflege:
 * - Uhrzeiten der Akutsprechstunde, Telefonnummer und Sprechzeiten stehen nur
 *   in src/data/praxis.ts und werden von dort importiert, nie abgetippt (Einleitung,
 *   erste Frage und Faktenliste übernehmen sprechzeitenHinweise.akut samt Prüfhinweis).
 * - Name der Sprechstunde: In Einleitung und erster Frage kommt er aus
 *   sprechzeitenHinweise.akut.titel (praxis.ts). Entscheidet die KV über die Bezeichnung
 *   (§ 17 Abs. 1 Satz 4 BMV-Ä), akut.titel ändern UND alle übrigen, abgetippten Vorkommen
 *   von „Akutsprechstunde“: hier titel, seo.title, stichworte, leistungen[0] (titel und
 *   dritter Absatz); faq.ts (drei Linktexte); behandlung.ts (Text „Akute Erkrankungen“,
 *   zwei Linktexte); recht/impressum.md (Linktext).
 * - Hausbesuche: Haupteintrag unter Behandlung (/leistungen/behandlung/#hausbesuche),
 *   hier nur kurz mit Verweis.
 * - Die Frage zur telefonischen Krankschreibung ist ein eigenes, leicht
 *   entfernbares Element: Die Regel soll abgeschafft werden (Stand der
 *   Recherche: nicht beschlossen). Vor Livegang und zum 1. Januar 2027 prüfen.
 * - Notfallpraxen, Adressen und Zeiten stehen seit dem 25.11.2026 nicht mehr auf der Website (Kundenwunsch); der Arztruf 116 117 nennt sie.
 */
export const akut: Leistungsbereich = {
  slug: 'akut',
  nummer: '06',
  titel: 'Akutsprechstunde und Notfall',
  claim: 'Für Beschwerden, die nicht warten können',
  teaser:
    'Plötzlich krank? Rufen Sie uns bitte an, möglichst früh am Tag. Außerhalb der Sprechzeiten hilft die 116\u00a0117, bei Lebensgefahr die 112.',
  stichworte: ['Akutsprechstunde', 'Infekte', 'Krankschreibung', '116\u00a0117 und 112', 'Hausbesuche'],
  einleitung: [
    `Fieber über Nacht, ein Infekt, der nicht besser wird, plötzliche Rückenschmerzen: Manche Beschwerden lassen sich nicht planen. Dafür gibt es die ${sprechzeitenHinweise.akut.titel} unserer Hausarztpraxis in Hamburg-Fuhlsbüttel: ${sprechzeitenHinweise.akut.zeiten}. Bitte rufen Sie uns vorher an, möglichst früh am Tag – dann können wir einschätzen, wie dringend es ist, und Sie einplanen.`,
    'Auf dieser Seite lesen Sie außerdem, was bei Infekten zu beachten ist, wie die Krankschreibung funktioniert und an wen Sie sich wenden, wenn unsere Praxis geschlossen ist. Bei Lebensgefahr wählen Sie bitte sofort die 112.',
  ],
  leistungen: [
    {
      slug: 'akutsprechstunde',
      titel: 'Akutsprechstunde',
      kurz: 'Für plötzliche Beschwerden, die nicht bis zum nächsten regulären Termin warten können – bitte vorher anrufen.',
      text: [
        'Sie sind plötzlich krank geworden, oder bekannte Beschwerden sind deutlich schlimmer geworden? Dann rufen Sie uns bitte an, am besten gleich morgens. Am Telefon fragen wir kurz nach Ihren Beschwerden und sagen Ihnen, wann Sie kommen können.',
        'Bitte bringen Sie etwas Geduld mit: Wie lange es dauert, lässt sich bei akuten Fällen nicht immer vorhersagen.',
        'In der Akutsprechstunde kümmern wir uns um das aktuelle Problem. Für Vorsorge, Kontrolluntersuchungen, Atteste oder längere Gespräche vereinbaren Sie bitte einen regulären Termin.',
      ],
      fakten: [
        /* Prüfpunkt zur Uhrzeit steht im pruefen dieser Leistung – hier keine zweite Marke. */
        { label: 'Zeiten', wert: sprechzeitenHinweise.akut.zeiten },
        { label: 'Anmeldung', wert: 'Telefonisch, möglichst früh am Tag' },
        { label: 'Mitbringen', wert: 'Gesundheitskarte und, falls vorhanden, Ihren Medikationsplan' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      link: { label: 'Zu Telefon und Sprechzeiten', href: '/kontakt/#sprechzeiten' },
      pruefen:
        'Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Uhrzeit und Ablauf bestätigen. Die Uhrzeit steht zentral in praxis.ts. Auch bestätigen: Gilt die Regel im dritten Absatz, dass Vorsorge, Kontrollen, Atteste und längere Gespräche nicht in die Akutsprechstunde gehören? Laut Recherche (recht.md) außerdem mit der KV Hamburg klären, ob die Ankündigung einer „Akutsprechstunde“ als organisatorischer Hinweis zulässig ist (§\u00a017 Abs.\u00a01 Satz\u00a04 BMV-Ä).',
    },
    {
      slug: 'infekte',
      titel: 'Infekte',
      kurz: 'Bei Husten, Fieber oder Magen-Darm-Beschwerden melden Sie sich bitte telefonisch an, bevor Sie kommen.',
      text: [
        'Husten, Fieber, Halsschmerzen oder ein Magen-Darm-Infekt: Bitte kommen Sie damit nicht unangemeldet in die Praxis, sondern rufen Sie vorher an. So können wir Ihren Besuch vorbereiten und andere im Wartezimmer schützen – vor allem Menschen mit geschwächtem Immunsystem.',
        'Am Telefon sagen wir Ihnen, wann Sie kommen können und was dabei zu beachten ist, zum Beispiel ob Sie in der Praxis eine Maske tragen sollen.',
        'Bei schwerer Atemnot warten Sie bitte nicht auf einen Termin, sondern wählen sofort die 112.',
      ],
      fakten: [
        { label: 'Anmeldung', wert: 'Bitte immer vorher anrufen' },
        { label: 'In der Praxis', wert: 'Hinweise zu Zeitpunkt und Maske erhalten Sie am Telefon' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      pruefen:
        'Praxisregel für Patientinnen und Patienten mit Infekt bestätigen: Gibt es ein eigenes Zeitfenster oder einen eigenen Wartebereich? Ist eine Maske erwünscht oder verpflichtend? Anmeldung ausschließlich telefonisch? Der Text ist so formuliert, dass er ohne diese Angaben stimmt.',
    },
    {
      slug: 'krankschreibung',
      titel: 'Krankschreibung',
      kurz: 'Die Krankschreibung geht elektronisch an Ihre gesetzliche Krankenkasse. Ihren Arbeitgeber informieren Sie weiterhin selbst.',
      text: [
        'Stellen wir fest, dass Sie wegen Ihrer Erkrankung nicht arbeiten können, bescheinigen wir Ihre Arbeitsunfähigkeit. Sind Sie gesetzlich versichert, übermitteln wir die Krankschreibung elektronisch an Ihre Krankenkasse (elektronische Arbeitsunfähigkeitsbescheinigung, kurz eAU). Ihr Arbeitgeber ruft die Daten dort ab. Ihre Diagnose erfährt er dabei nicht.',
        'Wichtig: Melden Sie sich bitte trotzdem selbst und ohne Verzögerung bei Ihrem Arbeitgeber krank. Auf Wunsch erhalten Sie einen Ausdruck für Ihre Unterlagen.',
        'Eine Krankschreibung stellen wir in der Regel für höchstens zwei Wochen im Voraus aus. Sind Sie danach noch nicht gesund, melden Sie sich bitte rechtzeitig wieder bei uns.',
      ],
      fakten: [
        {
          label: 'Übermittlung',
          wert: 'Elektronisch an Ihre gesetzliche Krankenkasse; der Arbeitgeber ruft die Daten dort ab',
        },
        { label: 'Ihre Aufgabe', wert: 'Den Arbeitgeber selbst und unverzüglich informieren' },
        { label: 'Dauer', wert: 'In der Regel höchstens zwei Wochen im Voraus' },
      ],
      kosten: 'kasse',
      kostenHinweis: 'Kassenleistung',
      pruefen:
        'Bitte bestätigen: Wie erhalten Privatversicherte die Bescheinigung? Die Recherche führt „auf Papier“ nur als Annahme; laut gesund.bund.de (Stand der Seite: 13.11.2024) ist die digitale Bescheinigung bei Privatversicherten „vorerst nicht möglich“. Der Ablauf in der Praxis ist nicht bestätigt und deshalb hier nicht genannt. Wird der Ausdruck für die eigenen Unterlagen auf Wunsch mitgegeben? Die telefonische Krankschreibung steht bewusst nur als eigene Frage weiter unten.',
    },
    {
      slug: 'notfall',
      titel: 'Notfall: 112 oder 116\u00a0117',
      kurz: 'Bei Lebensgefahr sofort die 112. Ist die Praxis geschlossen, hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117.',
      text: [
        'Bei einem lebensbedrohlichen Notfall wählen Sie bitte sofort die 112. Das gilt zum Beispiel bei Brustschmerzen oder Druck auf der Brust, akuter Atemnot, plötzlichen Lähmungen, Sprach- oder Sehstörungen, Bewusstlosigkeit, starken Blutungen oder schweren Verletzungen. Warten Sie nicht ab und fahren Sie nicht selbst in die Praxis.',
        'Es ist nicht lebensbedrohlich, aber Sie brauchen ärztliche Hilfe, während unsere Praxis geschlossen ist? Dann erreichen Sie den ärztlichen Bereitschaftsdienst (Arztruf Hamburg) unter 116\u00a0117 – rund um die Uhr, kostenfrei und ohne Vorwahl. Dort werden Sie telefonisch beraten, an eine Notfallpraxis verwiesen oder bekommen bei Bedarf einen Hausbesuch.',
        'Während unserer Sprechzeiten rufen Sie bei akuten Beschwerden, die nicht lebensbedrohlich sind, bitte zuerst uns an. E-Mails und Nachrichten über das Online-Formular lesen wir nur während der Sprechzeiten – für dringende Anliegen sind sie nicht geeignet. Weitere Anlaufstellen und Nummern finden Sie auf unserer Kontaktseite im Abschnitt Notfall.',
      ],
      fakten: [
        { label: 'Lebensgefahr', wert: 'Notruf 112' },
        {
          label: 'Praxis geschlossen',
          wert: 'Ärztlicher Bereitschaftsdienst 116\u00a0117 – rund um die Uhr, kostenfrei, ohne Vorwahl',
        },
        { label: 'Während der Sprechzeiten', wert: 'Ohne Lebensgefahr bitte zuerst bei uns anrufen' },
      ],
    },
    {
      /* Kurzfassung – Haupteintrag mit Kostenhinweis und Prüfpunkten unter Behandlung */
      slug: 'hausbesuche',
      titel: 'Hausbesuche',
      kurz: 'Wenn Sie wegen Ihrer Erkrankung nicht in die Praxis kommen können, klären wir am Telefon, ob ein Hausbesuch nötig und möglich ist.',
      text: [
        'Bitte rufen Sie uns an und schildern Sie kurz die Beschwerden – das können auch Angehörige oder Pflegekräfte übernehmen. Außerhalb unserer Sprechzeiten vermittelt der ärztliche Bereitschaftsdienst unter 116\u00a0117 bei Bedarf einen Hausbesuch. Bei Lebensgefahr wählen Sie bitte die 112.',
      ],
      link: { label: 'Mehr zu Hausbesuchen', href: '/leistungen/behandlung/#hausbesuche' },
    },
  ],
  vorbereitung: [
    'Rufen Sie uns möglichst früh am Tag an und sagen Sie kurz, welche Beschwerden Sie haben und seit wann.',
    'Haben Sie Husten, Fieber oder Durchfall? Bitte sagen Sie das schon am Telefon.',
    'Bringen Sie Ihre Gesundheitskarte mit und, falls vorhanden, Ihren Medikationsplan oder eine Liste Ihrer Medikamente.',
    'Wenn Sie zu Hause Fieber oder Blutdruck gemessen haben: Notieren Sie die Werte und bringen Sie sie mit.',
  ],
  fragen: [
    {
      frage: 'Ich bin akut krank. Bekomme ich heute noch einen Termin?',
      antwort: [
        `Bitte rufen Sie uns möglichst früh am Tag an und schildern Sie kurz Ihre Beschwerden. Für akute Fälle gibt es unsere ${sprechzeitenHinweise.akut.titel}. Am Telefon sagen wir Ihnen, wann Sie kommen können.`,
        `Die ${sprechzeitenHinweise.akut.titel} findet ${sprechzeitenHinweise.akut.zeiten} statt.`,
      ],
      link: { label: 'Zu Telefon und Sprechzeiten', href: '/kontakt/#sprechzeiten' },
      pruefen:
        'Bestätigen: Findet die Akutsprechstunde an jedem Sprechtag statt, und werden Akutfälle in der Regel am selben Tag gesehen? Die Antwort nennt seit 25.11.2026 Name und Zeiten aus praxis.ts (sprechzeitenHinweise.akut) – dort bestätigen.',
    },
    {
      frage: 'Die Praxis ist geschlossen und ich brauche ärztliche Hilfe. An wen wende ich mich?',
      antwort: [
        'Der ärztliche Bereitschaftsdienst (Arztruf Hamburg) ist unter 116\u00a0117 rund um die Uhr und kostenfrei erreichbar. Dort werden Sie telefonisch beraten, an eine Notfallpraxis verwiesen oder bekommen bei Bedarf einen Hausbesuch.',
        'Bei lebensbedrohlichen Beschwerden wählen Sie bitte sofort die 112.',
      ],
    },
    {
      frage: 'Muss ich die Krankschreibung noch an meinen Arbeitgeber schicken?',
      antwort: [
        'Wenn Sie gesetzlich versichert sind, in der Regel nicht: Wir übermitteln die Krankschreibung elektronisch an Ihre Krankenkasse, und Ihr Arbeitgeber ruft sie dort ab.',
        'Sie müssen sich aber weiterhin selbst und unverzüglich bei Ihrem Arbeitgeber krankmelden und sagen, wie lange Sie voraussichtlich ausfallen.',
      ],
    },
    {
      frage: 'Kann ich mich telefonisch krankschreiben lassen?',
      antwort: [
        'Unter bestimmten Voraussetzungen ist das möglich (Stand: November\u00a02026). Wenn Sie in unserer Praxis bereits bekannt sind und keine schweren Beschwerden haben, kann die erste Krankschreibung nach einem Telefonat für bis zu fünf Kalendertage ausgestellt werden. Einen Anspruch darauf gibt es nicht. Ob es im Einzelfall vertretbar ist, entscheidet die Ärztin.',
        'Sind Sie danach weiter krank, kommen Sie bitte in die Praxis. Für eine Folgebescheinigung ist eine persönliche Untersuchung nötig.',
      ],
      pruefen:
        'Eigenes, leicht entfernbares Element. Rechtslage vor Livegang und zum 1. Januar 2027 bei G-BA oder KBV prüfen: Die Koalition hat im Juli 2026 vereinbart, die telefonische Krankschreibung abzuschaffen; Ende Oktober 2026 war ein Referentenentwurf in Arbeit, beschlossen war nichts. Außerdem bestätigen, ob die Praxis die telefonische Krankschreibung anbieten und nennen möchte – sonst diese Frage entfernen. Laut G-BA ist sie nur zulässig, wenn eine Videosprechstunde nicht möglich ist.',
    },
    {
      frage: 'Kann ich bei akuten Beschwerden auch eine E-Mail schreiben oder das Online-Formular nutzen?',
      antwort: [
        'Bitte nicht. E-Mails und Nachrichten über das Formular lesen wir nur während unserer Sprechzeiten. Bei akuten Beschwerden rufen Sie uns bitte an.',
        'Außerhalb der Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117, bei Lebensgefahr der Notruf 112.',
      ],
    },
  ],
  /* SEO/GEO 25.11.2026: Titel bleibt, bis die KV die Bezeichnung geklärt hat; die Beschreibung nennt die Praxisart
     und verzichtet auf „Akutsprechstunde“ */
  seo: {
    title: 'Akutsprechstunde und Notfall | Hausarztpraxis Fuhlsbüttel',
    description:
      'Plötzlich krank? So erreichen Sie unsere Hausarztpraxis in Hamburg-Fuhlsbüttel – mit Hinweisen zu Infekten, Krankschreibung, 116\u00a0117 und Notruf 112.',
  },
  offen: [
    'Akutsprechstunde: Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Uhrzeit und Ablauf bestätigen. Die alte Website nannte eine „Infektionssprechstunde“, eine Bewertung spricht von „Notfallsprechstunde“. Die Uhrzeit steht zentral in praxis.ts und wird von dort importiert (Einleitung, erste Frage, Faktenliste).',
    'Recht: Mit der KV Hamburg klären, ob eine „Akutsprechstunde“ angekündigt werden darf. Nach §\u00a017 Abs.\u00a01 Satz\u00a04 BMV-Ä sind besondere Sprechstunden nur für Früherkennungsuntersuchungen vorgesehen; ob die Bezeichnung als organisatorischer Hinweis gilt, ist laut Recherche nicht geklärt.',
    'Infekte: Gibt es ein eigenes Zeitfenster oder einen eigenen Wartebereich? Ist eine Maske erwünscht oder verpflichtend? Anmeldung ausschließlich telefonisch?',
    'Krankschreibung: Möchte die Praxis die telefonische Krankschreibung nennen? Rechtslage vor Livegang und zum Jahreswechsel 2026/2027 prüfen (Abschaffung geplant, nicht beschlossen). Wie erhalten Privatversicherte die Bescheinigung?',
    'Videosprechstunde: Bietet die Praxis sie an? Dann fehlt hier ein Hinweis; nach den Regeln des G-BA wäre auch eine Krankschreibung per Video möglich.',
    'Hausbesuche: Der Haupteintrag mit Kostenhinweis und offenen Fragen steht unter Behandlung (/leistungen/behandlung/#hausbesuche); hier steht nur eine Kurzfassung mit Verweis.',
    'Erreichbarkeit: Gibt es eigene Telefonzeiten, oder ist die Praxis während der gesamten Sprechzeiten telefonisch erreichbar? Bestätigen, dass E-Mails und Formularnachrichten nur während der Sprechzeiten gelesen werden.',
    'Kinder und Jugendliche: Werden akut erkrankte Kinder behandelt? Dann könnte ein Hinweis zur Bescheinigung für das Kinderkrankengeld ergänzt werden (Regelung laut Recherche nur bis Ende 2026 festgelegt).',
    'Kostenhinweis: Bei allen Einträgen steht „Kassenleistung“. Für Privatversicherte gilt die Abrechnung nach GOÄ – bei Bedarf ergänzen.',
  ],
};
