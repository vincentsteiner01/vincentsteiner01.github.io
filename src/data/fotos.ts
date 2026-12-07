/**
 * Fotos der Website – alle Bilder werden nur hier gepflegt.
 *
 * Die Dateien liegen in src/assets/fotos/, schon im Seitenverhältnis ihres Platzes
 * zugeschnitten: bogen und portrait 4:5 (1600 × 2000 px), quer 3:2 (1800 × 1200 px).
 * Astro erzeugt daraus beim Build AVIF, WebP und JPEG in passenden Breiten (Baustein Foto).
 *
 * Bis zum Fotoshooting stehen hier Symbolbilder von Unsplash. Die Unsplash-Lizenz
 * (https://unsplash.com/license) erlaubt die kostenlose, auch gewerbliche Nutzung ohne
 * Pflicht zur Namensnennung; wir nennen die Fotografinnen und Fotografen trotzdem im
 * Impressum (bildnachweisHtml). Symbolbilder tragen `symbolbild: true` und auf der Seite
 * die Marke „Symbolbild“, damit niemand die abgebildeten Personen für unser Team hält.
 *
 * Nach dem Shooting je Bild: Datei ersetzen (gleiches Seitenverhältnis; am besten unter neuem
 * Namen und den Import anpassen – sonst zeigt der Browser im Entwicklungsserver das alte Bild
 * aus dem Zwischenspeicher, bis man hart neu lädt),
 * `alt` und `fokus` anpassen, `quelle` auf die Fotografin oder den Fotografen setzen und
 * `symbolbild` entfernen. Bei den Ärztinnen das Detailfoto durch das Porträt ersetzen
 * und einen Alternativtext ergänzen (z. B. „Dr. med. … im Sprechzimmer“).
 *
 * `fokus` (CSS object-position) bestimmt den sichtbaren Ausschnitt, wenn eine Seite die
 * Form ändert – der Hero und das Bild „Wie wir arbeiten“ sind auf dem Handy quadratisch.
 */
import type { ImageMetadata } from 'astro';
import hero from '../assets/fotos/hero-gespraech.jpg';
import haltung from '../assets/fotos/haltung.jpg';
import teamStart from '../assets/fotos/team-start.jpg';
import teamPraxis from '../assets/fotos/team-praxis.jpg';
import karriere from '../assets/fotos/karriere.jpg';
import portraitKnoeppelFrenz from '../assets/fotos/portrait-knoeppel-frenz.jpg';
import portraitSchmidt from '../assets/fotos/portrait-schmidt.jpg';
import leistungVorsorge from '../assets/fotos/leistung-vorsorge.jpg';
import leistungDiagnostik from '../assets/fotos/leistung-diagnostik.jpg';
import leistungBehandlung from '../assets/fotos/leistung-behandlung.jpg';
import leistungImpfungen from '../assets/fotos/leistung-impfungen-reise.jpg';
import leistungEignung from '../assets/fotos/leistung-eignung-atteste.jpg';
import leistungAkut from '../assets/fotos/leistung-akut.jpg';
import splitInnere from '../assets/fotos/split-innere.jpg';
import splitNatur from '../assets/fotos/split-natur.jpg';
import kWarte from '../assets/fotos/karussell-wartebereich.jpg';
import kGespraech from '../assets/fotos/karussell-gespraech.jpg';
import kTee from '../assets/fotos/karussell-kraeutertee.jpg';
import kSteth from '../assets/fotos/karussell-stethoskop.jpg';
import kHaende from '../assets/fotos/karussell-haende.jpg';
import kZuhoeren from '../assets/fotos/karussell-zuhoeren.jpg';
import kFenster from '../assets/fotos/karussell-fenster.jpg';
import pTelefon from '../assets/fotos/pinnwand-telefon.jpg';
import pHausbesuch from '../assets/fotos/pinnwand-hausbesuch.jpg';
import pSchreibtisch from '../assets/fotos/pinnwand-schreibtisch.jpg';
import pBlutdruck from '../assets/fotos/pinnwand-blutdruck.jpg';
import pLaecheln from '../assets/fotos/pinnwand-laecheln.jpg';
import kontaktBild from '../assets/fotos/kontakt-willkommen.jpg';
import selbstzahlerBild from '../assets/fotos/selbstzahler-patientin.jpg';

export interface Quelle {
  /** Name der Fotografin oder des Fotografen (bei Unsplash: wie auf der Profilseite) */
  name: string;
  /** Profil- oder Internetseite */
  profil?: string;
  /** Seite des Fotos bei Unsplash (nur Symbolbilder) */
  seite?: string;
}

