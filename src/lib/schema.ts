/**
 * Strukturierte Daten (JSON-LD) aus den zentralen Praxisdaten und den Inhaltsmodulen.
 *
 * Feste @ids verknüpfen Seiten, Praxis und Ärztinnen:
 *   /#website          WebSite – nur auf der Startseite
 *   /#praxis           die Praxis – Startseite, /praxis/, /kontakt/, /faq/
 *   /praxis/#<slug>    je Ärztin eine Person – Startseite (ohne Sprachen), /praxis/
 *   <seite>#seite      die einzelne Inhaltsseite (about → #praxis, isPartOf → #website)
 *
 * Nur Angaben, die sichtbar auf der Website stehen und aus src/data/praxis.ts kommen.
 * Bewusst nicht: Bewertungen (AggregateRating), Preise (Offer, priceRange), JobPosting,
 * isAcceptingNewPatients, areaServed, sameAs, reviewedBy – erst, wenn die Praxis die
 * Fakten bestätigt hat.
 */
import { praxis, sprechzeiten, aerztinnen, BROTKRUMEN } from '../data/praxis';
import { kommendeSchliesszeiten } from './zeiten';

type Knoten = Record<string, unknown>;
type Frage = { frage: string; antwort: string[] };

const KONTEXT = 'https://schema.org';
const TAGE: Record<number, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
};
const zweistellig = (zeit: string) => zeit.padStart(5, '0');
/** „040 50 47 50“ → „+49 40 50 47 50“ – Telefon und Fax im selben Format */
const international = (nummer: string) => `+49 ${nummer.replace(/^0/, '')}`;
/** Weiche Trennstellen und Worttrenner entfernen, geschützte Leerzeichen zu normalen machen */
const rein = (text: string) => text.replace(/[\u00ad\u2060]/g, '').replace(/[\u00a0\u202f]/g, ' ');
/** Sprachen aus praxis.ts als BCP-47-Code; unbekannte Sprachen entfallen */
const SPRACHCODE: Record<string, string> = { Deutsch: 'de', Englisch: 'en' };

const praxisId = () => `${praxis.url}/#praxis`;
const websiteId = () => `${praxis.url}/#website`;

function adresse(): Knoten {
  return {
    '@type': 'PostalAddress',
    streetAddress: praxis.adresse.strasse,
    postalCode: praxis.adresse.plz,
    addressLocality: praxis.adresse.ort,
    addressRegion: 'HH',
    addressCountry: 'DE',
  };
}

/** WebSite-Knoten für den Website-Namen in den Suchergebnissen – nur auf der Startseite einbinden. */
export function websiteSchema(): Knoten {
  return {
    '@context': KONTEXT,
    '@type': 'WebSite',
    '@id': websiteId(),
    url: `${praxis.url}/`,
    name: praxis.name,
    alternateName: praxis.kurzname,
    inLanguage: 'de-DE',
    publisher: { '@id': praxisId() },
  };
}

