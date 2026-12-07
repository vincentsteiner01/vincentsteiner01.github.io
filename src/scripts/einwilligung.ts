/**
 * Einwilligung – merkt sich im Browser, ob die Google-Maps-Karte geladen werden darf.
 * Genutzt vom Banner (Einwilligung.astro) und vom Lageplan (Lageplan.astro).
 *
 * Speicher: localStorage „hausarzt-einwilligung“ = { v: 1, karte: true|false, zeit: ISO-Datum }.
 *   - Neue VERSION (z. B. weil ein weiterer Dienst dazukommt): alle werden neu gefragt.
 *   - Älter als GUELTIG_MONATE: zählt als „noch nicht entschieden“ – das Banner fragt neu.
 *   - Ungültige Einträge (abgelaufen, alte Version, kaputt) löscht leseEinwilligung() gleich: Der Eintrag
 *     bleibt also höchstens bis zum ersten Besuch nach Ablauf (so steht es in der Datenschutzerklärung).
 *   - Ohne Browser-Speicher (gesperrt, privates Fenster): Die Entscheidung gilt nur für diesen
 *     Seitenaufruf; auf der nächsten Seite fragt das Banner noch einmal.
 * Nichts davon geht an den Server.
 *
 * Ereignisse am document:
 *   einwilligung:geaendert  detail { karte }      nach jeder Entscheidung – auch aus einem anderen Tab
 *   einwilligung:oeffnen    detail { ausloeser }  Banner („Datenschutz-Einstellungen“) öffnen
 *
 *   leseEinwilligung()                → { karte, zeit } | null (null = noch nicht entschieden)
 *   setzeEinwilligung(karte)          speichert und meldet „einwilligung:geaendert“
 *   oeffneEinstellungen(ausloeser?)   zeigt das Banner; der Fokus kehrt danach zum Auslöser zurück
 */

export const SCHLUESSEL = 'hausarzt-einwilligung';
/**
 * Hochzählen, wenn sich ändert, worin eingewilligt wird (Bannertext, Dienste) – dann fragt das Banner
 * alle neu. Vorher den bisherigen Bannertext mit Datum und Versionsnummer in
 * design/einwilligung-versionen.md ablegen: Nachweis, worin eingewilligt wurde (Art. 7 Abs. 1 DSGVO,
 * DSK-Orientierungshilfe Digitale Dienste Rn. 85).
 */
export const VERSION = 1;
/** Nach so vielen Monaten fragt das Banner erneut. */
export const GUELTIG_MONATE = 12;
/** Sprungmarke des Banners: Links auf „#datenschutz-einstellungen“ öffnen es. */
export const ANKER = 'datenschutz-einstellungen';

export const GEAENDERT = 'einwilligung:geaendert';
export const OEFFNEN = 'einwilligung:oeffnen';

export interface Einwilligung {
  karte: boolean;
  /** Zeitpunkt der Entscheidung (ISO 8601) */
  zeit: string;
}
export interface GeaendertDetail {
  karte: boolean;
}
export interface OeffnenDetail {
  ausloeser: HTMLElement | null;
}

/** Entscheidung dieses Seitenaufrufs, falls der Browser-Speicher nicht schreibbar ist */
let fluechtig: Einwilligung | null = null;

/** JSON aus dem Speicher lesen – kaputter Inhalt zählt wie kein Eintrag */
function entpacke(roh: string | null): unknown {
  if (!roh) return null;
  try {
    return JSON.parse(roh);
  } catch {
    return null;
  }
}

function gueltig(wert: unknown): Einwilligung | null {
  if (!wert || typeof wert !== 'object') return null;
  const { v, karte, zeit } = wert as Record<string, unknown>;
  if (v !== VERSION || typeof karte !== 'boolean' || typeof zeit !== 'string') return null;
  const ablauf = new Date(zeit);
  ablauf.setMonth(ablauf.getMonth() + GUELTIG_MONATE);
  if (Number.isNaN(ablauf.getTime()) || ablauf.getTime() <= Date.now()) return null;
  return { karte, zeit };
}

/**
 * Aktuelle Entscheidung oder null (noch keine, abgelaufen, andere Version, Speicher gesperrt).
 * Einen ungültigen Eintrag löscht sie dabei – er soll nicht länger als nötig im Browser liegen.
 */
export function leseEinwilligung(): Einwilligung | null {
  if (fluechtig) return gueltig({ v: VERSION, ...fluechtig });
  try {
    const roh = window.localStorage.getItem(SCHLUESSEL);
    if (roh === null) return null;
    const eintrag = gueltig(entpacke(roh));
    if (!eintrag) window.localStorage.removeItem(SCHLUESSEL);
    return eintrag;
  } catch {
    return null;
  }
}

const melde = (karte: boolean) =>
  document.dispatchEvent(new CustomEvent<GeaendertDetail>(GEAENDERT, { detail: { karte } }));

/** Entscheidung speichern (bzw. für diesen Seitenaufruf merken) und melden. */
export function setzeEinwilligung(karte: boolean): void {
  const eintrag: Einwilligung = { karte, zeit: new Date().toISOString() };
  try {
    window.localStorage.setItem(SCHLUESSEL, JSON.stringify({ v: VERSION, ...eintrag }));
    fluechtig = null;
  } catch {
    fluechtig = eintrag;
  }
  melde(karte);
}

/** Banner öffnen – z. B. vom Knopf „Datenschutz-Einstellungen“ in der Fußzeile. */
export function oeffneEinstellungen(ausloeser: HTMLElement | null = null): void {
  document.dispatchEvent(new CustomEvent<OeffnenDetail>(OEFFNEN, { detail: { ausloeser } }));
}

/* Entscheidung in einem anderen Tab: hier gleich übernehmen (Karte laden oder wieder entfernen) */
window.addEventListener('storage', (e) => {
  if (e.key !== null && e.key !== SCHLUESSEL) return;
  try {
    if (e.storageArea !== window.localStorage) return;
  } catch {
    return;
  }
  /* Der andere Tab hat nur einen abgelaufenen Eintrag aufgeräumt – an der Entscheidung ändert das nichts */
  if (e.key === SCHLUESSEL && e.newValue === null && !gueltig(entpacke(e.oldValue))) return;
  fluechtig = null;
  melde(leseEinwilligung()?.karte ?? false);
});
