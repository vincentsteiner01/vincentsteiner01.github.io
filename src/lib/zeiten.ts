/**
 * Hilfen rund um Sprechzeiten: Zeitspannen typografisch korrekt setzen,
 * die Woche in einem Satz zusammenfassen und die Daten für die
 * „Heute“-Anzeige (kleines Skript in src/scripts/seite.ts) aufbereiten.
 */
import { sprechzeiten, schliesszeiten, sprechzeitenHinweise, praxis } from '../data/praxis';
import type { Sprechtag, Zeitblock, Schliesszeit } from '../data/praxis';

const NBSP = ' ';

/** „9:00–11:30 Uhr“ mit Halbgeviertstrich und geschütztem Leerzeichen. */
export function spanne(block: Zeitblock): string {
  return `${block.von}–${block.bis}${NBSP}Uhr`;
}

/** Aufzählung mit „und“: „Montag, Dienstag und Donnerstag“. */
export function aufzaehlung(teile: string[]): string {
  if (teile.length <= 1) return teile.join('');
  return `${teile.slice(0, -1).join(', ')} und ${teile[teile.length - 1]}`;
}

/** Tage als Bereich („Montag bis Freitag“), wenn sie lückenlos aufeinander folgen, sonst als Aufzählung. */
function tageText(tage: Sprechtag[]): string {
  const lueckenlos = tage.every((t, i) => i === 0 || t.wochentag === tage[i - 1].wochentag + 1);
  if (tage.length >= 3 && lueckenlos) return `${tage[0].tag} bis ${tage[tage.length - 1].tag}`;
  return aufzaehlung(tage.map((t) => t.tag));
}

/**
 * Fasst die Woche in ein bis zwei Sätzen zusammen – als neutraler, korrekter
 * Text für alle, die ohne JavaScript unterwegs sind.
 * Beispiel: „Montag bis Freitag 9:00–11:30 Uhr. Montag, Dienstag und Donnerstag
 * zusätzlich 16:00–18:00 Uhr.“
 */
export function wochenSaetze(tage: Sprechtag[] = sprechzeiten): string[] {
  const gruppen = new Map<string, Sprechtag[]>();
  for (const tag of tage) {
    tag.bloecke.forEach((block, i) => {
      const key = `${i}|${spanne(block)}`;
      gruppen.set(key, [...(gruppen.get(key) ?? []), tag]);
    });
  }
  return [...gruppen.entries()].map(([key, liste]) => {
    const [index, zeit] = key.split('|');
    return `${tageText(liste)}${index === '0' ? '' : ' zusätzlich'} ${zeit}`;
  });
}

/** Kompakte Zeilen für die Fußzeile: gleiche Tage werden zusammengefasst („Mo, Di, Do“). */
export function kompakteZeilen(tage: Sprechtag[] = sprechzeiten): { tage: string; zeiten: string[] }[] {
  const gruppen = new Map<string, Sprechtag[]>();
  for (const tag of tage) {
    const key = tag.bloecke.map(spanne).join('|');
    gruppen.set(key, [...(gruppen.get(key) ?? []), tag]);
  }
  return [...gruppen.entries()].map(([key, liste]) => ({
    tage: liste.map((t) => t.kurz).join(', '),
    zeiten: key.split('|'),
  }));
}

/** Daten für das „Heute“-Skript; landet als JSON in einem data-Attribut. */
export function heuteDaten() {
  return JSON.stringify({
    tage: Object.fromEntries(sprechzeiten.map((t) => [t.wochentag, t.bloecke.map((b) => [b.von, b.bis])])),
    zu: schliesszeiten.map((s) => [s.von, s.bis, s.grund, s.vertretung ?? '']),
    zusatz: sprechzeitenHinweise.zusatz,
    bereitschaft: praxis.notfall.bereitschaft.nummer,
  });
}

/** Daten für den Haken [data-zeiten] im Baustein Sprechzeiten: markiert den heutigen Tag auch ohne PraxisTafel. */
export function zeitenDaten() {
  return JSON.stringify({
    tage: Object.fromEntries(sprechzeiten.map((t) => [t.wochentag, t.bloecke.length])),
    zu: schliesszeiten.map((s) => [s.von, s.bis]),
  });
}

/* ---------------------------------------------------------------------
   Schließzeiten
   --------------------------------------------------------------------- */

/** Heutiges Datum in Hamburg als JJJJ-MM-TT (beim Bauen der Seite). */
export function heuteIso(jetzt: Date = new Date()): string {
  const teile = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(jetzt);
  const t = Object.fromEntries(teile.map((x) => [x.type, x.value]));
  return `${t.year}-${t.month}-${t.day}`;
}

function datumTeile(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return {
    tag: d.getUTCDate(),
    monat: new Intl.DateTimeFormat('de-DE', { month: 'long', timeZone: 'UTC' }).format(d),
    jahr: d.getUTCFullYear(),
  };
}

/**
 * Deutsche Datumsspanne mit Halbgeviertstrich und geschützten Leerzeichen:
 *   „24.–26. Dezember 2026“ · „30. November – 2. Dezember 2026“ ·
 *   „31. Dezember 2026 – 1. Januar 2027“ · „24. Dezember 2026“ (ein Tag)
 */
export function datumsSpanne(von: string, bis: string = von): string {
  const a = datumTeile(von);
  const b = datumTeile(bis);
  const ende = `${b.tag}.${NBSP}${b.monat} ${b.jahr}`;
  if (von === bis) return ende;
  if (a.jahr === b.jahr && a.monat === b.monat) return `${a.tag}.–${ende}`;
  if (a.jahr === b.jahr) return `${a.tag}.${NBSP}${a.monat}${NBSP}– ${ende}`;
  return `${a.tag}.${NBSP}${a.monat} ${a.jahr}${NBSP}– ${ende}`;
}

/** Kommende (und laufende) Schließzeiten, nach Beginn sortiert, mit fertiger Datumsspanne in `wann`. */
export function kommendeSchliesszeiten(ab: string = heuteIso()): (Schliesszeit & { wann: string })[] {
  return schliesszeiten
    .filter((s) => s.bis >= ab)
    .sort((a, b) => a.von.localeCompare(b.von))
    .map((s) => ({ ...s, wann: datumsSpanne(s.von, s.bis) }));
}