/** Die Praxis: Adresse, Geo, Telefon, Sprechzeiten und kommende Schließtage. */
export function klinikSchema(): Knoten {
  const woche = sprechzeiten.flatMap((tag) =>
    tag.bloecke.map((block) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${TAGE[tag.wochentag]}`,
      opens: zweistellig(block.von),
      closes: zweistellig(block.bis),
    })),
  );
  /* Ganztägig geschlossen: opens = closes = 00:00 mit Zeitraum (Muster aus der Google-Dokumentation).
     Stand beim Bauen – nach jeder Änderung der Schließzeiten neu bauen. */
  const geschlossen = kommendeSchliesszeiten().map((s) => ({
    '@type': 'OpeningHoursSpecification',
    opens: '00:00',
    closes: '00:00',
    validFrom: s.von,
    validThrough: s.bis,
  }));
  return {
    '@context': KONTEXT,
    '@type': ['MedicalClinic', 'PhysiciansOffice'],
    '@id': praxisId(),
    name: praxis.name,
    alternateName: praxis.kurzname,
    description:
      'Internistische Hausarztpraxis in Hamburg-Fuhlsbüttel: zwei Fachärztinnen für Innere Medizin, hausärztlich tätig – bei akuten Beschwerden, zur Vorsorge und bei chronischen Erkrankungen, ergänzend mit Naturheilverfahren.',
    url: `${praxis.url}/`,
    logo: `${praxis.url}/apple-touch-icon.png`,
    /* Bis ein echtes Praxisfoto vorliegt, nur das Logo – nie ein Symbolbild aus fotos.ts */
    image: `${praxis.url}/apple-touch-icon.png`,
    telephone: international(praxis.telefon.anzeige),
    faxNumber: international(praxis.fax.anzeige),
    email: praxis.email.allgemein,
    address: adresse(),
    containedInPlace: { '@type': 'Place', name: `${praxis.adresse.ort}-${praxis.adresse.stadtteil}` },
    geo: { '@type': 'GeoCoordinates', latitude: praxis.geo.lat, longitude: praxis.geo.lng },
    hasMap: praxis.karten.google,
    medicalSpecialty: 'https://schema.org/PrimaryCare',
    openingHoursSpecification: [...woche, ...geschlossen],
  };
}

/**
 * Je Ärztin eine Person (@id = /praxis/#<slug>, worksFor → #praxis). Qualifikationen genau nach praxis.ts.
 * `mitSprachen: false`, wo die Sprachen nicht sichtbar auf der Seite stehen (Startseite: Karten ohne Sprachen).
 */
export function aerztinnenSchema({ mitSprachen = true }: { mitSprachen?: boolean } = {}): Knoten[] {
  return aerztinnen.map((a) => ({
    '@context': KONTEXT,
    '@type': 'Person',
    '@id': `${praxis.url}/praxis/#${a.slug}`,
    url: `${praxis.url}/praxis/#${a.slug}`,
    name: rein(a.name),
    jobTitle: a.facharzt,
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Facharztbezeichnung', name: a.facharzt },
      ...a.zusatz.map((z) => ({
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Zusatzbezeichnung',
        name: z,
      })),
    ],
    ...(mitSprachen ? { knowsLanguage: a.sprachen.map((s) => SPRACHCODE[s]).filter(Boolean) } : {}),
    worksFor: { '@id': praxisId() },
  }));
}

/** Praxis und Ärztinnen zusammen (Startseite mit { mitSprachen: false }, /praxis/). */
export function praxisSchema(optionen: { mitSprachen?: boolean } = {}): Knoten[] {
  return [klinikSchema(), ...aerztinnenSchema(optionen)];
}

/** Seitenname ohne angehängten Praxisnamen („Akutsprechstunde und Notfall | Hausarztpraxis Fuhlsbüttel“ → „Akutsprechstunde und Notfall“) */
const MARKE = ` | ${praxis.kurzname}`;
const ohneMarke = (name: string) => (name.endsWith(MARKE) ? name.slice(0, -MARKE.length) : name);

/**
 * Die einzelne Inhaltsseite, verknüpft mit Praxis und Website.
 * Mit `fragen` wird sie zusätzlich FAQPage (nur Fragen, die sichtbar auf der Seite stehen).
 */
export function seitenSchema(seite: {
  pfad: string;
  name: string;
  beschreibung: string;
  art?: 'WebPage' | 'MedicalWebPage' | 'CollectionPage';
  fragen?: Frage[];
}): Knoten {
  const url = new URL(seite.pfad, praxis.url).href;
  const art = seite.art ?? 'WebPage';
  const fragen = seite.fragen ?? [];
  return {
    '@context': KONTEXT,
    '@type': fragen.length ? (art === 'WebPage' ? 'FAQPage' : [art, 'FAQPage']) : art,
    '@id': `${url}#seite`,
    url,
    name: rein(ohneMarke(seite.name)),
    description: rein(seite.beschreibung),
    inLanguage: 'de-DE',
    isPartOf: { '@id': websiteId() },
    about: { '@id': praxisId() },
    ...(fragen.length
      ? {
          mainEntity: fragen.map((f) => ({
            '@type': 'Question',
            name: rein(f.frage),
            acceptedAnswer: { '@type': 'Answer', text: rein(f.antwort.join(' ')) },
          })),
        }
      : {}),
  };
}

/**
 * BreadcrumbList – nur, solange die Brotkrumen sichtbar sind (BROTKRUMEN in praxis.ts).
 * Gibt immer eine Liste zurück: schema={[…, ...brotkrumenSchema([…])]}.
 */
export function brotkrumenSchema(krumen: { titel: string; href: string }[]): Knoten[] {
  if (!BROTKRUMEN) return [];
  return [
    {
      '@context': KONTEXT,
      '@type': 'BreadcrumbList',
      itemListElement: krumen.map((k, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: k.titel,
        item: new URL(k.href, praxis.url).href,
      })),
    },
  ];
}
