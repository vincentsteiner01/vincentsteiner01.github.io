/**
 * Kleine Texthilfen für Bausteine.
 *
 *   betone(titel, betonung)  Titel für die Betonung (Petrol) teilen
 *   mailTeile(adresse)       E-Mail-Adresse am @ teilen (Umbruch nur dort, nie am Bindestrich der Domain)
 *   mailHtml(adresse)        dasselbe als HTML-Text mit <wbr> nach dem @
 *   preisText(text)          Preisangabe für Kurzlisten: Umbruch nur nach dem Komma
 *   geschuetzt(text)         alle Leerzeichen geschützt („040 50 47 50“)
 *   telHref(nummer)          tel:-Link aus lesbarer Nummer
 *   fest(text)               Umbruchschutz für „E-Mail“, „Belastungs-EKG“, „(m/w/d)“, „ – “, Spannen, Nummern, Adressen
 *   festHtml(html)           dasselbe für fertiges HTML (nur Textstellen, Tags bleiben unberührt)
 *   trennstellen(text)       weiche Trennstellen an Wortfugen langer Wörter (für Überschriften)
 *   slug(text)               Anker-Kennung aus einem Text („Wie bekomme ich ein E-Rezept?“ → „wie-bekomme-ich-ein-e-rezept“)
 *
 * Alle Helfer ändern nur, WO umbrochen werden darf – der Wortlaut bleibt gleich.
 * Die eingefügten Zeichen sind unsichtbar: U+2060 (WORD JOINER, wird nie gezeichnet,
 * braucht also keine Glyphe), U+00A0 (geschütztes Leerzeichen) und U+00AD (weiches
 * Trennzeichen). U+2011 (geschützter Bindestrich) wird bewusst NICHT verwendet:
 * Weder Figtree noch Manrope noch Fraunces enthalten das Zeichen.
 */

const WJ = '\u2060';
const NBSP = '\u00a0';
const SHY = '\u00ad';

/**
 * Teilt einen Titel in [davor, betont, danach]. `betonung` ist ein Wort oder
 * eine Wortgruppe, die im Titel vorkommt und betont (in Petrol) gesetzt werden soll.
 * Kommt sie nicht vor, bleibt der Titel unverändert.
 */
export function betone(titel: string, betonung?: string): [string, string, string] {
  if (!betonung) return [titel, '', ''];
  const i = titel.indexOf(betonung);
  if (i < 0) return [titel, '', ''];
  return [titel.slice(0, i), betonung, titel.slice(i + betonung.length)];
}

/**
 * E-Mail-Adresse in [„rezepte@“, „hausarztpraxis-fuhlsbuettel.de“] teilen – für den Umbruch nur nach dem @:
 * `<a href={`mailto:${adresse}`}>{teile[0]}<wbr />{teile[1]}</a>`.
 * Hinter jedem Bindestrich steht ein WORD JOINER (U+2060): „hausarztpraxis-/fuhlsbuettel.de“ sähe sonst
 * wie eine Silbentrennung aus. Das href bleibt sauber; beim Kopieren entfernt seite.ts das Zeichen.
 */
export function mailTeile(adresse: string): [string, string] {
  const i = adresse.indexOf('@');
  const ohneUmbruch = (teil: string) => teil.replace(/-(?!\u2060)/g, `-${WJ}`);
  return [ohneUmbruch(adresse.slice(0, i + 1)), ohneUmbruch(adresse.slice(i + 1))];
}

/** Dasselbe als HTML-Text (für set:html und Markdown-HTML): „rezepte@<wbr>hausarztpraxis-\u2060fuhlsbuettel.de“. */
export function mailHtml(adresse: string): string {
  const schuetze = (teil: string) => teil.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const [lokal, domain] = mailTeile(adresse.replace(/\u2060/g, ''));
  return `${schuetze(lokal)}<wbr>${schuetze(domain)}`;
}

