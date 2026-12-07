import type { FaqGruppe, Kopf, Seo } from './typen';
import { praxis, aerztinnen, anfahrt, sprechzeitenHinweise } from '../data/praxis';
import { wochenSaetze, aufzaehlung } from '../lib/zeiten';
import { nameImText, steckbriefSatz, zusatzSatz } from '../lib/aerztinnen';

/**
 * Häufige Fragen (Seite /faq/ und Ausschnitt auf der Startseite).
 *
 * Stand der Fakten: 16.11.2026 (Recherche: faq.md, medizin.md inkl. Gegenprüfung, recht.md).
 *
 * Redaktionelle Leitplanken dieses Moduls:
 * - Telefonnummer, Adresse, Anfahrt, Sprechzeiten und Namen der Ärztinnen stehen nur in
 *   src/data/praxis.ts bzw. src/lib/zeiten.ts und werden von dort importiert, nie abgetippt
 *   (SEO/GEO 25.11.2026: Antworten nennen die Fakten selbst, statt nur auf die Kontaktseite zu verweisen).
 * - Euro-Beträge stehen nur auf der Seite /selbstzahler/, damit keine widersprüchlichen
 *   Orientierungswerte entstehen.
 * - Alles Praxisindividuelle, das noch nicht bestätigt ist, ist so formuliert, dass der Satz
 *   auch ohne die Angabe stimmt. Die offene Frage steht in `pruefen` bzw. in `faqOffen`.
 * - Sechs Fragen tragen `startseite: true`: Hausbesuche, Notfall, Infekt, Grippeimpfung,
 *   Atteste, erster Termin.
 */
