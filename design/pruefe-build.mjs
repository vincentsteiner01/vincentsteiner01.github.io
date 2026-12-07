// Prüft den fertigen Build in dist/: interne Links und Sprungmarken, Seitentitel,
// Beschreibungen, Überschriften, Bilder, vergessene Platzhalter, externe Requests,
// Canonical auf noindex-Seiten, strukturierte Daten (JSON-LD) und /llms.txt.
// Aufruf: node design/pruefe-build.mjs [dist-ordner]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
const dateien = [];
/** Dateien, die nicht auf den Webspace gehören: macOS-Metadaten und Konfliktkopien („index 2.html“, z. B. vom iCloud-Abgleich) */
const fremd = [];
const sammle = (ordner) => {
  for (const name of readdirSync(ordner)) {
    const pfad = join(ordner, name);
    if (name === '.DS_Store' || / \d+(\.[^.]+)?$/.test(name)) { fremd.push(pfad); continue; }
    if (statSync(pfad).isDirectory()) sammle(pfad);
    else if (name.endsWith('.html')) dateien.push(pfad);
  }
};
sammle(DIST);

const urlVon = (datei) => {
  const rel = relative(DIST, datei).replaceAll('\\', '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
};

const seiten = new Map();
for (const datei of dateien) {
  const html = readFileSync(datei, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  seiten.set(urlVon(datei), { datei, html, ids });
}

const probleme = [];
const melde = (url, art, text) => probleme.push({ url, art, text });
for (const pfad of fremd) melde('/' + relative(DIST, pfad).replaceAll('\\', '/'), 'fremddatei', 'gehört nicht auf den Webspace (.DS_Store oder Konfliktkopie) – dist löschen und neu bauen');
const ohneTags = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
/** Für Textvergleiche: weiche Trennungen und Wortverbinder weg, geschützte Leerzeichen als normale */
const normal = (s) => s.replace(/[­⁠]/g, '').replace(/[  ]/g, ' ').replace(/\s+/g, ' ');
const sichtbarerText = (html) =>
  normal(
    html
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'),
  );
const ignoriere = (url) => url.startsWith('/proto/');

for (const [url, { html, ids }] of seiten) {
  if (ignoriere(url)) continue;
  const titel = (html.match(/<title>([^<]*)<\/title>/) ?? [])[1] ?? '';
  const beschreibung = (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1] ?? '';
  if (!titel) melde(url, 'titel', 'kein <title>');
  else if (titel.length > 65) melde(url, 'titel', `${titel.length} Zeichen: ${titel}`);
  if (!beschreibung) melde(url, 'beschreibung', 'keine Meta-Beschreibung');
  else if (beschreibung.length < 70 || beschreibung.length > 165) melde(url, 'beschreibung', `${beschreibung.length} Zeichen`);

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) melde(url, 'h1', `${h1}× h1`);

  // Überschriften-Sprünge (z. B. h2 -> h4)
  const ebenen = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  for (let i = 1; i < ebenen.length; i++) {
    if (ebenen[i] > ebenen[i - 1] + 1) { melde(url, 'überschriften', `Sprung h${ebenen[i - 1]} → h${ebenen[i]} (Position ${i})`); break; }
  }

  // doppelte ids
  const alleIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const doppelt = alleIds.filter((id, i) => alleIds.indexOf(id) !== i);
  if (doppelt.length) melde(url, 'ids', `doppelt: ${[...new Set(doppelt)].join(', ')}`);

  // Bilder ohne alt (leeres alt – auch als nacktes Attribut „alt“ – ist erlaubt: schmückendes Bild)
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt(="|[\s/>])/.test(m[0])) melde(url, 'bild', `ohne alt: ${m[0].slice(0, 80)}`);

  // Sichtbarer Text: vergessene Platzhalter
  const text = ohneTags(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, ''));
  for (const muster of [/==[^=]{0,40}/g, /\[[A-ZÄÖÜa-zäöü][^\]]{2,40}\]/g, /\bTODO\b/g, /%[A-ZÄÖÜ]{4,}%/g, /\bundefined\b/g, /\bNaN\b/g, /\\u00a0/g, /&amp;nbsp;/g]) {
    for (const m of text.matchAll(muster)) melde(url, 'platzhalter', m[0]);
  }
  if (/\s{2,}[,.;:]/.test(text)) melde(url, 'typografie', 'Leerzeichen vor Satzzeichen');

  // Offene Stellen der Rechtstexte (<mark class="offen">) sind im Entwurf gewollt – ohne Entwurfsbanner (Live) ein Fehler
  const offen = html.match(/<mark class="offen"/g)?.length ?? 0;
  if (offen && !/<html[^>]*\sdata-entwurf/.test(html)) melde(url, 'offen', `${offen} offene Stelle(n) im Live-Zustand`);

  // Links
  for (const m of html.matchAll(/\shref="([^"]+)"/g)) {
    const href = m[1].replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(href)) continue;
    if (href.startsWith('#')) {
      if (href.length > 1 && !ids.has(decodeURIComponent(href.slice(1)))) melde(url, 'anker', `fehlt auf der Seite: ${href}`);
      continue;
    }
    const [pfadMitSuche, anker] = href.split('#');
    const pfad = pfadMitSuche.split('?')[0];
    if (/\.(css|js|svg|png|jpg|jpeg|webp|woff2|ico|xml|txt|php|webmanifest)$/.test(pfad)) {
      if (!existsSync(join(DIST, pfad))) melde(url, 'datei', `fehlt: ${pfad}`);
      continue;
    }
    if (ignoriere(pfad)) { melde(url, 'link', `zeigt auf Entwurfsseite: ${href}`); continue; }
    const ziel = seiten.get(pfad);
    if (!ziel) { melde(url, 'link', `Seite fehlt: ${href}`); continue; }
    if (anker && !ziel.ids.has(decodeURIComponent(anker))) melde(url, 'anker', `fehlt auf ${pfad}: #${anker}`);
  }

  // Externe Requests (Skripte, Styles, Schriften, Bilder, iframes von fremden Servern) – ohne Ausnahme:
  // Auch die Google-Maps-Karte steht nie im statischen HTML, sie setzt erst das Skript nach Einwilligung ein.
  for (const m of html.matchAll(/<(script|link|img|iframe)\b[^>]*(?:src|href)="(https?:[^"]+)"/g)) {
    if (m[1] === 'link' && !/rel="(stylesheet|preload|icon|modulepreload)"/.test(m[0])) continue;
    melde(url, 'extern', `${m[1]} lädt ${m[2]}`);
  }

  // Seiten mit noindex (404, Danke, Fehler) nennen keine kanonische Adresse
  if (/<meta name="robots" content="noindex/.test(html) && !/<html[^>]*\sdata-entwurf/.test(html) && /rel="canonical"/.test(html))
    melde(url, 'canonical', 'noindex-Seite mit Canonical');

  // Strukturierte Daten (JSON-LD): lesbar, nur sichtbare Angaben, keine veralteten Typen
  const sichtbar = sichtbarerText(html);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let daten;
    try { daten = JSON.parse(m[1]); } catch (e) { melde(url, 'json-ld', `nicht lesbar: ${e.message}`); continue; }
    if (/schema\.org\/InternalMedicine/.test(m[1])) melde(url, 'json-ld', 'InternalMedicine (kein gültiger Wert für medicalSpecialty)');
    if (/"Physician"/.test(m[1])) melde(url, 'json-ld', 'Physician (Ärztinnen sind Person, die Praxis ist MedicalClinic)');
    if (/BreadcrumbList/.test(m[1]) && /<html[^>]*class="[^"]*\bohne-brotkrumen\b/.test(html)) melde(url, 'json-ld', 'BreadcrumbList, obwohl die Brotkrumen ausgeblendet sind');
    if (/"knowsLanguage"[^\]]*"en"/.test(m[1]) && !sichtbar.includes('Englisch')) melde(url, 'json-ld', 'knowsLanguage „en“, aber „Englisch“ steht nicht auf der Seite');
    for (const frage of [daten].flat().flatMap((d) => (d['@type'] === 'FAQPage' ? d.mainEntity ?? [] : []))) {
      if (!sichtbar.includes(normal(frage.name))) melde(url, 'json-ld', `FAQ-Frage nicht sichtbar: ${frage.name}`);
    }
  }
}

if (!existsSync(join(DIST, 'llms.txt'))) melde('/llms.txt', 'datei', 'fehlt (src/pages/llms.txt.ts)');

const nachArt = Object.groupBy(probleme, (p) => p.art);
console.log(`${seiten.size} Seiten geprüft (ohne /proto/), ${probleme.length} Auffälligkeiten`);
for (const [art, liste] of Object.entries(nachArt)) {
  console.log(`\n## ${art} (${liste.length})`);
  for (const p of liste.slice(0, 40)) console.log(`- ${p.url}: ${p.text}`);
  if (liste.length > 40) console.log(`… und ${liste.length - 40} weitere`);
}
process.exit(probleme.length ? 1 : 0);