/**
 * Preisangabe für Kurzlisten („ca. 50–90 €, mit EKG ca. 80–115 €“): fest(), dazu bleiben kurze Teile
 * (bis 24 Zeichen) in sich zusammen – umbrochen wird nur nach dem Komma.
 */
export function preisText(text: string): string {
  return fest(text)
    .split(', ')
    .map((teil) => (teil.length <= 24 ? teil.replace(/ /g, NBSP) : teil))
    .join(', ');
}

/** Normale Leerzeichen in geschützte umwandeln: „040 50 47 50“ bleibt in einer Zeile. */
export function geschuetzt(text: string): string {
  return text.replace(/ /g, NBSP);
}

/** tel:-Link aus einer lesbaren Nummer („116 117“ → „tel:116117“). */
export function telHref(nummer: string): string {
  return `tel:${nummer.replace(/[^\d+]/g, '')}`;
}

/*
 * Umbruchschutz – ohne Lookbehind, damit auch ältere Safari-Versionen (vor 16.4) die Regeln
 * lesen: src/scripts/anfrage.ts benutzt dieselbe Funktion im Browser.
 * - Kopplungen, die mit einem einzelnen Buchstaben beginnen: „E-Mail“, „E-Rezept“,
 *   „E-Mail-Adresse“, „U-Bahn“, „S-Bahn“, „G-BA-Überprüfung“ → WORD JOINER nach jedem Bindestrich
 * - Kopplungen mit Abkürzung oder Zahl: kein Umbruch VOR einer Abkürzung, Zahl oder einem
 *   Einzelbuchstaben („Belastungs-EKG“, „Langzeit-EKG“, „COVID-19“, „Typ-2“, „Vitamin-D“), NACH
 *   ihr nur, wenn das folgende Wort lang ist (über 10 Buchstaben): „HbA1c-Wert“ und
 *   „COVID-19-Impfung“ bleiben ganz, „COVID-19-Standardimpfung“ darf nach „19-“ umbrechen
 * - feste Paare: „Magen-Darm“, „Langzeit-Blutdruck“, „Hamburg-Fuhlsbüttel“ (Ortsname, steht seit dem
 *   SEO-Durchgang in fast jeder Einleitung – mobil sonst „Hamburg-/Fuhlsbüttel“)
 *   (andere Kopplungen wie „Lkw-Führerschein“ dürfen weiter am Bindestrich umbrechen)
 * - E-Mail-Adressen und Domains: kein Umbruch am Bindestrich („hausarztpraxis-fuhlsbuettel.de“
 *   sähe sonst aus wie eine Silbentrennung)
 * - „(m/w/d)“ → WORD JOINER nach jedem Schrägstrich
 * - freistehender Gedankenstrich: geschütztes Leerzeichen davor – keine Zeile beginnt mit „–“
 * - Spannen ohne Leerzeichen „9:00–11:30“, „80–115 €“, „24.–26.“, „Mo–Fr“ → WORD JOINER nach dem Halbgeviertstrich
 * - Telefonnummern mit Vorwahl („040 50 47 50“, „0800 111 0 111“) und „116 117“ → geschützte Leerzeichen
 * Mehrfach anwenden schadet nicht: Wo schon ein WORD JOINER steht, kommt keiner dazu.
 */
const ADRESSE =
  /[\p{L}\p{N}._%+\u2060-]+@[\p{L}\p{N}\u2060-]+(?:\.[\p{L}\p{N}\u2060-]+)+|(?:[\p{L}\p{N}\u2060-]+\.)+(?:de|org|net|com|eu|info)\b/gu;
