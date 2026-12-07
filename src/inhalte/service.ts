import type { ServiceTexte } from './typen';

/**
 * Texte der Service-Seite: Termin, Rezept, Überweisung, Befunde, E-Mail,
 * Praxis-App, Krankschreibung und das Anfrageformular.
 *
 * Telefon, Fax, E-Mail-Adressen und Sprechzeiten stehen nicht hier, sondern in
 * src/data/praxis.ts. Die Texte umschreiben sie nur.
 *
 * Der Abschnitt `patmed` nennt den Namen der App, weil Patientinnen und
 * Patienten sie sonst nicht finden. Er wird nur angezeigt, wenn die Praxis die
 * App nutzt (praxis.patmedAktiv). Alle anderen Abschnitte kommen ohne die App aus.
 */
export const service: ServiceTexte = {
  kopf: {
    dachzeile: 'Service',
    titel: 'Termine, Rezepte, Überweisungen und Befunde',
    text: 'Vieles lässt sich klären, ohne dass Sie dafür in die Praxis kommen müssen. Hier lesen Sie, wie Sie bei unserer Hausarztpraxis in Hamburg-Fuhlsbüttel einen Termin vereinbaren, ein Folgerezept oder eine Überweisung bestellen und uns Befunde zukommen lassen.',
  },

  termin: {
    titel: 'Termin vereinbaren',
    text: [
      'Ihren Termin vereinbaren Sie telefonisch während unserer Sprechzeiten. Nennen Sie uns dabei kurz Ihr Anliegen – so können wir genug Zeit für Sie einplanen.',
    ],
    hinweise: [
      'Bei akuten Beschwerden rufen Sie uns bitte an.',
      'Wenn Sie einen Termin nicht wahrnehmen können, sagen Sie bitte so früh wie möglich ab. Dann können wir die Zeit anderen Patientinnen und Patienten anbieten.',
    ],
    /* Erscheint erst, wenn praxis.terminUrl eingetragen ist – deshalb im Präsens formuliert. */
    online: {
      text: [
        'Sie können Ihren Termin auch online buchen. Die Online-Terminbuchung läuft über einen externen Terminservice – die Termin-Schaltflächen dieser Website führen direkt dorthin. Sie verlassen dafür unsere Website.',
      ],
      hinweise: [
        'Für die Online-Buchung brauchen Sie eine E-Mail-Adresse.',
        'Für die Online-Buchung gelten die Datenschutzhinweise des Terminservice. Sie finden sie auf der Buchungsseite.',
      ],
      schritte: [
        'Sie öffnen die Online-Buchung und beantworten die Frage „Bereits Patient:in?“.',
        'Unter „Versicherung“ geben Sie an, wie Sie versichert sind.',
        'Unter „Terminart“ wählen Sie aus, worum es geht.',
        'Unter „Terminwahl“ suchen Sie sich einen freien Termin aus.',
        'Unter „Persönliche Daten“ tragen Sie Ihren Namen, Ihr Geburtsdatum, Ihre Telefonnummer und Ihre E-Mail-Adresse ein.',
        'In der „Zusammenfassung“ prüfen Sie Ihre Angaben. Mit „Termin buchen“ schicken Sie die Buchung ab.',
        'Sie erhalten eine E-Mail mit einem Bestätigungslink. Bitte klicken Sie diesen Link an – ohne diesen Schritt bleibt die Buchung unvollständig. Danach bekommen Sie per E-Mail eine Rückmeldung zu Ihrem Termin.',
      ],
    },
    pruefen: 'Online-Terminbuchung ist noch nicht eingerichtet: Adresse der Buchungsseite aus der Praxissoftware in die Praxisdaten eintragen. Absatz, Hinweise und Schritte zur Online-Buchung erscheinen erst dann. Wird die Versicherungsart abgefragt (sonst Schritt 2 streichen)? Welche Terminarten sind online buchbar, und für wen?',
  },

  rezept: {
    titel: 'Folgerezept bestellen',
    text: [
      'Medikamente, die Sie bereits von uns erhalten, können Sie über das Formular auf dieser Seite als Folgerezept bestellen. Wenn Sie lieber mit uns sprechen, erreichen Sie uns telefonisch während unserer Sprechzeiten. Ob vor dem nächsten Rezept ein Gespräch oder eine Kontrolle sinnvoll ist, entscheiden unsere Ärztinnen im Einzelfall.',
      'Verschreibungspflichtige Medikamente erhalten gesetzlich Versicherte in der Regel als E-Rezept (elektronisches Rezept). Es wird digital gespeichert, einen Papierausdruck brauchen Sie nicht. Einlösen können Sie es, sobald es ärztlich unterschrieben ist.',
    ],
    hinweise: [
      'Für Ihre Anfrage brauchen wir: Vor- und Nachname, Geburtsdatum, Name des Medikaments, Wirkstärke und Packungsgröße.',
      'Bestellen Sie bitte rechtzeitig, bevor Ihr Vorrat zu Ende geht.',
      'Statt mit der Gesundheitskarte können Sie das E-Rezept auch mit der E-Rezept-App einlösen. Auf Wunsch erhalten Sie von uns einen Ausdruck.',
      'Ein E-Rezept können Sie in der Regel 28\u00a0Tage lang zulasten der gesetzlichen Krankenkasse einlösen. Danach gilt es noch bis drei Monate nach der Ausstellung – das Medikament zahlen Sie dann selbst.',
      'Manche Verordnungen gibt es weiterhin auf Papier, zum Beispiel für Hilfsmittel, Verbandmittel oder Betäubungsmittel.',
      'Wenn Sie privat versichert sind, geben Sie das bitte in Ihrer Anfrage an.',
    ],
    schritte: [
      'Rezept anfragen: Sie nennen uns Medikament, Wirkstärke und Packungsgröße – zum Beispiel über das Formular auf dieser Seite.',
      'Ausstellen: Wir prüfen Ihre Anfrage. Spricht nichts dagegen, stellt die Ärztin das E-Rezept aus und unterschreibt es digital.',
      'Einlösen: Sie gehen in eine Apotheke Ihrer Wahl und stecken dort Ihre Gesundheitskarte in das Lesegerät. Eine PIN brauchen Sie nicht.',
    ],
    pruefen: 'Bearbeitungszeit bestätigen: Bis wann werden E-Rezepte unterschrieben? Muss die Gesundheitskarte im laufenden Quartal eingelesen sein? Wie werden Papier- und Privatrezepte ausgegeben (Abholung oder Post)? Sollen Rezepte auch telefonisch oder am Empfang bestellt werden können? Der Text nennt nur das Formular als Bestellweg und verweist sonst allgemein auf die telefonische Erreichbarkeit.',
  },

  ueberweisung: {
    titel: 'Überweisung anfordern',
    text: [
      'Eine Überweisung zu einer Fachärztin oder einem Facharzt können Sie über das Formular auf dieser Seite anfordern. Sie können uns auch während unserer Sprechzeiten anrufen.',
      'Ob vorher ein Termin bei uns sinnvoll ist, entscheiden unsere Ärztinnen im Einzelfall. Wir melden uns bei Ihnen, wenn wir dazu Fragen haben.',
    ],
    hinweise: [
      'Nennen Sie bitte die Fachrichtung, zum Beispiel Kardiologie oder Orthopädie.',
      'Schreiben Sie kurz dazu, worum es geht, etwa „Kontrolluntersuchung“. Eine ausführliche Schilderung ist nicht nötig.',
      'Wenn Sie schon einen Termin in der Facharztpraxis haben, nennen Sie uns bitte das Datum.',
    ],
    pruefen: 'Bearbeitungszeit für Überweisungen bestätigen. Wie erhalten Patientinnen und Patienten die Überweisung: Abholung in der Praxis oder Versand per Post? Muss die Gesundheitskarte im laufenden Quartal eingelesen sein? Sollen Überweisungen auch telefonisch oder am Empfang angefordert werden können?',
  },

  befunde: {
    titel: 'Befunde und Arztberichte senden',
    text: [
      'Arztberichte, Entlassbriefe und andere Befunde können Sie uns über das Formular auf dieser Seite schicken. Diesen Weg empfehlen wir, weil Ihre Dateien dabei verschlüsselt übertragen werden.',
      'Damit wir Ihre Unterlagen sicher zuordnen können, brauchen wir Ihren Namen und Ihr Geburtsdatum. Wenn Sie Unterlagen lieber auf Papier abgeben möchten, bringen Sie bitte Kopien mit und behalten Sie die Originale.',
    ],
    hinweise: [
      'Am besten eignet sich eine PDF-Datei. Ein gut lesbares Foto (JPG oder PNG) geht ebenfalls.',
      'Sie können bis zu 5\u00a0Dateien auf einmal senden. Jede Datei darf höchstens 8\u00a0MB groß sein, alle zusammen höchstens 20\u00a0MB.',
      'Fotografieren Sie jede Seite einzeln, bei gutem Licht und möglichst gerade von oben. Der Text sollte bis zum Rand scharf und lesbar sein.',
      'Geben Sie der Datei einen Namen, an dem man den Inhalt erkennt, zum Beispiel „Arztbericht-Kardiologie.pdf“.',
      'Senden Sie bitte nur Unterlagen, die Sie selbst betreffen oder für die Sie handeln dürfen.',
    ],
    pruefen: 'Bitte mit einem Testdokument prüfen, ob PDF, JPG und PNG problemlos in die Praxissoftware übernommen werden. Sollen Abgabe am Empfang, Post und Briefkasten als weitere Wege genannt werden? Wie erfahren Patientinnen und Patienten ihre Befunde und Laborwerte?',
  },

  email: {
    /* „Alternativ“: Das Formular bleibt der Hauptweg, die E-Mail nur der zweite Weg (recherche/recht.md, Abschnitt
       „E-Mail-Adresse rezepte@“: gesicherten Kanal vor die rezepte@-Adresse stellen; Postfach noch unbestätigt).
       Deshalb kein Thema „Rezepte per E-Mail“ in der Überschrift. Anker #email bleibt. */
    titel: 'Alternativ per E-Mail',
    text: [
      'Rezept- und Überweisungswünsche können Sie uns auch per E-Mail schicken. Für einen Rezeptwunsch genügen Ihr Name, Ihr Geburtsdatum und das Medikament mit Wirkstärke und Packungsgröße.',
      'E-Mails sind auf dem Übertragungsweg nicht durchgängig vor fremdem Zugriff geschützt. Der sicherere Weg ist das Formular auf dieser Seite: Dort werden Ihre Angaben verschlüsselt übertragen. Befunde und Arztberichte senden Sie uns bitte nicht per E-Mail, sondern über das Formular.',
    ],
    hinweise: [
      'Schreiben Sie in eine E-Mail bitte nur das Nötigste und keine ausführlichen Krankheitsschilderungen.',
      'Medizinische Fragen besprechen wir mit Ihnen im Gespräch, nicht per E-Mail.',
      'E-Mails lesen wir nur während unserer Sprechzeiten. Für akute Beschwerden und Notfälle ist eine E-Mail nicht geeignet.',
    ],
    pruefen: 'Postfach für Rezepte und Befunde anlegen bzw. bestätigen. Wer liest es, und wie oft? Verschlüsselten Empfang beim Anbieter prüfen lassen und den Text mit der Datenschutzberatung der Praxis abstimmen. Der Text enthält bewusst keine pauschale Einwilligung in unverschlüsselte E-Mails.',
  },

  patmed: {
    titel: 'Rezepte und Dokumente per App',
    text: [
      'Wenn Sie ein Smartphone nutzen, erreichen Sie uns auch über die App „PatMed“. Darüber können Sie Folgerezepte anfragen und uns Arztberichte als PDF oder Foto senden.',
      'Die App ist ein zusätzlicher Weg. Alle Anliegen können Sie weiterhin über das Formular, telefonisch oder persönlich klären.',
    ],
    hinweise: [
      'In der App können Sie nur Medikamente anfragen, die auf Ihrem aktuellen Medikationsplan stehen und die wir Ihnen bereits verordnet haben.',
      'Laut Hersteller werden Nachrichten zwischen der App und unserer Praxis Ende-zu-Ende verschlüsselt übertragen.',
      'Für akute Beschwerden und Notfälle ist die App nicht gedacht.',
    ],
    schritte: [
      'App laden: Sie finden „PatMed“ im App-Store Ihres Smartphones. Die App ist für Sie kostenlos.',
      'QR-Code scannen: In der Praxis erhalten Sie von uns einen persönlichen QR-Code. Sie scannen ihn einmalig mit der App und verbinden sie so mit unserer Praxis.',
      'Rezept anfragen oder Dokument senden: In der App fragen Sie ein Folgerezept an oder schicken uns einen Arztbericht als PDF oder Foto.',
    ],
    pruefen: 'Nutzt die Praxis die App? Sind Nachrichten, Dokumentenversand und Rezeptanfrage dort freigegeben, und wer gibt den QR-Code aus? Der Abschnitt bleibt ausgeblendet, bis die Praxis das bestätigt. Sicherheitsangaben stammen nur vom Hersteller und sind deshalb so gekennzeichnet.',
  },

  krankschreibung: {
    titel: 'Krankschreibung',
    text: [
      'Wenn Sie krank sind und nicht arbeiten können, stellen wir nach ärztlicher Einschätzung eine Arbeitsunfähigkeitsbescheinigung aus. Sind Sie gesetzlich versichert, übermitteln wir sie elektronisch an Ihre Krankenkasse (elektronische Arbeitsunfähigkeitsbescheinigung, kurz eAU). Ihr Arbeitgeber ruft die Daten dort ab.',
      'Sie selbst melden sich weiterhin unverzüglich bei Ihrem Arbeitgeber krank. Auf Wunsch erhalten Sie von uns einen Ausdruck für Ihre Unterlagen.',
    ],
    hinweise: [
      'Für eine Krankschreibung vereinbaren Sie bitte telefonisch einen Termin während unserer Sprechzeiten. Ob und wie lange Sie krankgeschrieben werden, entscheidet die Ärztin in der Regel nach einer Untersuchung in der Praxis.',
      'Über das Formular oder per E-Mail können wir keine Krankschreibung ausstellen.',
    ],
    pruefen: 'Die telefonische Krankschreibung wird hier bewusst nicht beworben (Abschaffung politisch vereinbart, nicht beschlossen); sie steht nur als eigene Frage auf der Leistungsseite „Akutsprechstunde und Notfall“. Wie erhalten Privatversicherte ihre Bescheinigung?',
  },

  formular: {
    titel: 'Ihre Anfrage an die Praxis',
    einleitung: 'Mit diesem Formular bestellen Sie ein Folgerezept, fordern eine Überweisung an oder senden uns Befunde und Arztberichte. Es ist für Patientinnen und Patienten gedacht, die bereits bei uns in Behandlung sind.',
    hinweisNotfall: 'Dieses Formular ist nicht für Notfälle und akute Beschwerden gedacht. Wir lesen Anfragen nur während unserer Sprechzeiten. Bei akuten Beschwerden rufen Sie uns bitte an. In lebensbedrohlichen Notfällen wählen Sie die 112. Außerhalb unserer Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter 116\u00a0117.',
    hinweisDatenschutz: 'Ihre Angaben und Dateien werden verschlüsselt übertragen (HTTPS). Wir nutzen sie ausschließlich, um Ihr Anliegen zu bearbeiten.',
    checkbox: 'Ich habe die Hinweise zum Datenschutz zur Kenntnis genommen.',
    senden: 'Anfrage senden',
    erfolg: {
      titel: 'Vielen Dank – Ihre Anfrage ist bei uns eingegangen',
      text: 'Wir bearbeiten sie während unserer Sprechzeiten und melden uns, wenn wir Rückfragen haben. Bei dringenden Anliegen rufen Sie uns bitte an.',
      beschreibung: 'Ihre Anfrage ist bei uns eingegangen. Wir bearbeiten sie während unserer Sprechzeiten und melden uns, wenn wir Rückfragen haben.',
    },
    fehler: {
      titel: 'Ihre Anfrage konnte nicht gesendet werden',
      text: 'Bitte versuchen Sie es noch einmal. Haben Sie Dateien angehängt, prüfen Sie bitte auch Format und Größe: PDF, JPG oder PNG, höchstens 5\u00a0Dateien mit je höchstens 8\u00a0MB, zusammen höchstens 20\u00a0MB. Wenn es weiterhin nicht klappt, rufen Sie uns bitte während unserer Sprechzeiten an.',
      beschreibung: 'Ihre Anfrage an die Praxis konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal oder rufen Sie uns während der Sprechzeiten an.',
      zurueck: 'Mit der Zurück-Taste Ihres Browsers kommen Sie zum ausgefüllten Formular zurück – Ihre Eingaben sind dort meist noch vorhanden. Angehängte Dateien wählen Sie bitte neu aus. Der Knopf „Zurück zum Formular“ öffnet das Formular dagegen leer.',
    },
    felder: {
      anliegen: {
        label: 'Ihr Anliegen',
        hilfe: 'Bitte wählen Sie aus, worum es geht.',
      },
      vorname: {
        label: 'Vorname',
      },
      nachname: {
        label: 'Nachname',
      },
      geburtsdatum: {
        label: 'Geburtsdatum',
        hilfe: 'Damit wir Ihre Anfrage sicher zuordnen können.',
        platzhalter: 'TT.MM.JJJJ',
      },
      telefon: {
        label: 'Telefonnummer',
        hilfe: 'Für Rückfragen – möglichst eine Nummer, unter der wir Sie tagsüber erreichen.',
      },
      email: {
        label: 'E-Mail-Adresse',
        hilfe: 'Für Rückfragen zu Ihrer Anfrage.',
        platzhalter: 'name@beispiel.de',
      },
      versicherung: {
        label: 'Versicherung',
        hilfe: 'Bitte geben Sie an, ob Sie gesetzlich oder privat versichert sind.',
      },
      medikamente: {
        label: 'Medikament, Wirkstärke und Packungsgröße',
        hilfe: 'Bitte nur Medikamente, die Sie bereits von uns erhalten – eines pro Zeile.',
        platzhalter: 'z.\u00a0B. Pantoprazol 40\u00a0mg, 100\u00a0Stück',
      },
      fachrichtung: {
        label: 'Fachrichtung und Anlass',
        hilfe: 'An welche Fachrichtung sollen wir überweisen, und worum geht es? Ein Stichwort genügt.',
        platzhalter: 'z.\u00a0B. Kardiologie, Kontrolluntersuchung',
      },
      nachricht: {
        label: 'Nachricht',
        hilfe: 'Bitte keine ausführlichen Krankheitsschilderungen und keine Notfälle. Bei akuten Beschwerden rufen Sie uns an.',
        platzhalter: 'Kurze Ergänzung zu Ihrem Anliegen',
      },
      dateien: {
        label: 'Dateien hinzufügen',
        hilfe: 'PDF, JPG oder PNG. Höchstens 5\u00a0Dateien, je Datei höchstens 8\u00a0MB, zusammen höchstens 20\u00a0MB. Bitte achten Sie darauf, dass alles gut lesbar ist.',
        platzhalter: 'Dateien auswählen',
      },
    },
    anliegen: {
      rezept: {
        label: 'Folgerezept',
        text: 'Sie brauchen ein Medikament erneut, das Sie bereits von uns erhalten.',
      },
      ueberweisung: {
        label: 'Überweisung',
        text: 'Sie benötigen eine Überweisung zu einer Fachärztin oder einem Facharzt.',
      },
      befund: {
        label: 'Befund oder Arztbericht',
        text: 'Sie möchten uns Unterlagen als PDF oder Foto senden.',
      },
      sonstiges: {
        label: 'Sonstiges',
        text: 'Sie haben ein anderes organisatorisches Anliegen, das nicht dringend ist.',
      },
    },
  },

  /* SEO/GEO 25.11.2026: Titel auf den eigenen Zweck der Seite (Termine gehören zu /kontakt/), Basis hängt
     „ | Hausarztpraxis Fuhlsbüttel“ an (gerendert 60 Zeichen); Beschreibung mit Praxisart und Ort */
  seo: {
    title: 'Rezepte, Überweisungen, Befunde',
    description: 'Folgerezept oder Überweisung bestellen, Befunde per Formular hochladen, Termin vereinbaren: der Service unserer Hausarztpraxis in Hamburg-Fuhlsbüttel.',
  },

  offen: [
    'Online-Terminbuchung: Adresse der Buchungsseite aus der Praxissoftware kopieren und in den Praxisdaten eintragen – dann erscheinen die Texte unter termin.online von selbst. Welche Terminarten sollen online buchbar sein, und für wen (bekannte und neue Patientinnen und Patienten)? Wird die Versicherungsart abgefragt?',
    'Bearbeitungszeiten: Bis wann werden E-Rezepte unterschrieben, wie lange dauern Überweisungen? Die Texte nennen bewusst keine Fristen.',
    'Gesundheitskarte: Muss die Karte im laufenden Quartal eingelesen sein, bevor ein Folgerezept oder eine Überweisung ausgestellt wird? Das ist eine Entscheidung der Praxis und steht deshalb noch nicht im Text.',
    'Ausgabe von Überweisungen, Papier- und Privatrezepten: Abholung in der Praxis oder Versand per Post?',
    'Bestellung von Rezepten und Überweisungen am Telefon oder am Empfang: erwünscht oder lieber nur über das Formular? Die Texte nennen das Formular als Bestellweg und verweisen sonst nur allgemein auf die telefonische Erreichbarkeit.',
    'Postfach für Rezepte und Befunde: Existiert es bereits, wer liest es und wie oft? Verschlüsselten Empfang beim Anbieter prüfen lassen.',
    'Formular und sichtbare E-Mail-Adresse mit der Datenschutzberatung der Praxis abstimmen. Dürfen auch Personen anfragen, die noch nicht bei der Praxis in Behandlung sind? Die Einleitung beschränkt das Formular derzeit auf bekannte Patientinnen und Patienten.',
    'Formular: Soll es eine Eingangsbestätigung per E-Mail geben? Der Erfolgstext verspricht nur eine Rückmeldung bei Rückfragen.',
    'Dateiformate: PDF, JPG und PNG mit einem Testdokument in der Praxissoftware prüfen.',
    'Feld „Versicherung“: Der Hilfetext passt zu einer Auswahl (gesetzlich, privat) und zu einem Freitextfeld. Soll zusätzlich „Selbstzahler“ angeboten werden?',
    'Praxis-App: Wird sie genutzt, und sind Nachrichten, Dokumentenversand und Rezeptanfrage freigegeben? Wer gibt den QR-Code aus? Bis zur Bestätigung bleibt der Abschnitt ausgeblendet.',
    'Krankschreibung für Privatversicherte: Bescheinigung auf Papier? Bitte bestätigen, erst dann in den Text aufnehmen.',
    'Befundmitteilung: Wie erfahren Patientinnen und Patienten Laborwerte und Befunde (Termin, Telefonzeit)? Dazu gibt es noch keinen Text.',
  ],
};
