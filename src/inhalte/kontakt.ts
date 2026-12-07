import type { KontaktTexte } from './typen';
import { praxis, anfahrt } from '../data/praxis';
import { aufzaehlung } from '../lib/zeiten';

/**
 * Texte der Kontaktseite.
 *
 * Telefon, Fax, E-Mail, Adresse, Sprechzeiten und ÖPNV-Angaben stehen nicht
 * hier, sondern in src/data/praxis.ts. Wo die Texte sie nennen (Adresse, Stadtteil,
 * Bezirk, Verkehrsmittel und Linien), werden sie von dort importiert, nie abgetippt.
 */
const { adresse } = praxis;
/** Verkehrsmittel aus anfahrt.oepnv: „U-Bahn, S-Bahn und Bus“ */
const verkehrsmittel = aufzaehlung(anfahrt.oepnv.map((o) => o.titel));
/** Linie, mit der der Text beginnt („U1 …“, „S1 …“), sonst das Verkehrsmittel: „U1, S1 und Bus“ */
const linien = aufzaehlung(anfahrt.oepnv.map((o) => o.text.match(/^[US]\d+\b/)?.[0] ?? o.titel));
export const kontakt: KontaktTexte = {
  kopf: {
    dachzeile: 'Kontakt und Anfahrt',
    titel: 'So erreichen Sie uns',
    /* Kurz gehalten (Kundenfeedback 25.11.2026): Die Knöpfe darunter nennen Termin, ersten Besuch und Anfahrt selbst.
       SEO/GEO 25.11.2026: Praxisart und Ort im ersten Satz – auch mobil sichtbar, wo die Adresskarte erst weiter unten steht.
       Kein Artikel vor dem Straßennamen. */
    text: `Unsere Hausarztpraxis liegt in ${adresse.ort}-${adresse.stadtteil}, ${adresse.strasse}. Sie erreichen uns telefonisch, über unser Formular oder persönlich in der Praxis.`,
  },

  termin: {
    titel: 'Termin vereinbaren',
    text: [
      'Rufen Sie uns während unserer Sprechzeiten an. Wir suchen gemeinsam mit Ihnen einen passenden Termin.',
    ],
    /* Erscheint erst, wenn praxis.terminUrl eingetragen ist – deshalb im Präsens formuliert. */
    online: {
      text: [
        'Sie können Ihren Termin auch online buchen. Die Online-Terminbuchung läuft über einen externen Terminservice – die Termin-Schaltflächen dieser Website führen direkt dorthin. Wie die Buchung abläuft, lesen Sie im Bereich Service.',
      ],
    },
    hinweise: [
      'Nennen Sie uns bitte kurz Ihr Anliegen. So planen wir genug Zeit für Sie ein.',
      'Bei akuten Beschwerden rufen Sie bitte möglichst früh am Tag an.',
      'Wenn Sie einen Termin nicht wahrnehmen können, sagen Sie bitte so früh wie möglich ab. Dann können wir die Zeit anderen Patientinnen und Patienten anbieten.',
      'Bringen Sie zum Termin bitte Ihre Gesundheitskarte mit.',
    ],
    pruefen: 'Online-Terminbuchung ist noch nicht eingerichtet. Gibt es eine Frist für Absagen (z.\u00a0B. 24\u00a0Stunden vorher) und einen gewünschten Weg dafür? Ablauf bei akuten Beschwerden bestätigen.',
  },

  /*
   * Der Abschnitt „Erreichbarkeit“ steht nicht mehr auf der Kontaktseite (weniger Text, Kundenwunsch).
   * Der erste Satz bleibt: Die FAQ-Seite zeigt ihn im Abschluss „Ihre Frage war nicht dabei?“.
   */
  erreichbarkeit: {
    titel: 'Erreichbarkeit',
    text: ['Telefonisch erreichen Sie uns während unserer Sprechzeiten.'],
  },

  anfahrt: {
    titel: 'Anfahrt',
    text: [
      /* Die eine Stelle mit Bezirk (Wegbeschreibung); keine Nachbarstadtteile, keine Buslinien */
      `Unsere Praxis liegt in einem Wohngebiet im Stadtteil ${adresse.stadtteil}, Bezirk ${adresse.bezirk}. Sie erreichen uns mit ${verkehrsmittel}, mit dem Fahrrad oder mit dem Auto.`,
      'Wenn Sie nicht gut zu Fuß sind oder Unterstützung brauchen, sagen Sie uns bitte bei der Terminvereinbarung Bescheid. Dann besprechen wir mit Ihnen, wie wir Sie unterstützen können.',
    ],
    pruefen: 'Barrierefreiheit bestätigen (Etage, Stufen, Aufzug, Türbreite, WC). Gibt es eigene Parkplätze und Fahrradstellplätze? Haltestellen und Gehzeiten in den Praxisdaten prüfen.',
  },

  neupatienten: {
    titel: 'Zum ersten Mal bei uns',
    text: [
      'Sie möchten zum ersten Mal zu uns kommen? Rufen Sie uns bitte während unserer Sprechzeiten an. Wir sagen Ihnen, ob und wann wir Ihnen einen ersten Termin anbieten können.',
      'Bitte bringen Sie zum ersten Termin Folgendes mit, soweit Sie es haben.',
    ],
    hinweise: [
      'Ihre Gesundheitskarte oder Versichertenkarte',
      'Ihren Medikationsplan oder eine Liste Ihrer Medikamente',
      'Ihren Impfpass',
      'Arztbriefe und Befunde, die Ihnen vorliegen – gern in Kopie',
      'Allergiepass oder Notfallausweis',
      'Überweisung, falls Sie eine haben',
      'Brille oder Hörgerät, wenn Sie sie brauchen',
    ],
    pruefen: 'Nimmt die Praxis neue Patientinnen und Patienten auf – uneingeschränkt, eingeschränkt oder zurzeit nicht? Gibt es einen Anamnesebogen, der vorab ausgefüllt werden soll?',
  },

  /* SEO/GEO 25.11.2026: „Sprechzeiten“ im Titel (häufige Suche; die alte Adresse sprechzeiten.html leitet hierher um),
     Basis hängt „ | Hausarztpraxis Fuhlsbüttel“ an (gerendert 59 Zeichen). Beschreibung beginnt mit der Adresse aus praxis.ts,
     die Linien kommen aus anfahrt.oepnv (gerendert 146 Zeichen – bei Änderungen dort die Länge prüfen, 120–155). */
  seo: {
    title: 'Kontakt, Sprechzeiten, Anfahrt',
    description: `${adresse.strasse}, ${adresse.plz} ${adresse.ort}-${adresse.stadtteil}: Telefon, Sprechzeiten, Terminvereinbarung, Anfahrt mit ${linien} sowie Hinweise zum ersten Besuch.`,
  },

  offen: [
    'Sprechzeiten und Telefonzeiten bestätigen. Die Texte verweisen nur auf „unsere Sprechzeiten“; die Zeiten selbst stehen in den Praxisdaten.',
    'Aufnahme neuer Patientinnen und Patienten: uneingeschränkt, eingeschränkt oder zurzeit nicht? Der Text ist so formuliert, dass er in allen Fällen stimmt.',
    'Online-Terminbuchung: Adresse der Buchungsseite fehlt noch. Bis dahin führen alle Termin-Schaltflächen zur telefonischen Terminvereinbarung; der Absatz unter termin.online erscheint erst danach.',
    'Absage von Terminen: Gibt es eine Frist und einen bevorzugten Weg (Telefon, Formular)? Ein Ausfallhonorar wird bewusst nicht erwähnt.',
    'Fax: Die Nummer stammt von der bisherigen Website. Bitte bestätigen oder streichen.',
    'Barrierefreiheit, Parkplätze und Fahrradstellplätze sind nicht bestätigt. Der Anfahrtstext macht dazu keine Aussage.',
    'Gibt es einen Anamnesebogen für den ersten Termin, der zum Herunterladen angeboten werden soll?',
  ],
};