export const faqGruppen: FaqGruppe[] = [
  {
    slug: 'termine',
    titel: 'Termine und Erreichbarkeit',
    fragen: [
      {
        frage: 'Wie vereinbare ich einen Termin?',
        antwort: [
          `Termine vereinbaren Sie telefonisch unter ${praxis.telefon.anzeige} während unserer Sprechzeiten.`,
          'Nennen Sie uns bitte kurz Ihr Anliegen, damit wir genug Zeit für Sie einplanen können.',
        ],
        /* Erscheint erst, wenn praxis.terminUrl eingetragen ist. */
        online: [
          'Sie können Ihren Termin auch online buchen. Den Zugang finden Sie auf der Kontaktseite.',
        ],
        link: { label: 'Zur Terminvereinbarung', href: '/kontakt/#termin' },
        pruefen:
          'Der Absatz zur Online-Buchung erscheint erst, wenn der Link zur Online-Terminbuchung in praxis.ts eingetragen ist. Gibt es eigene Telefonzeiten, die von den Sprechzeiten abweichen?',
      },
      {
        frage: 'Wann ist die Praxis geöffnet, und wie erreiche ich Sie?',
        antwort: [
          `Unsere Sprechzeiten: ${wochenSaetze().join('. ')}. ${sprechzeitenHinweise.zusatz} Während der Sprechzeiten erreichen Sie uns auch telefonisch unter ${praxis.telefon.anzeige}.`,
          'Rezept- und Überweisungswünsche können Sie uns jederzeit über das Formular im Bereich Service schicken. Formulare und E-Mails lesen wir nur während der Sprechzeiten – für dringende Anliegen sind sie deshalb nicht geeignet.',
          'Außerhalb der Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117, bei lebensbedrohlichen Notfällen der Notruf 112.',
        ],
        link: { label: 'Sprechzeiten und Kontakt', href: '/kontakt/' },
        pruefen:
          'Sprechzeiten in praxis.ts bestätigen. Ist die Praxis während der gesamten Sprechzeiten telefonisch erreichbar, oder gibt es feste Telefonzeiten?',
      },
      {
        frage: 'Ich kann meinen Termin nicht wahrnehmen. Was soll ich tun?',
        antwort: [
          'Bitte sagen Sie so früh wie möglich ab – am besten telefonisch während unserer Sprechzeiten. So können wir den Termin an jemanden vergeben, der ihn gerade braucht.',
          'Einen neuen Termin vereinbaren wir gern im selben Gespräch.',
        ],
        link: { label: 'Kontakt und Telefon', href: '/kontakt/#termin' },
        pruefen:
          'Gewünschte Absagefrist (zum Beispiel 24\u00a0Stunden vorher) und Absageweg (Telefon, E-Mail, später online) bestätigen. Ein Ausfallhonorar wird bewusst nicht erwähnt.',
      },
      {
        frage: 'Nehmen Sie neue Patientinnen und Patienten auf?',
        antwort: [
          'Ob wir aktuell neue Patientinnen und Patienten aufnehmen können, sagen wir Ihnen am Telefon. Rufen Sie uns dafür bitte während der Sprechzeiten an.',
          'Wenn Sie zum ersten Mal zu uns kommen, bringen Sie bitte Ihre Gesundheitskarte und vorhandene Unterlagen mit. Was genau hilfreich ist, lesen Sie bei der Frage „Was bringe ich zum ersten Termin mit?“ im Abschnitt „Rund um den Praxisbesuch“.',
        ],
        /* Sprungziel: id, die das Akkordeon auf /faq/ aus Thema und Frage bildet */
        link: { label: 'Was bringe ich zum ersten Termin mit?', href: '#frage-praxisbesuch-was-bringe-ich-zum-ersten-termin-mit' },
        pruefen:
          'Nimmt die Praxis neue Patientinnen und Patienten auf – uneingeschränkt, eingeschränkt oder derzeit nicht? Danach den ersten Absatz konkret formulieren.',
      },
      {
        frage: 'Machen Sie Hausbesuche?',
        antwort: [
          'Ja – für Patientinnen und Patienten unserer Praxis, denen der Weg zu uns wegen einer Erkrankung nicht möglich oder nicht zumutbar ist, zum Beispiel bei Bettlägerigkeit.',
          'Bitte rufen Sie möglichst früh am Tag an und schildern Sie kurz die Beschwerden; das können auch Angehörige oder Pflegekräfte übernehmen. Ob ein Hausbesuch nötig und möglich ist, klären wir dann gemeinsam am Telefon.',
          'Außerhalb unserer Sprechzeiten vermittelt der ärztliche Bereitschaftsdienst unter 116\u00a0117 bei Bedarf einen Hausbesuch.',
        ],
        link: { label: 'Kontakt und Telefon', href: '/kontakt/' },
        startseite: true,
        pruefen:
          'Hausbesuche bestätigen: an welchen Tagen oder in welchem Zeitfenster, in welchem Einzugsgebiet, bis wann anzumelden? Werden Pflegeheime regelmäßig betreut?',
      },
      {
        frage: 'Wer vertritt die Praxis im Urlaub?',
        antwort: [
          'Schließzeiten wegen Urlaub oder Fortbildung geben wir rechtzeitig auf dieser Website bekannt. Bei längerer Abwesenheit nennen wir dort auch die Praxis, die uns vertritt.',
          'Bitte denken Sie vor unserem Urlaub früh genug an Folgerezepte für Ihre Dauermedikamente. Außerhalb der Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117, im Notfall der Notruf 112.',
        ],
        link: { label: 'Sprechzeiten und Kontakt', href: '/kontakt/' },
        pruefen:
          'Vertretungspraxis und nächste Urlaubszeiten fehlen. Wird bei jeder Schließzeit eine Vertretung benannt oder nur bei längerer Abwesenheit (so steht es jetzt im Text)? Wo werden Schließzeiten zusätzlich bekannt gegeben (Aushang, Anrufbeantworter)? Auf der Website braucht es dafür einen pflegbaren Hinweis.',
      },
    ],
  },
  {
    slug: 'akut-notfall',
    titel: 'Akut, Infekt und Notfall',
    fragen: [
      {
        frage: 'Was tue ich in einem Notfall?',
        antwort: [
          'Bei lebensbedrohlichen Beschwerden wählen Sie sofort den Notruf 112. Dazu gehören zum Beispiel Brustschmerzen oder Druck auf der Brust, akute Atemnot, plötzliche Lähmungen, Sprach- oder Sehstörungen, Bewusstlosigkeit, starke Blutungen und schwere Verletzungen.',
          'Warten Sie in solchen Fällen bitte nicht ab und fahren Sie nicht selbst in die Praxis. Auch unser Formular und E-Mails sind für Notfälle nicht geeignet.',
          'Bei dringenden, aber nicht lebensbedrohlichen Beschwerden außerhalb unserer Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117.',
        ],
        link: { label: 'Akutsprechstunde und Notfall', href: '/leistungen/akut/#notfall' },
        startseite: true,
      },
      {
        frage: 'Die Praxis ist geschlossen und ich brauche ärztliche Hilfe. An wen wende ich mich?',
        antwort: [
          'Wenn Ihre Beschwerden nicht bis zur nächsten Sprechstunde warten können, erreichen Sie den ärztlichen Bereitschaftsdienst (Arztruf Hamburg) unter 116\u00a0117 – rund um die Uhr, kostenfrei und ohne Vorwahl.',
          'Dort werden Sie telefonisch beraten oder an eine Notfallpraxis verwiesen; bei Bedarf kommt eine Ärztin oder ein Arzt zu Ihnen nach Hause. Welche Notfallpraxis gerade geöffnet hat, erfahren Sie dort ebenfalls.',
          'Bei Lebensgefahr gilt immer der Notruf 112.',
        ],
        link: { label: 'Akutsprechstunde und Notfall', href: '/leistungen/akut/#notfall' },
      },
      {
        frage: 'Ich bin akut krank. Bekomme ich kurzfristig einen Termin?',
        antwort: [
          `Bei akuten Beschwerden rufen Sie uns bitte möglichst früh am Tag an. Wir besprechen mit Ihnen, wie dringend es ist, und sagen Ihnen, wann Sie in unsere ${sprechzeitenHinweise.akut.titel} kommen können.`,
          `Bitte kommen Sie nicht ohne Anmeldung, damit wir Sie gut einplanen können. Die ${sprechzeitenHinweise.akut.titel} findet ${sprechzeitenHinweise.akut.zeiten} statt.`,
        ],
        link: { label: 'Mehr zur Akutsprechstunde', href: '/leistungen/akut/' },
        pruefen:
          'Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Zeiten und Ablauf bestätigen. Mit der KV Hamburg klären, ob die Bezeichnung als besondere Sprechstunde angekündigt werden darf (§\u00a017 Abs.\u00a01 Satz\u00a04 BMV-Ä).',
      },
      {
        frage: 'Ich habe Husten, Fieber oder einen Magen-Darm-Infekt. Wie melde ich mich an?',
        antwort: [
          'Bitte rufen Sie uns an, bevor Sie in die Praxis kommen. Am Telefon sagen wir Ihnen, wann Sie kommen können und was Sie beim Besuch beachten sollten.',
          'So können wir Sie gezielt einplanen und nehmen Rücksicht auf andere Patientinnen und Patienten im Wartezimmer – besonders auf Menschen mit geschwächtem Immunsystem.',
          'Bei schwerer Atemnot oder anderen bedrohlichen Beschwerden wählen Sie bitte sofort den Notruf 112.',
        ],
        link: { label: 'Akut erkrankt – so erreichen Sie uns', href: '/leistungen/akut/' },
        startseite: true,
        pruefen:
          'Gibt es ein eigenes Zeitfenster für Patientinnen und Patienten mit Infekt (die alte Website nannte eine Infektionssprechstunde am späten Vormittag)? Soll in der Praxis eine Maske getragen werden?',
      },
      {
        frage: 'Wie funktioniert die Krankschreibung?',
        antwort: [
          'Wenn Sie krank sind und eine Krankschreibung benötigen, melden Sie sich bitte zuerst telefonisch bei uns – wir besprechen dann mit Ihnen, wie es weitergeht.',
          'Sind Sie gesetzlich versichert, übermitteln wir die Krankschreibung elektronisch an Ihre Krankenkasse. Ihr Arbeitgeber ruft die Daten dort ab; eine Diagnose erhält er nicht.',
          'Bitte melden Sie sich trotzdem wie gewohnt selbst und ohne Verzögerung bei Ihrem Arbeitgeber krank. Auf Wunsch erhalten Sie von uns einen Ausdruck für Ihre Unterlagen.',
        ],
        link: { label: 'Mehr zur Krankschreibung', href: '/leistungen/akut/' },
        pruefen:
          'Die telefonische Krankschreibung wird hier bewusst nicht beworben: Ihre Abschaffung ist politisch geplant, aber nicht beschlossen. Stand vor dem Livegang und zum 01.01.2027 prüfen. Wie erhalten Privatversicherte ihre Bescheinigung (Annahme: auf Papier)?',
      },
    ],
  },
  {
    slug: 'rezepte-befunde',
    titel: 'Rezepte, Überweisungen und Befunde',
    fragen: [
      {
        frage: 'Wie bestelle ich ein Folgerezept?',
        antwort: [
          'Für Medikamente, die Sie bereits von uns erhalten, fordern Sie ein Folgerezept am besten über das Formular im Bereich Service an. Sie können uns auch an unsere E-Mail-Adresse für Rezepte schreiben oder während der Sprechzeiten anrufen.',
          'Wir brauchen Ihren Namen, Ihr Geburtsdatum sowie Medikament, Wirkstärke und Packungsgröße – mehr müssen Sie auch in einer E-Mail nicht schreiben. Ob vor einem neuen Rezept ein Gespräch oder eine Kontrolle nötig ist, entscheidet die behandelnde Ärztin.',
        ],
        link: { label: 'Zum Rezeptwunsch', href: '/service/#rezept' },
        pruefen:
          'Bearbeitungszeit für Rezepte fehlt (bis wann wird ein E-Rezept digital unterschrieben?). Sollen Rezepte auch telefonisch bestellt werden können? Das Postfach für Rezepte muss eingerichtet sein.',
      },
      {
        frage: 'Muss meine Gesundheitskarte für ein Folgerezept eingelesen sein?',
        antwort: [
          'Bitte bringen Sie Ihre Gesundheitskarte zu jedem Praxisbesuch mit; beim ersten Besuch im Quartal lesen wir sie ein.',
          'Wurde die Karte im laufenden Quartal noch nicht eingelesen, kann es sein, dass wir Sie vor dem Rezept oder der Überweisung bitten, kurz mit der Karte vorbeizukommen. Wenn Sie unsicher sind, fragen Sie bei Ihrer Bestellung einfach nach.',
        ],
        pruefen:
          'Praxisregel festlegen: Muss die Gesundheitskarte im laufenden Quartal eingelesen sein, bevor ein Folgerezept oder eine Überweisung ausgestellt wird? Rechtlich ist das bei bekannten Patientinnen und Patienten nicht zwingend. Danach die Antwort eindeutig formulieren.',
      },
      {
        frage: 'Wie löse ich ein E-Rezept ein, und wie lange ist es gültig?',
        antwort: [
          'Am einfachsten stecken Sie Ihre Gesundheitskarte in der Apotheke in das Kartenlesegerät – eine PIN brauchen Sie dafür nicht. Alternativ nutzen Sie die E-Rezept-App, die App Ihrer Krankenkasse oder einen Ausdruck, den Sie auf Wunsch von uns erhalten.',
          'Einlösen können Sie das E-Rezept, sobald die Ärztin es digital unterschrieben hat. Zulasten der gesetzlichen Krankenkasse gilt es 28\u00a0Tage; danach können Sie es noch bis drei Monate nach Ausstellung einlösen, zahlen das Medikament dann aber selbst.',
          'Hilfsmittel, Verbandmittel und Betäubungsmittel werden weiterhin auf Papier verordnet.',
        ],
        link: { label: 'Folgerezept bestellen', href: '/service/#rezept' },
        pruefen:
          'Wie erhalten Patientinnen und Patienten Papierrezepte und Privatrezepte (Abholung in der Praxis, Post)? Die Ausnahmen vom E-Rezept (Hilfsmittel, Verbandmittel, Betäubungsmittel) gelten mit Stand November 2026; für Betäubungsmittel ist ein elektronisches Rezept in Vorbereitung – den Satz bei Änderungen anpassen.',
      },
      {
        frage: 'Wie bekomme ich eine Überweisung?',
        antwort: [
          'Eine Überweisung können Sie über das Formular im Bereich Service anfordern, alternativ per E-Mail oder telefonisch während der Sprechzeiten. Bitte nennen Sie die Fachrichtung und den Anlass.',
          'Ob eine Überweisung medizinisch sinnvoll ist, entscheidet die behandelnde Ärztin. In manchen Fällen ist dafür vorher ein Termin in der Praxis nötig.',
        ],
        link: { label: 'Zum Überweisungswunsch', href: '/service/#ueberweisung' },
        pruefen: 'Bearbeitungszeit und Ausgabe der Überweisung fehlen (Abholung in der Praxis oder Post).',
      },
      {
        frage: 'Wie kann ich Befunde oder Arztberichte an die Praxis senden?',
        antwort: [
          'Am besten über das Formular im Bereich Service. Dort können Sie bis zu fünf Dateien als PDF, JPG oder PNG hochladen – je Datei höchstens 8\u00a0MB, zusammen höchstens 20\u00a0MB. Die Dateien werden verschlüsselt übertragen.',
          'Geben Sie bitte Ihren Namen und Ihr Geburtsdatum an, damit wir die Unterlagen zuordnen können. Kopien können Sie auch in der Praxis abgeben oder per Post schicken – bitte keine Originale.',
        ],
        link: { label: 'Befunde hochladen', href: '/service/#befunde' },
        pruefen:
          'Technik vor dem Livegang prüfen: HTTPS erzwungen, Weg vom Formular in die Praxis geschützt, Dateigrenzen identisch mit dem Formular (5\u00a0Dateien, 8\u00a0MB je Datei, zusammen 20\u00a0MB, PDF/JPG/PNG).',
      },
      {
        frage: 'Kann ich Befunde auch per E-Mail schicken?',
        antwort: [
          'Bitte nutzen Sie dafür das Formular im Bereich Service. Normale E-Mails sind auf dem Übertragungsweg nicht durchgängig vor fremdem Zugriff geschützt – Befunde und Arztberichte senden Sie uns deshalb bitte nicht per E-Mail.',
          'Unsere E-Mail-Adresse für Rezepte finden Sie ebenfalls im Bereich Service. Für einen Rezept- oder Überweisungswunsch genügen Name, Geburtsdatum und das Medikament oder die Fachrichtung – bitte keine ausführlichen Krankheitsschilderungen.',
        ],
        link: { label: 'Zum Formular', href: '/service/#anfrage' },
        pruefen:
          'Postfach für Rezepte bestätigen, Transportverschlüsselung beim E-Mail-Empfang technisch prüfen und den Hinweistext mit der Datenschutzberatung der Praxis abstimmen. Der Text enthält bewusst keine pauschale Einwilligung in unverschlüsselte E-Mails.',
      },
    ],
  },
  {
    slug: 'vorsorge-impfungen',
    titel: 'Vorsorge und Impfungen',
    fragen: [
      {
        frage: 'Welche Vorsorgeuntersuchungen stehen mir zu?',
        antwort: [
          'Gesetzlich Versicherte können den Gesundheits-Check-up zwischen 18 und 34\u00a0Jahren einmal und ab 35\u00a0Jahren alle drei Jahre nutzen. Männer ab 65\u00a0Jahren können außerdem einmalig die Bauchschlagader per Ultraschall untersuchen lassen.',
          'Zur Krebsfrüherkennung in der Hausarztpraxis gehören das Hautkrebs-Screening ab 35\u00a0Jahren alle zwei Jahre, die Darmkrebs-Früherkennung ab 50\u00a0Jahren und für Männer ab 45\u00a0Jahren die jährliche Prostata-Früherkennung. Für Jugendliche zwischen 12 und 14\u00a0Jahren gibt es die Jugendgesundheitsuntersuchung J1.',
          'Weitere Früherkennungsuntersuchungen kommen hinzu, etwa in der frauenärztlichen Praxis; was zu den einzelnen Untersuchungen bei uns gehört, lesen Sie auf unserer Seite zur Vorsorge.',
        ],
        link: { label: 'Vorsorge im Überblick', href: '/leistungen/vorsorge/' },
        pruefen:
          'Stand November 2026. Der G-BA überprüft Check-up und Hautkrebs-Screening bis Ende 2027, die Ansprüche gelten bis dahin unverändert; eine Änderung der Krebsfrüherkennungs-Richtlinie soll zum 01.01.2027 in Kraft treten – danach prüfen. Bestätigen, welche dieser Untersuchungen die Praxis als Kassenleistung anbietet: Im Register der KV Hamburg ist nur das Hautkrebs-Screening ab 35\u00a0Jahren eingetragen (für eine der beiden Ärztinnen); die übrigen Untersuchungen und die J1 sind öffentlich nicht belegt.',
      },
      {
        frage: 'Kann ich mehrere Vorsorgeuntersuchungen an einem Termin verbinden?',
        antwort: [
          'Häufig ja. Das Hautkrebs-Screening kann zusammen mit dem Check-up stattfinden, bei Männern ab 65\u00a0Jahren auch der Ultraschall der Bauchschlagader.',
          'Sagen Sie uns bei der Terminvereinbarung, welche Untersuchungen Sie wünschen, damit wir genug Zeit einplanen. Dann erfahren Sie auch, ob Sie nüchtern kommen sollen; Ihren Impfpass bringen Sie bitte mit.',
        ],
        link: { label: 'Termin vereinbaren', href: '/kontakt/#termin' },
        pruefen:
          'Bestätigen, dass die Praxis diese Untersuchungen an einem Termin verbindet und ob Patientinnen und Patienten zum Check-up nüchtern kommen sollen. Das Hautkrebs-Screening ist laut KV-Register nur für eine der beiden Ärztinnen genehmigt.',
      },
      {
        frage: 'Wann ist der richtige Zeitpunkt für die Grippeimpfung, und für wen wird sie empfohlen?',
        antwort: [
          'Die Grippeimpfung wird jedes Jahr im Herbst empfohlen. Das Robert Koch-Institut nennt Oktober bis Mitte Dezember als günstigen Zeitraum. Auch später in der Saison kann sie noch nachgeholt werden.',
          'Empfohlen wird sie unter anderem allen ab 60\u00a0Jahren, Schwangeren, Menschen mit chronischen Erkrankungen, Bewohnerinnen und Bewohnern von Pflegeeinrichtungen sowie medizinischem Personal.',
          'Bitte bringen Sie Ihren Impfpass mit. Ob Sie für die Impfung einen Termin brauchen, erfahren Sie am Telefon.',
        ],
        link: { label: 'Impfungen in unserer Praxis', href: '/leistungen/impfungen-reise/' },
        startseite: true,
        pruefen:
          'Impforganisation bestätigen: Grippeimpfung mit oder ohne Termin, feste Impftage (alte Website: Impfsprechstunde am Donnerstagnachmittag)?',
      },
      {
        frage: 'Welche Impfungen werden Erwachsenen empfohlen?',
        antwort: [
          'Die Ständige Impfkommission (STIKO) empfiehlt, den Schutz gegen Tetanus und Diphtherie alle zehn Jahre aufzufrischen – einmalig zusammen mit Keuchhusten. Nach 1970 Geborenen, die nicht oder nur einmal gegen Masern geimpft sind oder ihren Impfstatus nicht kennen, wird eine einmalige Impfung empfohlen.',
          'Ab 60\u00a0Jahren kommen die Impfungen gegen Pneumokokken und Gürtelrose sowie die jährliche Grippeimpfung hinzu, ab 75\u00a0Jahren die einmalige Impfung gegen RSV (ein Atemwegsvirus) und die jährliche COVID-19-Impfung. Bei bestimmten Grunderkrankungen gelten einige Empfehlungen schon früher.',
          'Bringen Sie Ihren Impfpass einfach zum nächsten Termin mit – wir sehen ihn gemeinsam mit Ihnen durch.',
        ],
        link: { label: 'Impfungen im Überblick', href: '/leistungen/impfungen-reise/' },
        pruefen:
          'Jedes Jahr im Herbst gegen den aktuellen STIKO-Impfkalender prüfen (Stand: Empfehlungen 2026, COVID-19-Standardimpfung seit Juli 2026 erst ab 75\u00a0Jahren). Bietet die Praxis COVID-19- und RSV-Impfungen an?',
      },
      {
        frage: 'Bieten Sie Reiseimpfungen und Reiseberatung an?',
        antwort: [
          'Ja, vor einer Reise beraten wir Sie zu empfohlenen Impfungen; welche davon wir in der Praxis vornehmen, klären wir im Gespräch. Kommen Sie bitte frühzeitig: Impfungen und Impfserien sollten spätestens zwei Wochen vor Reisebeginn abgeschlossen sein.',
          'Reiseberatung und Reiseimpfungen für private Reisen sind in der Regel Selbstzahlerleistungen. Viele Krankenkassen erstatten die Kosten für Reiseimpfungen aber freiwillig ganz oder teilweise – fragen Sie vorab bei Ihrer Kasse nach.',
          'Die Gelbfieberimpfung erhalten Sie nur in staatlich zugelassenen Gelbfieber-Impfstellen.',
        ],
        link: { label: 'Impfungen und Reiseberatung', href: '/leistungen/impfungen-reise/' },
        pruefen:
          'Umfang der Reiseberatung bestätigen (welche Reiseimpfungen, empfohlener Vorlauf vor der Abreise) und dass sie als Selbstzahlerleistung abgerechnet wird. Die Praxis ist vermutlich keine Gelbfieber-Impfstelle – bitte bestätigen.',
      },
    ],
  },
  {
    slug: 'atteste-kosten',
    titel: 'Atteste und Kosten',
    fragen: [
      {
        frage: 'Was muss ich für ein Attest einreichen?',
        antwort: [
          'Bitte bringen Sie das Formular oder Schreiben der Stelle mit, die das Attest verlangt – zum Beispiel von Schule, Hochschule oder Arbeitgeber. Sagen Sie uns außerdem, wofür Sie das Attest benötigen und bis wann.',
          'Gibt es kein Formular, genügt eine kurze Beschreibung, was bescheinigt werden soll. Je nach Anlass ist vorher ein Termin für eine Untersuchung nötig; das klären wir mit Ihnen, wenn Sie sich melden.',
          'Melden Sie sich am besten früh, denn je nach Umfang braucht ein Attest etwas Zeit.',
        ],
        link: { label: 'Atteste und Eignungsuntersuchungen', href: '/leistungen/eignung-atteste/' },
        startseite: true,
        pruefen:
          'Bearbeitungszeit für Atteste fehlt. Können Formulare vorab eingereicht werden, und auf welchem Weg (Formular mit Upload, persönlich, Post)? Bis zur Bestätigung nennt der Text nur das Mitbringen.',
      },
      {
        frage: 'Was kostet ein Attest?',
        antwort: [
          'Atteste und Bescheinigungen für Schule, Studium, Beruf oder Freizeit sind in der Regel keine Leistung der gesetzlichen Krankenkassen. Wir berechnen sie nach der Gebührenordnung für Ärzte (GOÄ). Die Krankschreibung für Ihren Arbeitgeber gehört nicht dazu – sie ist Kassenleistung.',
          'Die Höhe richtet sich nach dem Aufwand: Eine kurze Bescheinigung kostet weniger als ein ausführliches Attest mit Befund oder Untersuchung. Orientierungswerte finden Sie in unserer Kostenübersicht für Selbstzahler; vorab informieren wir Sie über die voraussichtlichen Kosten.',
        ],
        link: { label: 'Kosten für Selbstzahler', href: '/selbstzahler/' },
        pruefen:
          'Orientierungswerte nur auf der Selbstzahler-Seite pflegen, damit keine widersprüchlichen Beträge entstehen. Preise von der Praxis bestätigen lassen.',
      },
      {
        frage: 'Bieten Sie Tauglichkeitsuntersuchungen für Tauchen und Lkw-Führerschein an?',
        antwort: [
          'Ja. Wir untersuchen die Tauchtauglichkeit und führen die ärztliche Untersuchung für den Lkw-Führerschein durch.',
          'Den Nachweis über Ihr Sehvermögen erhalten Sie für den Führerschein gesondert, zum Beispiel in einer augenärztlichen Praxis.',
          'Bitte vereinbaren Sie einen eigenen Termin und bringen Sie vorhandene Formulare mit. Beide Untersuchungen sind Selbstzahlerleistungen und werden nach der Gebührenordnung für Ärzte (GOÄ) berechnet.',
        ],
        link: { label: 'Eignungsuntersuchungen im Überblick', href: '/leistungen/eignung-atteste/' },
        pruefen:
          'Umfang bestätigen. Tauchtauglichkeit: Die Fachgesellschaft GTÜM sieht eine Lungenfunktionsprüfung als Pflichtbestandteil vor, die die Praxis nicht anbietet – wie wird das gelöst? Führerschein: nur ärztliche Bescheinigung nach Anlage\u00a05 Nr.\u00a01 FeV (Klassen C und CE); Sehtest und Leistungstests für Bus-Klassen nicht in der Praxis – korrekt?',
      },
      {
        frage: 'Behandeln Sie auch Privatversicherte und Selbstzahler?',
        antwort: [
          'Ja, wir behandeln gesetzlich und privat Versicherte sowie Selbstzahlerinnen und Selbstzahler.',
          'Privatärztliche Leistungen rechnen wir nach der Gebührenordnung für Ärzte (GOÄ) ab. Sie erhalten eine Rechnung, die Sie bei Ihrer Versicherung einreichen können.',
        ],
        link: { label: 'Informationen für Selbstzahler', href: '/selbstzahler/' },
        pruefen: 'Bestätigen, dass die Praxis gesetzlich und privat Versicherte behandelt.',
      },
      {
        frage: 'Was sind individuelle Gesundheitsleistungen (IGeL)?',
        antwort: [
          'Das sind ärztliche Leistungen, die nicht zum Leistungskatalog der gesetzlichen Krankenkassen gehören – zum Beispiel bestimmte Atteste, Tauglichkeitsuntersuchungen oder Reiseimpfungen. Sie entscheiden selbst, ob Sie eine solche Leistung wünschen.',
          'Vorher informieren wir Sie über die Leistung und die voraussichtlichen Kosten und halten Ihre Zustimmung schriftlich fest. Abgerechnet wird nach der Gebührenordnung für Ärzte (GOÄ); feste Pauschalpreise gibt es deshalb nicht.',
          'Untersuchungen, die wegen Beschwerden oder eines Krankheitsverdachts nötig sind, bleiben Kassenleistung.',
        ],
        link: { label: 'Selbstzahlerleistungen und Kosten', href: '/selbstzahler/' },
      },
    ],
  },
  {
    slug: 'praxisbesuch',
    titel: 'Rund um den Praxisbesuch',
    fragen: [
      {
        frage: 'Welche Ärztinnen arbeiten in Ihrer Praxis?',
        antwort: [
          `In unserer internistischen Hausarztpraxis in Hamburg-Fuhlsbüttel arbeiten ${aufzaehlung(aerztinnen.map((a) => nameImText(a.name)))}. ${aerztinnen.length === 2 ? 'Beide' : 'Alle'} sind Fachärztinnen für Innere Medizin und haben sich für die hausärztliche Versorgung entschieden: Mit Ihren Anliegen können Sie zuerst zu uns kommen, und wir betreuen Sie langfristig.`,
          /* Je Ärztin ein Satz: Zusatzbezeichnungen und weitere Sprachen (entfällt, wenn es nichts zu sagen gibt) */
          ...[aerztinnen.map(steckbriefSatz).filter(Boolean).join(' ')].filter(Boolean),
          'Unser Praxisteam ist meist Ihr erster Kontakt am Telefon und am Empfang.',
        ],
        link: { label: 'Praxis und Team', href: '/praxis/#team' },
        pruefen:
          'Namen, Facharzt- und Zusatzbezeichnungen und Sprachen kommen aus praxis.ts (aerztinnen) – bestätigt, sobald die offenen Punkte zu den Ärztinnen geklärt sind. „Beide“/„Alle“ setzt voraus, dass alle Ärztinnen Fachärztinnen für Innere Medizin sind. Der Satz zu den Sprachen sagt nur, dass eine Ärztin die Sprache spricht – nicht, dass Sprechstunden in dieser Sprache angeboten werden.',
      },
      {
        frage: 'Was bringe ich zum ersten Termin mit?',
        antwort: [
          'Bitte bringen Sie Ihre elektronische Gesundheitskarte beziehungsweise Ihre Versichertenkarte mit, außerdem Ihren Medikationsplan oder eine Liste aller Medikamente, die Sie einnehmen – auch der rezeptfreien. Hilfreich sind Ihr Impfpass sowie vorhandene Arztbriefe und Befunde.',
          'Falls vorhanden, gehören auch eine Überweisung, ein Allergie- oder Notfallpass und Ihre Brille oder Ihr Hörgerät dazu.',
          'Haben Sie eine elektronische Patientenakte (ePA), können wir nach dem Einlesen Ihrer Gesundheitskarte in der Regel die dort gespeicherten Dokumente einsehen.',
        ],
        link: { label: 'Termin vereinbaren', href: '/kontakt/#termin' },
        startseite: true,
        pruefen: 'Gibt es einen Anamnesebogen, den neue Patientinnen und Patienten vorab ausfüllen sollen?',
      },
      {
        frage: 'Arbeiten Sie mit der elektronischen Patientenakte (ePA)?',
        antwort: [
          'Ja. Wenn Sie gesetzlich versichert sind und der ePA nicht widersprochen haben, erhalten wir mit dem Einlesen Ihrer Gesundheitskarte für 90\u00a0Tage Zugriff auf Ihre Akte. Wir können dann vorhandene Dokumente einsehen und Befunde aus Ihrer Behandlung einstellen.',
          'Der ePA können Sie jederzeit widersprechen – bei Ihrer Krankenkasse oder in deren ePA-App. Sprechen Sie uns an, wenn Sie Fragen dazu haben.',
        ],
        pruefen:
          'Bestätigen, dass die Praxis die ePA im Alltag nutzt (Pflicht für Praxen seit 01.10.2025). Elektronischer Medikationsplan: Hamburg ist Modellregion der Erprobung, der bundesweite Start ist laut KBV voraussichtlich Anfang 2027 – nimmt die Praxis teil?',
      },
      {
        frage: 'Wie komme ich zur Praxis, und wo kann ich parken?',
        antwort: [
          `Unsere Adresse ist ${praxis.adresse.strasse}, ${praxis.adresse.plz} ${praxis.adresse.ort} (Stadtteil ${praxis.adresse.stadtteil}). ${anfahrt.orientierung}`,
          `${anfahrt.oepnv.map((o) => `${o.titel} – ${o.text}`).join(' ')} Eine Karte finden Sie auf der Kontaktseite.`,
          anfahrt.parken,
        ],
        link: { label: 'Anfahrt ansehen', href: '/kontakt/#anfahrt' },
        pruefen:
          'Anfahrt und Parken bestätigen: nächste Haltestellen und Gehzeiten, eigene oder reservierte Parkplätze, Fahrradstellplätze. Adresse, Wege und Parkhinweis kommen aus praxis.ts (anfahrt); der zweite Absatz nennt alle Verkehrsmittel aus anfahrt.oepnv mit Gehzeit.',
      },
      {
        frage: 'Ist die Praxis barrierefrei?',
        antwort: [
          'Wenn Sie auf einen Rollstuhl, einen Rollator oder Unterstützung angewiesen sind, sagen Sie uns bitte schon bei der Terminvereinbarung Bescheid. Wir besprechen dann mit Ihnen, wie der Zugang zur Praxis aussieht und wie wir Sie unterstützen können.',
          'Ist der Weg in die Praxis aus gesundheitlichen Gründen nicht möglich, klären wir mit Ihnen, ob ein Hausbesuch infrage kommt.',
        ],
        link: { label: 'Anfahrt und Zugang', href: '/kontakt/#anfahrt' },
        pruefen:
          'Angaben zur Barrierefreiheit fehlen: Etage, Stufen, Aufzug, Türbreite, WC. Öffentliche Quellen deuten auf keinen rollstuhlgerechten Eingang hin. Danach die Antwort konkret formulieren – bis dahin beantwortet der Text die Frage bewusst nicht mit Ja oder Nein.',
      },
      {
        frage: 'Bieten Sie Naturheilverfahren an?',
        antwort: [
          `Ja, als Ergänzung zur wissenschaftlich fundierten Inneren Medizin. ${zusatzSatz('Naturheilverfahren', 'In unserer Praxis ist die ärztliche Zusatzbezeichnung Naturheilverfahren vertreten.')} Ob und welches Verfahren Ihre Behandlung ergänzen kann, besprechen wir im persönlichen Gespräch.`,
          'Ob die Krankenkasse die Kosten übernimmt, hängt vom Verfahren ab. Das klären wir mit Ihnen vor Beginn der Behandlung.',
        ],
        link: { label: 'Naturheilverfahren als Ergänzung', href: '/leistungen/behandlung/#naturheilverfahren' },
        pruefen:
          'Welche Naturheilverfahren bietet die Praxis konkret an, und welche davon sind Kassen- oder Selbstzahlerleistung? Erst danach einzelne Verfahren nennen – ohne Wirkaussagen.',
      },
    ],
  },
];