export interface Bild {
  src: ImageMetadata;
  /**
   * Alternativtext: was zu sehen ist, sachlich, ohne „Bild von“. Symbolbilder bekommen
   * automatisch „Symbolbild: “ davor. Leer lassen, wenn das Bild nur schmückt (z. B. das
   * Detailfoto bei den Ärztinnen).
   */
  alt: string;
  /** sichtbarer Ausschnitt bei abweichender Form (CSS object-position), Standard „50% 50%“ */
  fokus?: string;
  /** Symbolbild bis zum Shooting */
  symbolbild?: boolean;
  quelle: Quelle;
}

const unsplash = (name: string, profil: string, foto: string): Quelle => ({
  name,
  profil: `https://unsplash.com/@${profil}`,
  seite: `https://unsplash.com/photos/${foto}`,
});

/** Foto mit kurzer Bildzeile (Pinnwand) */
export interface Notiz {
  bild: Bild;
  /** Bildzeile auf dem Polaroid, z. B. „Am Empfang“ – nie Namen bei Symbolbildern */
  titel: string;
}

export interface Fotos {
  hero: Bild;
  haltung: Bild;
  teamStart: Bild;
  teamPraxis: Bild;
  karriere: Bild;
  /** Ärztinnen (Schlüssel = slug aus praxis.ts) */
  portraits: Record<string, Bild | undefined>;
  /** Kacheln der sechs Leistungsbereiche (Schlüssel = slug, z. B. „vorsorge“), 4:3 */
  leistungen: Record<string, Bild | undefined>;
  /** Startseite „Zwei Hälften, ein Blatt“: links Innere Medizin, rechts Naturheilkunde */
  split: { innere?: Bild; natur?: Bild };
  /** /praxis/: endlos laufender Bildstreifen unter dem Seitenkopf (gemischte Formate) */
  karussell: Bild[];
  /** /praxis/: Pinnwand „Unser Praxisteam“ */
  pinnwand: Notiz[];
  /** /kontakt/: freundliches Bild in der Bento-Kachel über den Sprechzeiten */
  kontakt?: Bild;
  /** Startseite (Selbstzahler-Abschnitt, statt der Preisvorschau) und /selbstzahler/ (Seitenkopf): lächelnde Patientin */
  selbstzahler?: Bild;
}