const KETTE = /(^|[^\p{L}\p{N}\u00ad\u2060@.-])((?:[\p{L}\p{N}\u00ad]+-\u2060?)+[\p{L}\p{N}\u00ad]+)/gu;
const MWD = /\((?:m|w|d)(?:\/\u2060?(?:m|w|d)){2}\)/g;
const NUMMER = /(^|[^\d\p{L}])(0\d{2,5}(?:[ \u00a0]\d{1,4}){1,4}|116[ \u00a0]1(?:17|23))(?![\d\p{L}])/gu;
const FESTE_PAARE = new Set(['magen-darm', 'langzeit-blutdruck', 'hamburg-fuhlsbüttel']);
/** Abkürzung, Zahl oder Einzelbuchstabe: „EKG“, „COVID“, „HbA1c“, „19“, „D“ */
const istKuerzel = (teil: string) => /^\p{Lu}\p{Lu}/u.test(teil) || /\d/.test(teil) || /^\p{Lu}$/u.test(teil);

/** Bindestriche einer Kopplung („Belastungs-EKG“, „COVID-19-Impfung“) nach den Regeln oben schützen. */
function kopplung(kette: string): string {
  const teile = kette.split(/(-\u2060?)/);
  const rein = (teil: string) => teil.replace(/\u00ad/g, '');
  const ausEinzelbuchstabe = /^\p{L}$/u.test(rein(teile[0]));
  for (let i = 1; i < teile.length; i += 2) {
    if (teile[i] !== '-') continue;
    const vorn = rein(teile[i - 1]);
    const hinten = rein(teile[i + 1]);
    if (
      ausEinzelbuchstabe ||
      istKuerzel(hinten) ||
      (istKuerzel(vorn) && hinten.length <= 10) ||
      FESTE_PAARE.has(`${vorn}-${hinten}`.toLowerCase())
    ) {
      teile[i] = `-${WJ}`;
    }
  }
  return teile.join('');
}

export function fest(text: string): string;
export function fest(text: string | undefined): string | undefined;
export function fest(text: string | undefined): string | undefined {
  if (!text) return text;
  return text
    .replace(ADRESSE, (adresse) => adresse.replace(/-(?!\u2060)/g, `-${WJ}`))
    .replace(KETTE, (_, davor: string, kette: string) => davor + kopplung(kette))
    .replace(MWD, (mwd) => mwd.replace(/\/(?!\u2060)/g, `/${WJ}`))
    .replace(NUMMER, (_, davor: string, nummer: string) => davor + nummer.replace(/ /g, NBSP))
    .replace(/ –(?=[\s\u00a0]|$)/g, `${NBSP}–`)
    .replace(/([\p{L}\p{N}.])–(?!\u2060)(?=[\p{L}\p{N}])/gu, `$1–${WJ}`);
}

/**
 * Fachgebiet in kurzen Zeilen (Rolle unter dem Namen): „Innere Medizin“ bleibt zusammen
 * („Fachärztin für / Innere Medizin“). Nicht für Fließtext – dort trennt der Browser mit
 * hyphens: auto sonst mitten im Wortpaar („Innere Me-/dizin“).
 */
export function fach(text: string): string {
  return fest(text).replace(/\bInnere Medizin\b/g, `Innere${NBSP}Medizin`);
}

/** `fest()` für fertiges HTML: Nur Text außerhalb von Tags wird bearbeitet, Attribute und Skripte bleiben unberührt. */
export function festHtml(html: string): string {
  if (!html) return html;
  let inSkript = false;
  return html
    .split(/(<[^>]*>)/)
    .map((teil) => {
      if (teil.startsWith('<')) {
        if (/^<(script|style)\b/i.test(teil)) inSkript = true;
        else if (/^<\/(script|style)\b/i.test(teil)) inSkript = false;
        return teil;
      }
      return inSkript ? teil : fest(teil);
    })
    .join('');
}