/**
 * Kopf der Seite /faq/ – eigene Überschrift mit Thema (vorher „Gut zu wissen“ aus startseite.faq,
 * das auf der Startseite bleibt). SEO/GEO 25.11.2026.
 */
export const faqKopf: Kopf = {
  dachzeile: 'Fragen und Antworten',
  titel: 'Häufige Fragen an unsere Praxis',
  text: 'Machen Sie Hausbesuche? Was bringe ich zum ersten Termin mit? Hier finden Sie Antworten auf Fragen, die Patientinnen und Patienten unserer Hausarztpraxis in Hamburg-Fuhlsbüttel oft stellen.',
};

/**
 * Seitentitel und Meta-Beschreibung von /faq/. SEO/GEO 25.11.2026: Der Titel enthält „Fuhlsbüttel“, das Layout
 * hängt deshalb nichts an; „Hamburg-Fuhlsbüttel“ ohne Artikel – kein Anspruch, die einzige Praxis zu sein.
 */
export const faqSeo: Seo = {
  title: 'Häufige Fragen: Hausarztpraxis in Hamburg-Fuhlsbüttel',
  description:
    'Sprechzeiten, Termine, Rezepte, Notfall, Vorsorge, Impfungen und Kosten: Antworten auf häufige Fragen an unsere Hausarztpraxis in Hamburg-Fuhlsbüttel.',
};

