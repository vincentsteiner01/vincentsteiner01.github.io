/**
 * Hilfen für Markdown-Rechtstexte (src/inhalte/recht/*.md).
 *
 * EIN Weg für offene Stellen: In den Texten sind sie so markiert:  ==OFFEN: Was noch zu klären ist.==
 * Markdown kennt diese Schreibweise nicht. Astro 7 setzt Markdown mit Sätteri um, das keine
 * remark-Plugins ausführt – deshalb geschieht die Umwandlung hier, auf dem fertigen HTML:
 * `markiereOffen` macht aus ==…== ein <mark class="offen">…</mark>, das in .prosa als gepunktete
 * Ocker-Markierung erscheint (dieselbe Sprache wie „Pruefen“). In astro.config.mjs gibt es
 * dafür bewusst kein Plugin mehr.
 *
 * Verwendung (am einfachsten über den Baustein Rechtstext):
 *   import * as impressum from '../inhalte/recht/impressum.md';
 *   import { bereiteRechtstextAuf } from '../lib/recht';
 *   const html = bereiteRechtstextAuf(await impressum.compiledContent());
 *   <Rechtstext html={html} label="Impressum" />
 */
import { festHtml, mailHtml, trennstellen } from './text';

/** ==…== → <mark class="offen">…</mark> */
export function markiereOffen(html: string): string {
  return html.replace(/==([\s\S]+?)==/g, '<mark class="offen">$1</mark>');
}

/** Zählt die offenen Stellen – auf rohem Markdown-HTML (==…==) ebenso wie auf fertigem HTML (<mark>). */
export function zaehleOffen(html: string): number {
  const roh = (html.match(/==([\s\S]+?)==/g) ?? []).length;
  const markiert = (html.match(/<mark\b/g) ?? []).length;
  return roh + markiert;
}