/*
 * Weiche Trennstellen für Überschriften
 * Überschriften trennen nicht automatisch (basis.css: hyphens: manual) – sonst trennt
 * der Browser zusammen mit text-wrap: balance auch Wörter, die ungetrennt passen
 * („Selbstzah-lerleistungen“). Lange Komposita bekommen hier eine weiche Trennstelle an
 * der Wortfuge; sie wird nur sichtbar, wenn das Wort wirklich nicht in die Zeile passt.
 * Erkannt werden Wörter ab 14 Buchstaben, die auf einen der Wortteile unten enden; Wörter ab
 * 16 Buchstaben ohne bekannten Wortteil bekommen die Trennstelle an der Fuge nach „-ungs“ & Co.
 * Mit Skript gibt seite.ts die Trennstellen einer Überschrift nur frei, wenn ein Wort sonst nicht
 * in die Zeile passt (Klasse „trennbar“) – auf breiten Bildschirmen wird also nicht ohne Not getrennt.
 */
const WORTTEILE = [
  'untersuchungen', 'untersuchung', 'leistungen', 'leistung', 'sprechstunden', 'sprechstunde',
  'verfahren', 'erkrankungen', 'erkrankung', 'bescheinigungen', 'bescheinigung', 'beratung',
  'impfungen', 'impfung', 'früherkennung', 'vorsorge', 'versorgung', 'tauglichkeit', 'führerschein',
  'überweisungen', 'überweisung', 'vereinbarung', 'terminbuchung', 'buchung', 'diagnostik', 'medizin',
  'behandlung', 'betreuung', 'dienst', 'erklärung', 'angestellte', 'angestellter', 'schreibung', 'praxis', 'praxen', 'schutz', 'zahler', 'kontrolle', 'kontrollen',
  'gesundheit', 'messung', 'messungen', 'atteste', 'attest', 'nachweis', 'reise', 'check',
  'streitbeilegung', 'beilegung', 'zentrum', 'verarbeitung', 'grundlage', 'beschwerde',
  'krankenhaus', 'klinik', 'programme', 'programm',
];
const WORTTEILE_SORTIERT = [...WORTTEILE].sort((a, b) => b.length - a.length);

function teileWort(wort: string): string {
  if (wort.length < 14 || wort.includes(SHY)) return wort;
  const klein = wort.toLowerCase();
  for (const teil of WORTTEILE_SORTIERT) {
    const i = klein.lastIndexOf(teil);
    if (i < 4 || klein.length - i < 5) continue;
    /* Wortteil am Ende oder mitten im Wort, gefolgt von einem weiteren langen Teil */
    const vorn = teileWort(wort.slice(0, i));
    const hinten = wort.slice(i);
    return `${vorn}${SHY}${hinten.length >= 14 ? teileWort(hinten) : hinten}`;
  }
  /* Kein bekannter Wortteil: lange Wörter (ab 16 Buchstaben) an der Fuge nach „-ungs“, „-heits“,
     „-keits“, „-schafts“, „-tions“ („Lungenfunktions-/prüfung“, „Behandlungs-/möglichkeiten“) */
  return wort.length >= 16 ? wort.replace(FUGE, `$1${SHY}`) : wort;
}
/* ohne Lookbehind (ältere Safari-Versionen) */
const FUGE = /(\p{L}{4}(?:ungs|heits|keits|schafts|tions))(?=\p{L}{5})/gu;

export function trennstellen(text: string): string;
export function trennstellen(text: string | undefined): string | undefined;
export function trennstellen(text: string | undefined): string | undefined {
  if (!text) return text;
  return text.replace(/[\p{L}]{14,}/gu, teileWort);
}

/** Text für Überschriften: weiche Trennstellen an Wortfugen und Umbruchschutz. */
export function titelText(text: string): string;
export function titelText(text: string | undefined): string | undefined;
export function titelText(text: string | undefined): string | undefined {
  return fest(trennstellen(text));
}

/** Anker-Kennung aus einem Text: Kleinbuchstaben, Umlaute ausgeschrieben, höchstens rund 60 Zeichen. */
export function slug(text: string): string {
  const roh = text
    .replace(/[\u00ad\u2060]/g, '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (roh.length <= 60) return roh;
  const kurz = roh.slice(0, 60);
  return kurz.slice(0, Math.max(kurz.lastIndexOf('-'), 30)).replace(/-+$/, '');
}