/** Offene Punkte für die Praxis – werden nicht veröffentlicht. */
export const faqOffen: string[] = [
  'Sprechzeiten und Telefonzeiten bestätigen. Telefonnummer, Adresse, Anfahrt und Sprechzeiten werden aus src/data/praxis.ts bzw. src/lib/zeiten.ts importiert, nie abgetippt – Änderungen dort erscheinen in den FAQ von selbst.',
  'Akutsprechstunde: Bezeichnung (Akut-, Infekt- oder Notfallsprechstunde), Zeiten und Ablauf bestätigen. Gibt es ein eigenes Zeitfenster für Patientinnen und Patienten mit Infekt, und soll in der Praxis eine Maske getragen werden? Mit der KV Hamburg klären, ob die Bezeichnung als besondere Sprechstunde angekündigt werden darf (§\u00a017 Abs.\u00a01 Satz\u00a04 BMV-Ä).',
  'Hausbesuche: an welchen Tagen oder in welchem Zeitfenster, in welchem Einzugsgebiet, bis wann anzumelden? Werden Pflegeheime regelmäßig betreut?',
  'Neue Patientinnen und Patienten: Aufnahme uneingeschränkt, eingeschränkt oder derzeit nicht? Werden Kinder und Jugendliche behandelt (die Jugendgesundheitsuntersuchung J1 ist als Leistung genannt)?',
  'Online-Terminbuchung: Link aus der Praxissoftware in praxis.ts eintragen – der vorbereitete Absatz zur Online-Buchung in der Frage „Wie vereinbare ich einen Termin?“ erscheint dann von selbst. Über welchen Weg und mit welcher Frist sollen Termine abgesagt werden?',
  'Urlaub und Vertretung: Vertretungspraxis und nächste Schließzeiten fehlen. Wird bei jeder Schließzeit eine Vertretung benannt oder nur bei längerer Abwesenheit? Wo werden Schließzeiten bekannt gegeben (Website, Aushang, Anrufbeantworter)?',
  'Rezepte: Bearbeitungszeit (bis wann wird ein E-Rezept digital unterschrieben?), telefonische Bestellung erwünscht oder nicht, Ausgabe von Papier- und Privatrezepten (Abholung oder Post).',
  'Gesundheitskarte im Quartal: Verlangt die Praxis, dass die Karte im laufenden Quartal eingelesen ist, bevor sie ein Folgerezept oder eine Überweisung ausstellt? Rechtlich ist das bei bekannten Patientinnen und Patienten nicht zwingend; die FAQ ist deshalb offen formuliert.',
  'Überweisungen: Bearbeitungszeit und Ausgabe (Abholung in der Praxis oder Post).',
  'E-Mail-Adresse für Rezepte: Postfach muss eingerichtet sein. Transportverschlüsselung beim Empfang prüfen und den Hinweistext zur E-Mail mit der Datenschutzberatung der Praxis abstimmen.',
  'Formular mit Datei-Upload: Die FAQ nennt 5\u00a0Dateien, 8\u00a0MB je Datei, PDF/JPG/PNG und eine verschlüsselte Übertragung. Vor dem Livegang mit der tatsächlichen Technik abgleichen. Die FAQ sagt bewusst nicht, dass Unterlagen direkt in der Patientenakte landen.',
  'Befundmitteilung: Wie erfahren Patientinnen und Patienten Laborwerte und Befunde (nächster Termin, Telefonzeit, Anruf der Praxis)? Dazu gibt es noch keine FAQ, weil der Ablauf nicht bestätigt ist.',
  'Krankschreibung: Die telefonische Krankschreibung wird in der FAQ nicht beworben, weil ihre Abschaffung politisch geplant, aber nicht beschlossen ist. Vor dem Livegang und zum 01.01.2027 prüfen. Wie erhalten Privatversicherte ihre Bescheinigung?',
  'Vorsorge: Bestätigen, welche Früherkennungsuntersuchungen die Praxis als Kassenleistung anbietet (Check-up, Hautkrebs-Screening, Krebsfrüherkennung für Männer, Darmkrebs-Früherkennung, Ultraschall der Bauchschlagader, J1), ob sie an einem Termin verbunden werden und ob Patientinnen und Patienten zum Check-up nüchtern kommen sollen. Im Register der KV Hamburg ist nur das Hautkrebs-Screening ab 35\u00a0Jahren eingetragen, und zwar für eine der beiden Ärztinnen.',
  'Impfungen: Grippeimpfung mit oder ohne Termin, feste Impftage? Werden COVID-19- und RSV-Impfungen angeboten? Umfang der Reiseberatung, empfohlener Vorlauf, Abrechnung als Selbstzahlerleistung; Gelbfieber-Impfstelle ja oder nein?',
  'Atteste: Bearbeitungszeit und gewünschter Einreichweg für Formulare (nur mitbringen oder auch vorab senden?). Preise stehen bewusst nur auf der Selbstzahler-Seite.',
  'Tauglichkeitsuntersuchungen: Umfang und Standard der Tauchtauglichkeit (die Fachgesellschaft GTÜM sieht eine Lungenfunktionsprüfung vor, die die Praxis nicht anbietet). Führerschein: nur ärztliche Bescheinigung nach Anlage\u00a05 Nr.\u00a01 FeV, Sehtest extern – bitte bestätigen.',
  'Privatversicherte und Selbstzahler: bestätigen, dass die Praxis beide behandelt.',
  'Naturheilverfahren: Welche Verfahren werden angeboten, und welche sind Kassen- oder Selbstzahlerleistung? Die FAQ nennt deshalb noch keine einzelnen Verfahren.',
  'Elektronische Patientenakte: Nutzung im Praxisalltag bestätigen. Nimmt die Praxis an der Erprobung des elektronischen Medikationsplans teil (Hamburg ist Modellregion)?',
  'Anfahrt, Parken und Barrierefreiheit: Haltestellen und Gehzeiten, eigene Parkplätze, Etage, Stufen, Aufzug, Türbreite, WC. Die FAQ zur Barrierefreiheit ist bis zur Klärung allgemein gehalten und beantwortet die Frage nicht mit Ja oder Nein.',
  'Nicht aufgenommen, weil unbestätigt: Hausarztprogramm (hausarztzentrierte Versorgung) und Videosprechstunde. Bei Bedarf je eine Frage ergänzen.',
  'Pflege nach dem Livegang: Impf-FAQ jeden Herbst gegen den STIKO-Impfkalender prüfen; Vorsorge-FAQ zum 01.01.2027 (geplante Änderung der Krebsfrüherkennungs-Richtlinie) und nach Abschluss der G-BA-Überprüfung von Check-up und Hautkrebs-Screening (bis Ende 2027); E-Rezept-FAQ bei geänderten Vorgaben (Gültigkeit, Verordnungen auf Papier – ein elektronisches Rezept für Betäubungsmittel ist in Vorbereitung); Kosten-FAQ bei Inkrafttreten einer neuen GOÄ.',
];