/** Redaktionelle HTML-Kommentare entfernen – sie gehören nicht in den Quelltext der Seite. */
export function ohneKommentare(html: string): string {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

/**
 * Ohne sichtbare Prüfhinweise (PRUEFHINWEISE = false) bleiben von versteckten OFFEN-Stellen sonst
 * Reste stehen: Absätze und Listenpunkte, die nur aus der Markierung bestehen, Zeilen wie
 * „Karte: <mark>…</mark>“ und Überschriften, unter denen danach nichts mehr steht.
 * Läuft im Baustein Rechtstext NACH dem Zählen (die Build-Sperre zählt weiter alle Stellen)
 * und VOR dem Inhaltsverzeichnis.
 */
export function ohneOffeneReste(html: string): string {
  const leer = '(?:\\s|&nbsp;|\u00a0|\u2060)*';
  const nurMarke = new RegExp(`<(p|li)\\b[^>]*>${leer}(?:[^<>]{1,60}?:${leer})?<mark class="offen">[\\s\\S]*?<\\/mark>${leer}<\\/\\1>\\s*`, 'g');
  let ergebnis = html.replace(nurMarke, '');
  /* leere Listen, dann leere h3- und h2-Abschnitte (Überschrift gefolgt von der nächsten oder vom Ende;
     der Inhalt der Überschrift darf kein </h2> enthalten, sonst greift der Ausdruck über mehrere Abschnitte) */
  ergebnis = ergebnis.replace(/<(ul|ol)\b[^>]*>\s*<\/\1>\s*/g, '');
  ergebnis = ergebnis.replace(/<h3\b[^>]*>(?:(?!<\/h3>)[\s\S])*<\/h3>\s*(?=<h[23]\b|$)/g, '');
  ergebnis = ergebnis.replace(/<h2\b[^>]*>(?:(?!<\/h2>)[\s\S])*<\/h2>\s*(?=<h2\b|$)/g, '');
  return ergebnis;
}

const maskiereRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Ganzen Abschnitt (h2 bis zur nächsten h2) auslassen, dessen Überschrift `titelTeil` enthält. */
export function ohneAbschnitt(html: string, titelTeil: string): string {
  const t = maskiereRegex(titelTeil);
  return html.replace(new RegExp(`<h2\\b[^>]*>(?:(?!</h2>)[\\s\\S])*${t}(?:(?!</h2>)[\\s\\S])*</h2>[\\s\\S]*?(?=<h2\\b|$)`), '');
}

/** Listenpunkte auslassen, die `textTeil` enthalten. */
export function ohneListenpunkt(html: string, textTeil: string): string {
  const t = maskiereRegex(textTeil);
  return html.replace(new RegExp(`<li>(?:(?!</li>)[\\s\\S])*${t}(?:(?!</li>)[\\s\\S])*</li>\\s*`, 'g'), '');
}

export interface Aufbereitung {
  /** Abschnitte (h2-Titel enthält …) auslassen */
  ohneAbschnitte?: string[];
  /** Listenpunkte (Text enthält …) auslassen */
  ohneListenpunkte?: string[];
}

/**
 * Alles in einem Schritt: Kommentare entfernen, Abschnitte/Listenpunkte auslassen,
 * ==OFFEN== markieren, Tabellen seitlich scrollbar mit scope, E-Mail-Adressen nur nach
 * dem @ umbrechen, weiche Trennstellen in Überschriften, Umbruchschutz im Text (fest).
 */
export function bereiteRechtstextAuf(html: string, { ohneAbschnitte = [], ohneListenpunkte = [] }: Aufbereitung = {}): string {
  let ergebnis = ohneKommentare(html);
  for (const titel of ohneAbschnitte) ergebnis = ohneAbschnitt(ergebnis, titel);
  for (const text of ohneListenpunkte) ergebnis = ohneListenpunkt(ergebnis, text);
  ergebnis = markiereOffen(ergebnis)
    .replace(/<table>/g, '<div class="tabelle-rahmen"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<th(?![a-z])(?![^>]*\bscope=)/g, '<th scope="col"')
    /* E-Mail-Adressen: Umbruch nur nach dem @, nie am Bindestrich der Domain */
    .replace(/(<a href="mailto:[^"]*">)([^<@]+@[^<]+)(<\/a>)/g, (_, auf: string, adresse: string, zu: string) => auf + mailHtml(adresse) + zu)
    /* Zeilen mit <br> (Adressblöcke): jede Zeile ein eigener Block mit hängendem Einzug, damit eine
       umbrochene Fortsetzung nicht wie eine neue Zeile aussieht */
    .replace(/<p>((?:(?!<\/p>)[\s\S])*?<br\s*\/?>(?:(?!<\/p>)[\s\S])*)<\/p>/g, (ganz: string, innen: string) => {
      const zeilen = innen.split(/<br\s*\/?>\s*/).map((z) => z.trim()).filter(Boolean);
      const ausgewogen = (z: string) =>
        (z.match(/<[a-z][^>]*>/gi) ?? []).filter((t) => !/^<(wbr|img)\b/i.test(t)).length === (z.match(/<\/[a-z][^>]*>/gi) ?? []).length;
      if (zeilen.length < 2 || !zeilen.every(ausgewogen)) return ganz;
      return `<p class="zeilen">${zeilen.map((z) => `<span class="zeile">${z}</span>`).join('')}</p>`;
    })
    /* Überschriften: weiche Trennstellen an Wortfugen langer Wörter (Überschriften trennen sonst nicht) */
    .replace(/(<h[2-4]\b[^>]*>)([\s\S]*?)(<\/h[2-4]>)/g, (_, auf: string, innen: string, zu: string) =>
      auf + innen.split(/(<[^>]*>)/).map((teil) => (teil.startsWith('<') ? teil : trennstellen(teil))).join('') + zu,
    );
  return festHtml(ergebnis);
}

const entitaeten: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'", nbsp: '\u00a0', shy: '\u00ad' };
const alsText = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (ganz, name: string) => {
      if (name[0] === '#') return String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
      return entitaeten[name.toLowerCase()] ?? ganz;
    })
    .trim();

/** Überschriften der Ebene 2 mit id – für das Inhaltsverzeichnis, passend zum fertigen HTML. */
export function ueberschriften(html: string): { slug: string; text: string }[] {
  return [...html.matchAll(/<h2\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ slug: m[1], text: alsText(m[2]) }));
}