export const fotos: Fotos = {
  /** Startseite, großer Bogen neben der Überschrift (Handy: quadratisch) */
  hero: {
    src: hero,
    alt: 'Zwei Frauen sitzen sich an einem hellen Tisch gegenüber und lächeln sich an; die eine legt ihre Hand auf die der anderen.',
    fokus: '50% 40%',
    symbolbild: true,
    quelle: unsplash('Maria Fernanda Pissioli', 'mxpissioli', '5qTt2G-JzUw'),
  },
  /** /praxis/, „Wie wir arbeiten“ (Handy: quadratisch) */
  haltung: {
    src: haltung,
    alt: 'Eine Ärztin hört in einem hellen Sprechzimmer aufmerksam zu, den Notizblock auf dem Schoß.',
    fokus: '50% 40%',
    symbolbild: true,
    quelle: unsplash('Vitaly Gariev', 'silverkblack', 'lVEteug2d30'),
  },
  /** Startseite, Karte „Unser Praxisteam“ neben den Ärztinnen */
  teamStart: {
    src: teamStart,
    alt: 'Eine Praxismitarbeiterin mit Brille lächelt an ihrem Arbeitsplatz am Computer.',
    symbolbild: true,
    quelle: unsplash('Denis', 'denis96', '1nlcUCX7Qw0'),
  },
  /** /praxis/, Block „Unser Praxisteam“ */
  teamPraxis: {
    src: teamPraxis,
    alt: 'Eine Mitarbeiterin in hellblauer Praxiskleidung lacht gemeinsam mit einer älteren Patientin.',
    symbolbild: true,
    quelle: unsplash('Age Cymru', 'agecymru', 'dMhB7w99ju8'),
  },
  /** /karriere/, Einleitung */
  karriere: {
    src: karriere,
    alt: 'Ein Kollege im hellblauen Kasack und eine Kollegin im Kittel schauen gemeinsam auf ein Tablet.',
    symbolbild: true,
    quelle: unsplash('Nappy', 'nappystudio', 'i8dHi584lFs'),
  },
  /**
   * Ärztinnen (Schlüssel = slug aus praxis.ts). Bis zum Shooting Detailfotos ohne Gesicht –
   * ein fremdes Gesicht neben dem Namen würde wie ihr Porträt wirken. Auf der Seite steht
   * schmücken nur; deshalb ohne Alternativtext.
   */
  portraits: {
    'knoeppel-frenz': {
      src: portraitKnoeppelFrenz,
      alt: '',
      symbolbild: true,
      quelle: unsplash('NordWood Themes', 'nordwood', 'FnOoRU-PYio'),
    },
    schmidt: {
      src: portraitSchmidt,
      alt: '',
      symbolbild: true,
      quelle: unsplash('Nappy', 'nappystudio', 'ty86ci2_iCc'),
    },
  },
  /** Leistungskacheln (4:3, 1600 × 1200 px) – Motivfamilie „Hände bei der Arbeit“ */
  leistungen: {
    vorsorge: {
      src: leistungVorsorge,
      alt: 'Ein Pfleger im hellblauen Kasack misst einem älteren Mann am Tisch den Blutdruck.',
      symbolbild: true,
      quelle: unsplash('Nappy', 'nappystudio', 'PSHCnGmOeUo'),
    },
    diagnostik: {
      src: leistungDiagnostik,
      alt: 'Hände in Handschuhen am Bedienfeld eines Ultraschallgeräts.',
      symbolbild: true,
      quelle: unsplash('Elen Sher', 'lenochka210292', 'ZL-xUYvkaKM'),
    },
    behandlung: {
      src: leistungBehandlung,
      alt: 'Eine offene Hand mit drei Tabletten, dahinter eine Wochendosette.',
      symbolbild: true,
      quelle: unsplash('Nappy', 'nappystudio', '4O3kWemk21w'),
    },
    'impfungen-reise': {
      src: leistungImpfungen,
      alt: 'Ein Pflaster auf dem Oberarm nach einer Impfung.',
      symbolbild: true,
      quelle: unsplash('Towfiqu barbhuiya', 'towfiqu999999', 'HftV5Xp2lkI'),
    },
    'eignung-atteste': {
      src: leistungEignung,
      alt: 'Eine Ärztin oder ein Arzt im Kittel füllt am Schreibtisch ein Formular aus.',
      symbolbild: true,
      quelle: unsplash('Vitaly Gariev', 'silverkblack', '8WYkI3cEZm8'),
    },
    akut: {
      src: leistungAkut,
      alt: 'Eine Hand hält ein Glas warmen Kräutertee mit einem Minzblatt.',
      symbolbild: true,
      quelle: unsplash('Jessica Mangano', 'jfdelp', 'AMphhfd-Nhk'),
    },
  },
  /** Startseite „Zwei Hälften, ein Blatt“ (1:1, 1600 × 1600 px) – beide auf hellblauem Grund, als Paar */
  split: {
    innere: {
      src: splitInnere,
      alt: 'Ein Stethoskop auf hellblauem Grund.',
      symbolbild: true,
      quelle: unsplash('Etactics Inc', 'etactics', 'g3PsF4_y7ZY'),
    },
    natur: {
      src: splitNatur,
      alt: 'Ein Zweig mit frischen Ginkgoblättern vor hellem Himmel.',
      symbolbild: true,
      quelle: unsplash('Mehmet Talha Onuk', 'mtonuk', '6FbdoShcviE'),
    },
  },
  /** /praxis/: Bildstreifen – abwechselnd hoch (4:5, 960 × 1200) und quer (3:2, 1800 × 1200) */
  karussell: [
    { src: kWarte, alt: 'Wartestühle aus hellem Holz an einem hellen Fenster.', symbolbild: true, quelle: unsplash('Greg Rosenke', 'greg_rosenke', '1ebbokV07KE') },
    { src: kGespraech, alt: 'Zwei Frauen im Gespräch in einem hellen Raum mit Pflanze.', symbolbild: true, quelle: unsplash('Vitaly Gariev', 'silverkblack', 'QxkvMblcaJ0') },
    { src: kTee, alt: 'Eine Glaskanne mit Kräutertee auf einem hellen Tuch.', symbolbild: true, quelle: unsplash('Tamara Harhai', 'toma_ha', 'jtAvJcJCdgY') },
    { src: kSteth, alt: 'Eine Hand legt ein blaues Stethoskop auf einen weißen Schreibtisch.', symbolbild: true, quelle: unsplash('Nappy', 'nappystudio', 'lCYyZLBHbD8') },
    { src: kHaende, alt: 'Zwei Menschen halten sich an einem hellen Tisch die Hände.', symbolbild: true, quelle: unsplash('Zoe', '_imd', 'Wvbcr7KeZDE') },
    { src: kZuhoeren, alt: 'Eine Ärztin hört in einem hellen Sprechzimmer einer Patientin zu.', symbolbild: true, quelle: unsplash('Vitaly Gariev', 'silverkblack', 'lVEteug2d30') },
    { src: kFenster, alt: 'Ein Bäumchen im Topf auf einer sonnigen Fensterbank.', symbolbild: true, quelle: unsplash('Mateusz Butkiewicz', 'puszkins', 'VKGO-6yvc7M') },
  ],
  /** /praxis/: Pinnwand „Unser Praxisteam“ (1:1, 900 × 900 px) – Bildzeilen beschreiben Tätigkeiten, nie Namen */
  pinnwand: [
    { titel: 'Am Telefon', bild: { src: pTelefon, alt: 'Eine Ärztin telefoniert am Schreibtisch und tippt dabei am Laptop.', symbolbild: true, quelle: unsplash('Vitaly Gariev', 'silverkblack', 'egCFrNJ6Djw') } },
    { titel: 'Beim Hausbesuch', bild: { src: pHausbesuch, alt: 'Ein Pfleger im hellblauen Kasack misst einem älteren Mann zu Hause am Tisch den Blutdruck.', symbolbild: true, quelle: unsplash('Nappy', 'nappystudio', 'dcBO4nt4MRE') } },
    { titel: 'Befunde im Blick', bild: { src: pSchreibtisch, alt: 'Eine Mitarbeiterin im weißen Kittel arbeitet am Computer in einem hellen Behandlungsraum.', symbolbild: true, quelle: unsplash('Elen Sher', 'lenochka210292', 'HzR3W1JD0_k') } },
    { titel: 'Blutdruck messen', bild: { src: pBlutdruck, alt: 'Eine Ärztin misst einem Patienten mit Stethoskop und Manschette den Blutdruck.', symbolbild: true, quelle: unsplash('Vitaly Gariev', 'silverkblack', '96Eiu2AdZG0') } },
    { titel: 'Mit einem Lächeln', bild: { src: pLaecheln, alt: 'Eine Mitarbeiterin im fliederfarbenen Kasack lacht herzlich.', symbolbild: true, quelle: unsplash('Age Cymru', 'agecymru', 'GPrh_GLiWCI') } },
  ],
  /** /kontakt/: Bento-Kachel über den Sprechzeiten (3:2, 1800 × 1200 px) */
  kontakt: {
    src: kontaktBild,
    alt: 'Eine Frau mit Brille begrüßt lächelnd eine Besucherin mit Handschlag.',
    fokus: '40% 50%',
    symbolbild: true,
    quelle: unsplash('Resume Genius', 'resumegenius', 'IESB4iFVuzA'),
  },
  /* 1:1, 1600 × 1600 px – im Querformat (4:3) Ausschnitt etwas höher, damit der Kopf frei bleibt */
  selbstzahler: {
    src: selbstzahlerBild,
    alt: 'Eine junge Frau in hellblauer Bluse sitzt an einem Holztisch am Fenster und lacht.',
    fokus: '50% 35%',
    symbolbild: true,
    quelle: unsplash('Brooke Cagle', 'brookecagle', 'NoRsyXmHGpI'),
  },
};

/** Alle Bilder als Liste (für den Bildnachweis) */
export function alleFotos(): Bild[] {
  const liste: (Bild | undefined)[] = [
    fotos.hero,
    fotos.haltung,
    fotos.teamStart,
    fotos.teamPraxis,
    fotos.karriere,
    ...Object.values(fotos.portraits),
    ...Object.values(fotos.leistungen),
    fotos.split.innere,
    fotos.split.natur,
    ...fotos.karussell,
    ...fotos.pinnwand.map((n) => n.bild),
    fotos.kontakt,
    fotos.selbstzahler,
  ];
  return [...new Set(liste.filter((b): b is Bild => Boolean(b)))];
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/**
 * Bildnachweis fürs Impressum (ersetzt %BILDNACHWEIS% in impressum.md): eigene Fotos mit
 * Namen, Symbolbilder als „… über Unsplash (Unsplash-Lizenz)“ – jede Person nur einmal.
 * Das Wort „Symbolbild“ erscheint bewusst nicht (Kundenwunsch 25.11.2026, wie BILDMARKEN).
 */
export function bildnachweisHtml(): string {
  const person = (q: Quelle) => (q.profil ? `<a href="${escape(q.profil)}">${escape(q.name)}</a>` : escape(q.name));
  const eindeutig = (liste: Quelle[]) => [...new Map(liste.map((q) => [q.name, q])).values()];
  const aufzaehlen = (namen: string[]) =>
    namen.length < 2 ? namen.join('') : `${namen.slice(0, -1).join(', ')} und ${namen[namen.length - 1]}`;

  const alle = alleFotos();
  const eigene = eindeutig(alle.filter((b) => !b.symbolbild).map((b) => b.quelle));
  const symbol = eindeutig(alle.filter((b) => b.symbolbild).map((b) => b.quelle));
  const teile: string[] = [];
  if (eigene.length) teile.push(aufzaehlen(eigene.map(person)));
  if (symbol.length)
    teile.push(
      `${aufzaehlen(symbol.map(person))} über <a href="https://unsplash.com/">Unsplash</a> (<a href="https://unsplash.com/license">Unsplash-Lizenz</a>)`,
    );
  return teile.join('; ');
}
