/**
 * Anfrage-Formular (Baustein src/components/AnfrageFormular.astro) – auf der Service-Seite
 * und im Dialog der ServicePille. Jede Instanz ([data-anfrage-wurzel]) startet für sich:
 * Vorlagen, Fehlerzeilen und Erfolgsmeldung werden innerhalb der Instanz gesucht, ids tragen
 * das Präfix aus data-praefix. Steuerung von außen (Dialog): anfrageVon(wurzel) liefert
 * waehle(), hatEingaben(), istFertig(), neu() (siehe `Anfrage`).
 *
 * Alles hier ist Zugabe: Ohne dieses Skript ist das Formular ein normaler POST
 * an /api/anfrage.php, zeigt alle Felder, der Browser prüft die festen
 * Pflichtfelder und der Server leitet auf /service/danke/ bzw. /service/fehler/ weiter.
 *
 *   1. Felder je Anliegen ein-/ausblenden. Auf der Seite (nicht im Dialog) zusätzlich Vorauswahl über
 *      ?anliegen=rezept|ueberweisung|befund|sonstiges (auch von anderen Seiten: /service/?anliegen=befund#anfrage)
 *      und a[data-anliegen]. Links mit ?anliegen=… auf dieser Seite laden sie nicht neu (Eingaben bleiben),
 *      sie springen nur. Im Dialog wählt die ServicePille das Anliegen über waehle().
 *      Das Hauptfeld des Anliegens steht immer direkt unter der Auswahl
 *      (bei „Sonstiges“ rückt die Nachricht vor die Dateien).
 *   2. Geburtsdatum: Punkte beim Tippen ergänzen (Ziffernblock auf dem Handy hat keinen Punkt)
 *   3. Dateien: sammeln, auflisten, prüfen, entfernen
 *   4. Prüfung wie auf dem Server – Meldung am Feld und Zusammenfassung über dem Formular
 *   5. Absenden per XMLHttpRequest (wegen der Fortschrittsanzeige beim Hochladen);
 *      Antwort { ok, fehler: { feldname | allgemein | dateien: text } }
 *   6. Vorschau: Auf localhost / 127.0.0.1 / [::1] wird nach erfolgreicher Prüfung NICHT gesendet,
 *      sondern nur die Erfolgsmeldung mit dem Zusatz „Vorschau“ gezeigt.
 *      (?vorschau=aus schaltet das auf localhost ab, um den echten Versandweg zu testen.)
 *      Im Build für die GitHub-Pages-Vorschau (PUBLIC_OHNE_SERVER=true) gilt das immer –
 *      dort gibt es kein PHP. Ohne JavaScript landet ein Absenden dort auf einer Fehlerseite von GitHub.
 *   Die mobile Aktionsleiste weicht dem Formularbereich über data-leiste-weicht (src/scripts/seite.ts).
 *
 * Die Regeln und Meldungen entsprechen public/api/anfrage.php – bei Änderungen
 * dort bitte hier nachziehen. Nur beim Geburtsdatum sagt das Formular genauer,
 * was nicht stimmt. Gespeichert wird nichts (kein localStorage).
 */

import { fest } from '../lib/text';

export type Anliegen = 'rezept' | 'ueberweisung' | 'befund' | 'sonstiges';

/** Steuerung einer Formular-Instanz von außen (z. B. aus dem Dialog der ServicePille). */
export interface Anfrage {
  wurzel: HTMLElement;
  form: HTMLFormElement;
  /** Anliegen auswählen (blendet die passenden Felder ein, wie ein Klick auf die Auswahl) */
  waehle(anliegen: Anliegen): void;
  /** aktuell gewähltes Anliegen ('' = keins) */
  anliegen(): Anliegen | '';
  /** Hat jemand schon etwas eingetragen, angekreuzt oder Dateien gewählt? (Die Auswahl des Anliegens zählt nicht.) */
  hatEingaben(): boolean;
  /** Wird gerade gesendet? */
  sendet(): boolean;
  /** Steht die Erfolgsmeldung statt des Formulars da? */
  istFertig(): boolean;
  /** Formular für eine neue Anfrage zeigen (Angaben zur Person bleiben) – ohne Fokus und Scrollen */
  neu(): void;
}
type FeldName =
  | 'anliegen'
  | 'medikamente'
  | 'fachrichtung'
  | 'dateien'
  | 'nachricht'
  | 'vorname'
  | 'nachname'
  | 'geburtsdatum'
  | 'telefon'
  | 'email'
  | 'datenschutz';
type Fehler = Partial<Record<FeldName, string>>;

interface Antwort {
  ok: boolean;
  fehler: Record<string, string>;
}
interface Feld {
  /** Element mit [data-feld] – trägt im Fehlerfall .feld--fehler */
  rahmen: HTMLElement;
  /** erhält aria-invalid und aria-describedby */
  ziel: HTMLElement;
  /** hinter diesem Element steht die Fehlermeldung */
  nach: Element;
  /** aria-describedby ohne Fehlermeldung (Hilfetext) */
  beschreibung: string;
}

const FELDER: readonly FeldName[] = [
  'anliegen',
  'medikamente',
  'fachrichtung',
  'dateien',
  'nachricht',
  'vorname',
  'nachname',
  'geburtsdatum',
  'telefon',
  'email',
  'datenschutz',
];
const ANLIEGEN: readonly Anliegen[] = ['rezept', 'ueberweisung', 'befund', 'sonstiges'];

const MB = 1024 * 1024;
const MAX_DATEIEN = 5;
const MAX_DATEI_BYTES = 8 * MB;
const MAX_GESAMT_BYTES = 20 * MB;
const ERLAUBTE_TYPEN: readonly string[] = ['application/pdf', 'image/jpeg', 'image/png'];
const ERLAUBTE_ENDUNG = /\.(pdf|jpe?g|png)$/i;
const NB = ' ';

/* Wortlaut wie in anfrage.php */
const MELDUNG = {
  anliegen: 'Bitte wählen Sie Ihr Anliegen aus.',
  medikamente: 'Bitte nennen Sie das Medikament mit Wirkstärke und Packungsgröße.',
  fachrichtung: 'Bitte nennen Sie Fachrichtung und Anlass der Überweisung.',
  nachricht: 'Bitte beschreiben Sie kurz Ihr Anliegen.',
  vorname: 'Bitte geben Sie Ihren Vornamen an.',
  nachname: 'Bitte geben Sie Ihren Nachnamen an.',
  geburtsdatum: 'Bitte geben Sie Ihr Geburtsdatum an (TT.MM.JJJJ).',
  email: 'Bitte prüfen Sie Ihre E-Mail-Adresse.',
  kontakt: 'Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse für Rückfragen an.',
  datenschutz: 'Bitte bestätigen Sie, dass Sie die Hinweise zum Datenschutz gelesen haben.',
  dateiFehlt: 'Bitte wählen Sie mindestens eine Datei aus.',
  dateiAnzahl: `Bitte senden Sie höchstens ${MAX_DATEIEN} Dateien auf einmal.`,
  dateiGroesse: `Eine Datei ist zu groß. Erlaubt sind höchstens 8${NB}MB je Datei.`,
  dateiLeer: 'Eine Datei ist leer. Bitte entfernen Sie sie aus der Liste.',
  dateiGesamt: `Die Dateien sind zusammen zu groß. Bitte senden Sie höchstens 20${NB}MB auf einmal.`,
  dateiTyp: 'Bitte senden Sie nur PDF-Dateien oder Fotos (JPG, PNG).',
} as const;

/* Genauere Hinweise zum Geburtsdatum (der Server meldet in allen Fällen MELDUNG.geburtsdatum) */
const MELDUNG_DATUM = {
  jahr: 'Bitte geben Sie beim Geburtsdatum das Jahr vierstellig an, zum Beispiel 1950.',
  gibtEsNicht: 'Dieses Geburtsdatum gibt es nicht. Bitte prüfen Sie Tag und Monat.',
  zukunft: 'Das Geburtsdatum liegt in der Zukunft. Bitte prüfen Sie das Jahr.',
  zuFrueh: 'Bitte prüfen Sie das Jahr Ihres Geburtsdatums.',
} as const;

const ANSAGE_SENDET = 'Ihre Anfrage wird gesendet. Bitte warten Sie einen Moment.';

/* ------------------------------------------------------------ Hilfen */
/* fest() aus src/lib/text.ts (ohne Lookbehind, läuft auch in älteren Safari-Versionen): Kopplungen wie
   „E-Mail-Adresse“ brechen nicht am Bindestrich um, kein Gedankenstrich am Zeilenanfang. */

export const istAnliegen = (wert: string): wert is Anliegen => (ANLIEGEN as readonly string[]).includes(wert);
const istFeldName = (wert: string): wert is FeldName => (FELDER as readonly string[]).includes(wert);
const istObjekt = (wert: unknown): wert is Record<string, unknown> =>
  typeof wert === 'object' && wert !== null && !Array.isArray(wert);
const warte = (ms: number) => new Promise<void>((fertig) => window.setTimeout(fertig, ms));

function hole<T extends Element>(wurzel: ParentNode, selektor: string): T {
  const element = wurzel.querySelector<T>(selektor);
  if (!element) throw new Error(`Anfrage-Formular: „${selektor}“ fehlt im Markup.`);
  return element;
}

/** Erstes Element einer <template data-vorlage="…">-Vorlage dieser Instanz als Kopie. */
function ausVorlage(wurzel: ParentNode, name: string): HTMLElement {
  const vorlage = wurzel.querySelector(`template[data-vorlage="${name}"]`);
  const erstes = vorlage instanceof HTMLTemplateElement ? vorlage.content.firstElementChild : null;
  if (!erstes) throw new Error(`Anfrage-Formular: Vorlage „${name}“ fehlt.`);
  return erstes.cloneNode(true) as HTMLElement;
}

const groesse = (bytes: number) =>
  bytes >= MB
    ? `${(bytes / MB).toFixed(1).replace('.', ',')}${NB}MB`
    : `${Math.max(1, Math.round(bytes / 1024))}${NB}KB`;

/** TT.MM.JJJJ (auch T.M.JJJJ, TTMMJJJJ oder JJJJ-MM-TT) → Datum; null, wenn es den Tag nicht gibt. */
function leseDatum(roh: string): Date | null {
  const text = roh.trim();
  let tag = 0;
  let monat = 0;
  let jahr = 0;
  const deutsch = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(text) ?? /^(\d{2})(\d{2})(\d{4})$/.exec(text);
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (deutsch) [tag, monat, jahr] = [Number(deutsch[1]), Number(deutsch[2]), Number(deutsch[3])];
  else if (iso) [jahr, monat, tag] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
  else return null;
  const datum = new Date(jahr, monat - 1, tag);
  const echt = datum.getFullYear() === jahr && datum.getMonth() === monat - 1 && datum.getDate() === tag;
  return echt ? datum : null;
}
const zwei = (zahl: number) => String(zahl).padStart(2, '0');
const schreibeDatum = (datum: Date) => `${zwei(datum.getDate())}.${zwei(datum.getMonth() + 1)}.${datum.getFullYear()}`;

/** Was stimmt am Geburtsdatum nicht? undefined = in Ordnung. Regeln wie auf dem Server. */
function datumFehler(roh: string): string | undefined {
  const text = roh.trim();
  if (!text) return MELDUNG.geburtsdatum;
  const geburt = leseDatum(text);
  if (geburt) {
    if (geburt.getTime() > Date.now()) return MELDUNG_DATUM.zukunft;
    if (geburt.getFullYear() < 1900) return MELDUNG_DATUM.zuFrueh;
    return undefined;
  }
  if (/^\d{1,2}\.\d{1,2}\.\d{2}$/.test(text)) return MELDUNG_DATUM.jahr;
  if (/^(\d{1,2}\.\d{1,2}\.\d{4}|\d{8}|\d{4}-\d{2}-\d{2})$/.test(text)) return MELDUNG_DATUM.gibtEsNicht;
  return MELDUNG.geburtsdatum;
}

/**
 * Ergänzt beim Tippen die Punkte: „01011980“ → „01.01.1980“, „5“ → „05.“, „1.2.“ → „01.02.“.
 * Geprüft wird hier nichts – das übernimmt datumFehler().
 */
function maskiereDatum(roh: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(roh.trim());
  if (iso) return `${iso[3]}.${iso[2]}.${iso[1]}`;
  const teile = ['', '', ''];
  const zu = [false, false];
  let i = 0;
  for (const zeichen of roh) {
    if (/\d/.test(zeichen)) {
      if (i === 2 && teile[2].length >= 4) break;
      teile[i] += zeichen;
      if (i < 2) {
        /* Ein Tag ab 4 und ein Monat ab 2 können nur einstellig gemeint sein */
        if (teile[i].length === 1 && Number(zeichen) > (i === 0 ? 3 : 1)) teile[i] = `0${zeichen}`;
        if (teile[i].length === 2) {
          zu[i] = true;
          i += 1;
        }
      }
    } else if (/[.,\/\- ]/.test(zeichen) && i < 2 && teile[i].length > 0) {
      teile[i] = teile[i].padStart(2, '0');
      zu[i] = true;
      i += 1;
    }
  }
  return `${teile[0]}${zu[0] ? '.' : ''}${teile[1]}${zu[1] ? '.' : ''}${teile[2]}`;
}

const istMail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(text);

const dateiTypOk = (datei: File) =>
  datei.type ? ERLAUBTE_TYPEN.includes(datei.type) : ERLAUBTE_ENDUNG.test(datei.name);

/** Kurzer Vermerk in der Dateiliste, leer = Datei ist in Ordnung. */
function dateiVermerk(datei: File, index: number): string {
  if (!dateiTypOk(datei)) return 'kein PDF, JPG oder PNG';
  if (datei.size > MAX_DATEI_BYTES) return `zu groß (höchstens 8${NB}MB)`;
  if (datei.size === 0) return 'leer';
  if (index >= MAX_DATEIEN) return `mehr als ${MAX_DATEIEN} Dateien`;
  return '';
}

/** Antwort des Servers lesen; null bei allem, was nicht dem erwarteten JSON entspricht. */
function leseAntwort(typ: string, text: string): Antwort | null {
  if (!typ.includes('json')) return null;
  let roh: unknown;
  try {
    roh = JSON.parse(text);
  } catch {
    return null;
  }
  if (!istObjekt(roh) || typeof roh.ok !== 'boolean') return null;
  const fehler: Record<string, string> = {};
  if (istObjekt(roh.fehler)) {
    for (const [schluessel, wert] of Object.entries(roh.fehler)) {
      if (typeof wert === 'string' && wert !== '') fehler[schluessel] = wert;
    }
  }
  return { ok: roh.ok, fehler };
}

/* ------------------------------------------------------------ Start */
function starte(wurzel: HTMLElement): Anfrage {
  const ort = window.location;
  const parameter = new URLSearchParams(ort.search);
  const lokal = ['localhost', '127.0.0.1', '[::1]'].includes(ort.hostname);
  /** Statische Vorschau ohne PHP (GitHub Pages, Build mit PUBLIC_OHNE_SERVER=true): nie senden */
  const ohneServer = import.meta.env.PUBLIC_OHNE_SERVER === 'true';
  const VORSCHAU = ohneServer || (lokal && parameter.get('vorschau') !== 'aus');
  /** Im Dialog (ServicePille) steuert der Dialog die Vorauswahl – Adresse und Links gelten nur auf der Seite */
  const imDialog = wurzel.closest('dialog') !== null;

  /* ---------- Elemente (alles zuerst holen: fehlt etwas, bleibt das Formular unverändert) ---------- */
  const form = hole<HTMLFormElement>(wurzel, 'form[data-anfrage]');
  const praefix = form.dataset.praefix || 'anfrage';
  const radios = Array.from(form.querySelectorAll<HTMLInputElement>('input[name="anliegen"]'));
  if (radios.length === 0) throw new Error('Anfrage-Formular: Auswahl „anliegen“ fehlt.');
  const eingabe = {
    medikamente: hole<HTMLTextAreaElement>(form, '[name="medikamente"]'),
    fachrichtung: hole<HTMLTextAreaElement>(form, '[name="fachrichtung"]'),
    nachricht: hole<HTMLTextAreaElement>(form, '[name="nachricht"]'),
    dateien: hole<HTMLInputElement>(form, 'input[type="file"]'),
    vorname: hole<HTMLInputElement>(form, '[name="vorname"]'),
    nachname: hole<HTMLInputElement>(form, '[name="nachname"]'),
    geburtsdatum: hole<HTMLInputElement>(form, '[name="geburtsdatum"]'),
    telefon: hole<HTMLInputElement>(form, '[name="telefon"]'),
    email: hole<HTMLInputElement>(form, '[name="email"]'),
    datenschutz: hole<HTMLInputElement>(form, '[name="datenschutz"]'),
  };
  const felder = {} as Record<FeldName, Feld>;
  for (const name of FELDER) {
    const rahmen = hole<HTMLElement>(form, `[data-feld="${name}"]`);
    const ziel = name === 'anliegen' ? rahmen : eingabe[name];
    felder[name] = {
      rahmen,
      ziel,
      nach: hole<Element>(rahmen, '.wahlkarten, .datei, .kontrolle, .eingabe'),
      beschreibung: ziel.getAttribute('aria-describedby') ?? '',
    };
  }
  const zone = hole<HTMLElement>(form, '.datei');
  const liste = hole<HTMLUListElement>(form, '[data-dateien]');
  const stand = hole<HTMLElement>(form, '[data-dateistand]');
  const meldung = hole<HTMLElement>(form, '[data-meldung]');
  const meldungTitel = hole<HTMLElement>(meldung, '[data-meldung-titel]');
  const meldungText = hole<HTMLElement>(meldung, '[data-meldung-text]');
  const meldungListe = hole<HTMLUListElement>(meldung, '[data-meldung-liste]');
  const knopf = hole<HTMLButtonElement>(form, 'button[type="submit"]');
  const knopfWort = knopf.querySelector<HTMLElement>('span') ?? knopf;
  const knopfText = knopfWort.textContent ?? '';
  const fortschritt = hole<HTMLElement>(form, '[data-fortschritt]');
  const fortschrittZahl = hole<HTMLElement>(fortschritt, '[data-fortschritt-zahl]');
  const balken = hole<HTMLElement>(fortschritt, '[data-fortschritt-balken]');
  const ansage = hole<HTMLElement>(form, '[data-ansage]');
  const ergebnis = hole<HTMLElement>(wurzel, '[data-anfrage-ergebnis]');
  const vorlage = (name: 'fehler' | 'datei' | 'erfolg') => ausVorlage(wurzel, name);
  vorlage('fehler');
  vorlage('datei');
  vorlage('erfolg');

  const texte = {
    pruefen: form.dataset.pruefenTitel ?? 'Bitte prüfen Sie Ihre Angaben',
    fehlerTitel: form.dataset.fehlerTitel ?? 'Ihre Anfrage konnte nicht gesendet werden',
    fehlerText: form.dataset.fehlerText ?? '',
    sendet: form.dataset.sendet ?? 'Wird gesendet …',
  };

  /* Ab hier prüft das Skript – die Browser-Prüfung (required, pattern) gilt nur ohne JavaScript */
  form.noValidate = true;

  let dateien: File[] = [];
  let versucht = false;
  let sendet = false;
  /** Meldungen vom Server bleiben stehen, bis das betreffende Feld geändert wird */
  let vomServer: Fehler = {};
  /** Aktuelle Meldung am Telefon-Feld (für die Mit-Markierung des E-Mail-Felds) */
  let telefonMeldung = '';

  const wert = (feld: HTMLInputElement | HTMLTextAreaElement) => feld.value.trim();
  const anliegen = (): Anliegen | '' => {
    const gewaehlt = radios.find((radio) => radio.checked)?.value ?? '';
    return istAnliegen(gewaehlt) ? gewaehlt : '';
  };
  const fokusZiel = (name: FeldName): HTMLElement =>
    name === 'anliegen' ? (radios.find((radio) => radio.checked) ?? radios[0]) : felder[name].ziel;
  const fehlerId = (name: FeldName) => `${praefix}-${name}-fehler`;
  /** Fehlerzeilen dieser Instanz (keine Suche über das ganze Dokument) */
  const fehlerZeilen = new Map<FeldName, HTMLElement>();
  const hatFehler = (name: FeldName) => fehlerZeilen.has(name);
  /** Reihenfolge wie im Formular (die Nachricht wandert je nach Anliegen) */
  const nachOrt = (a: FeldName, b: FeldName) =>
    felder[a].rahmen.compareDocumentPosition(felder[b].rahmen) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

  /* ---------- Fehlermeldung am Feld ---------- */
  /** Fehlt Telefon UND E-Mail, steht die Meldung am Telefon – das E-Mail-Feld wird mit markiert. */
  function markiereEmailMit(aktiv: boolean): void {
    const feld = felder.email;
    if (hatFehler('email')) return; // eigene Meldung hat Vorrang
    feld.rahmen.classList.toggle('feld--fehler', aktiv);
    if (aktiv) {
      feld.ziel.setAttribute('aria-invalid', 'true');
      feld.ziel.setAttribute('aria-describedby', [fehlerId('telefon'), feld.beschreibung].filter(Boolean).join(' '));
    } else {
      feld.ziel.removeAttribute('aria-invalid');
      if (feld.beschreibung) feld.ziel.setAttribute('aria-describedby', feld.beschreibung);
      else feld.ziel.removeAttribute('aria-describedby');
    }
  }

  function setzeFehler(name: FeldName, text: string | undefined): void {
    const feld = felder[name];
    let zeile = fehlerZeilen.get(name);
    if (!text) {
      zeile?.remove();
      fehlerZeilen.delete(name);
      feld.rahmen.classList.remove('feld--fehler');
      feld.ziel.removeAttribute('aria-invalid');
      if (feld.beschreibung) feld.ziel.setAttribute('aria-describedby', feld.beschreibung);
      else feld.ziel.removeAttribute('aria-describedby');
    } else {
      if (!zeile) {
        zeile = vorlage('fehler');
        zeile.id = fehlerId(name);
        feld.nach.after(zeile);
        fehlerZeilen.set(name, zeile);
      }
      hole<HTMLElement>(zeile, '[data-text]').textContent = fest(text);
      feld.rahmen.classList.add('feld--fehler');
      feld.ziel.setAttribute('aria-invalid', 'true');
      feld.ziel.setAttribute('aria-describedby', [fehlerId(name), feld.beschreibung].filter(Boolean).join(' '));
    }
    if (name === 'telefon') telefonMeldung = text ?? '';
    if (name === 'telefon' || (name === 'email' && !text)) markiereEmailMit(telefonMeldung === MELDUNG.kontakt);
  }

  /* ---------- Zusammenfassung über dem Formular ---------- */
  function zeigeMeldung(titel: string, text: string, fehler: Fehler): void {
    meldungTitel.textContent = fest(titel);
    meldungText.textContent = fest(text);
    meldungText.hidden = text === '';
    meldungListe.textContent = '';
    const namen = FELDER.filter((name) => fehler[name]).sort(nachOrt);
    for (const name of namen) {
      const punkt = document.createElement('li');
      const link = document.createElement('a');
      punkt.dataset.fuer = name;
      link.className = 'link';
      link.href = `#${fokusZiel(name).id}`;
      link.textContent = fest(fehler[name] ?? '');
      link.addEventListener('click', (ereignis) => {
        ereignis.preventDefault();
        const ziel = fokusZiel(name);
        ziel.focus({ preventScroll: true });
        felder[name].rahmen.scrollIntoView({ block: 'center' });
      });
      punkt.append(link);
      meldungListe.append(punkt);
    }
    meldungListe.hidden = meldungListe.childElementCount === 0;
    meldung.hidden = false;
    meldung.focus({ preventScroll: true });
    meldung.scrollIntoView({ block: 'start' });
  }
  function versteckeMeldung(): void {
    meldung.hidden = true;
    meldungListe.textContent = '';
  }
  /** Erledigte Punkte still aus der Zusammenfassung nehmen (ohne erneute Ansage). */
  function kuerzeMeldung(fehler: Fehler): void {
    if (meldung.hidden || meldungListe.hidden) return;
    meldungListe.querySelectorAll<HTMLLIElement>('li').forEach((punkt) => {
      const name = punkt.dataset.fuer ?? '';
      const text = istFeldName(name) ? fehler[name] : undefined;
      const link = punkt.querySelector('a');
      if (!text) punkt.remove();
      else if (link && link.textContent !== fest(text)) link.textContent = fest(text);
    });
    if (meldungListe.childElementCount === 0) versteckeMeldung();
  }

  /* ---------- 1. Felder je Anliegen ---------- */
  function setzePflicht(name: FeldName, pflicht: boolean): void {
    const marke = felder[name].rahmen.querySelector<HTMLElement>('[data-pflicht]');
    if (marke) marke.textContent = pflicht ? '(Pflichtfeld)' : '(optional)';
    const feld = felder[name].ziel;
    if (feld instanceof HTMLInputElement || feld instanceof HTMLTextAreaElement) feld.required = pflicht;
  }
  function zeigeFelder(): void {
    const aktuell = anliegen();
    form.querySelectorAll<HTMLElement>('[data-nur]').forEach((rahmen) => {
      const aktiv = rahmen.dataset.nur === aktuell;
      const name = rahmen.dataset.feld ?? '';
      rahmen.hidden = !aktiv;
      /* Ausgeblendete Felder werden nicht mitgesendet, behalten aber ihren Inhalt */
      const feld = rahmen.querySelector<HTMLTextAreaElement>('textarea');
      if (feld) feld.disabled = !aktiv;
      if (istFeldName(name)) {
        setzePflicht(name, true);
        if (!aktiv) setzeFehler(name, undefined);
      }
    });
    setzePflicht('nachricht', aktuell === 'sonstiges');
    setzePflicht('dateien', aktuell === 'befund');
    /* Das Pflichtfeld des Anliegens steht direkt unter der Auswahl */
    const { nachricht, dateien: dateiFeld } = felder;
    if (aktuell === 'sonstiges') {
      if (nachricht.rahmen.nextElementSibling !== dateiFeld.rahmen) dateiFeld.rahmen.before(nachricht.rahmen);
    } else if (dateiFeld.rahmen.nextElementSibling !== nachricht.rahmen) {
      dateiFeld.rahmen.after(nachricht.rahmen);
    }
  }
  function waehle(wunsch: Anliegen): void {
    const radio = radios.find((kandidat) => kandidat.value === wunsch);
    if (!radio) return;
    radio.checked = true;
    zeigeFelder();
    aktualisiere('anliegen');
  }

  /* ---------- 3. Dateien ---------- */
  const kennung = (datei: File) => `${datei.name}|${datei.size}|${datei.lastModified}`;
  const summe = () => dateien.reduce((gesamt, datei) => gesamt + datei.size, 0);

  function dateiFehler(mitPflicht: boolean): string | undefined {
    if (dateien.length > MAX_DATEIEN) return MELDUNG.dateiAnzahl;
    if (dateien.some((datei) => !dateiTypOk(datei))) return MELDUNG.dateiTyp;
    if (dateien.some((datei) => datei.size > MAX_DATEI_BYTES)) return MELDUNG.dateiGroesse;
    if (dateien.some((datei) => datei.size === 0)) return MELDUNG.dateiLeer;
    if (summe() > MAX_GESAMT_BYTES) return MELDUNG.dateiGesamt;
    if (mitPflicht && anliegen() === 'befund' && dateien.length === 0) return MELDUNG.dateiFehlt;
    return undefined;
  }

  /** Auswahl im Datei-Feld mit der eigenen Liste abgleichen (für den Versand ohne fetch). */
  function gleicheFeldAb(): void {
    try {
      const transfer = new DataTransfer();
      dateien.forEach((datei) => transfer.items.add(datei));
      eingabe.dateien.files = transfer.files;
    } catch {
      /* Ältere Browser: Die eigene Liste gilt, sie wird beim Senden in die Formulardaten geschrieben. */
    }
  }

  /** Liste neu aufbauen. `fokus`: Index der Zeile, deren „Entfernen“-Knopf danach den Fokus erhält. */
  function zeichneDateien(fokus?: number): void {
    liste.textContent = '';
    dateien.forEach((datei, index) => {
      const zeile = vorlage('datei');
      const vermerk = dateiVermerk(datei, index);
      if (vermerk) zeile.classList.add('zu-gross');
      hole<HTMLElement>(zeile, '.dateiliste__name').textContent = datei.name;
      hole<HTMLElement>(zeile, '.dateiliste__groesse').textContent = vermerk
        ? `${groesse(datei.size)} – ${vermerk}`
        : groesse(datei.size);
      const weg = hole<HTMLButtonElement>(zeile, '.dateiliste__weg');
      weg.setAttribute('aria-label', `${datei.name} entfernen`);
      weg.addEventListener('click', () => {
        dateien = dateien.filter((_, i) => i !== index);
        delete vomServer.dateien;
        gleicheFeldAb();
        zeichneDateien(Math.min(index, dateien.length - 1));
      });
      liste.append(zeile);
    });

    const gesamt = summe();
    const zuViele = dateien.length > MAX_DATEIEN;
    const anzahl = zuViele
      ? `${dateien.length} Dateien ausgewählt – höchstens ${MAX_DATEIEN} sind möglich`
      : `${dateien.length} von höchstens ${MAX_DATEIEN} Dateien`;
    stand.textContent =
      dateien.length === 0 ? '' : `${anzahl} · zusammen ${groesse(gesamt)} von höchstens 20${NB}MB`;
    stand.hidden = dateien.length === 0;
    stand.classList.toggle('zu-viel', zuViele || gesamt > MAX_GESAMT_BYTES);

    /* Probleme mit den Dateien sofort zeigen; „mindestens eine Datei“ erst nach dem Absenden */
    setzeFehler('dateien', dateiFehler(versucht && hatFehler('dateien')));
    if (versucht) kuerzeMeldung({ ...vomServer, ...pruefe() });

    /* Nach dem Entfernen bleibt der Fokus in der Liste; ist sie leer, geht er zurück zur Datei-Auswahl */
    if (fokus === undefined) return;
    const naechster = liste.querySelectorAll<HTMLButtonElement>('.dateiliste__weg')[fokus];
    (naechster ?? eingabe.dateien).focus();
  }

  function nimmDateien(neu: File[]): void {
    for (const datei of neu) {
      if (!dateien.some((vorhanden) => kennung(vorhanden) === kennung(datei))) dateien.push(datei);
    }
    delete vomServer.dateien;
    gleicheFeldAb();
    zeichneDateien();
  }

  /* ---------- 4. Prüfung wie auf dem Server ---------- */
  function pruefe(): Fehler {
    const fehler: Fehler = {};
    const aktuell = anliegen();
    if (!aktuell) fehler.anliegen = MELDUNG.anliegen;
    if (aktuell === 'rezept' && !wert(eingabe.medikamente)) fehler.medikamente = MELDUNG.medikamente;
    if (aktuell === 'ueberweisung' && !wert(eingabe.fachrichtung)) fehler.fachrichtung = MELDUNG.fachrichtung;
    if (aktuell === 'sonstiges' && !wert(eingabe.nachricht)) fehler.nachricht = MELDUNG.nachricht;
    const datei = dateiFehler(true);
    if (datei) fehler.dateien = datei;
    if (!wert(eingabe.vorname)) fehler.vorname = MELDUNG.vorname;
    if (!wert(eingabe.nachname)) fehler.nachname = MELDUNG.nachname;
    const geburt = datumFehler(eingabe.geburtsdatum.value);
    if (geburt) fehler.geburtsdatum = geburt;
    const mail = wert(eingabe.email);
    if (mail && (!istMail(mail) || eingabe.email.validity.typeMismatch)) fehler.email = MELDUNG.email;
    if (!wert(eingabe.telefon) && !mail) fehler.telefon = MELDUNG.kontakt;
    if (!eingabe.datenschutz.checked) fehler.datenschutz = MELDUNG.datenschutz;
    return fehler;
  }

  /** Nach dem ersten Absenden: Meldungen verschwinden, sobald die Angabe stimmt – neue kommen erst beim nächsten Absenden. */
  function aktualisiere(geaendert?: string): void {
    if (!versucht) return;
    if (geaendert && istFeldName(geaendert)) delete vomServer[geaendert];
    const fehler: Fehler = { ...vomServer, ...pruefe() };
    for (const name of FELDER) {
      if (hatFehler(name)) setzeFehler(name, fehler[name]);
    }
    kuerzeMeldung(fehler);
  }

  /* ---------- 5. Absenden ---------- */
  function zeigeFortschritt(anteil: number): void {
    const prozent = Math.round(Math.min(1, Math.max(0, anteil)) * 100);
    balken.style.setProperty('--anteil', `${prozent}%`);
    balken.setAttribute('aria-valuenow', String(prozent));
    fortschrittZahl.textContent = balken.hidden ? '' : `${prozent}${NB}%`;
  }

  function setzeSendet(aktiv: boolean): void {
    sendet = aktiv;
    /* aria-disabled statt disabled: Der Knopf behält den Fokus, doppeltes Absenden verhindert `sendet`.
       aria-busy zeigt den Zustand „sendet“ (bausteine.css: drehender Ring, volle Farbe). */
    if (aktiv) {
      knopf.setAttribute('aria-disabled', 'true');
      knopf.setAttribute('aria-busy', 'true');
    } else {
      knopf.removeAttribute('aria-disabled');
      knopf.removeAttribute('aria-busy');
    }
    knopfWort.textContent = aktiv ? texte.sendet : knopfText;
    if (aktiv) form.setAttribute('aria-busy', 'true');
    else form.removeAttribute('aria-busy');
    fortschritt.hidden = !aktiv;
    balken.hidden = !(aktiv && dateien.length > 0);
    zeigeFortschritt(0);
    ansage.textContent = aktiv ? ANSAGE_SENDET : '';
  }

  function zeigeErfolg(): void {
    const kasten = vorlage('erfolg');
    const zusatz = kasten.querySelector<HTMLElement>('[data-vorschau]');
    if (zusatz) {
      zusatz.hidden = !VORSCHAU;
      if (VORSCHAU && zusatz.id) {
        kasten.setAttribute('aria-describedby', `${zusatz.id} ${kasten.getAttribute('aria-describedby') ?? ''}`.trim());
      }
    }
    kasten.querySelector<HTMLButtonElement>('[data-neue-anfrage]')?.addEventListener('click', () => neueAnfrage());
    ansage.textContent = '';
    ergebnis.replaceChildren(kasten);
    form.hidden = true;
    kasten.focus({ preventScroll: true });
    /* Im Dialog steht die Meldung oben (Einleitung und Notfall-Hinweis treten dort ab) */
    kasten.scrollIntoView({ block: imDialog ? 'nearest' : 'center' });
  }

  /** Formular wieder zeigen: Angaben zur Person bleiben, Anliegen und Dateien werden geleert.
      `fuehren` = Fokus auf die Auswahl und dorthin scrollen (Knopf „Weitere Anfrage senden“). */
  function neueAnfrage(fuehren = true): void {
    radios.forEach((radio) => {
      radio.checked = false;
    });
    [eingabe.medikamente, eingabe.fachrichtung, eingabe.nachricht].forEach((feld) => {
      feld.value = '';
    });
    eingabe.datenschutz.checked = false;
    dateien = [];
    versucht = false;
    vomServer = {};
    FELDER.forEach((name) => setzeFehler(name, undefined));
    versteckeMeldung();
    gleicheFeldAb();
    zeichneDateien();
    zeigeFelder();
    ergebnis.replaceChildren();
    form.hidden = false;
    if (!fuehren) return;
    radios[0].focus({ preventScroll: true });
    form.scrollIntoView({ block: 'start' });
  }

  function zeigeAlle(fehler: Fehler): void {
    FELDER.forEach((name) => setzeFehler(name, fehler[name]));
  }

  /** Senden mit XMLHttpRequest – nur so lässt sich der Fortschritt beim Hochladen anzeigen. */
  function uebertrage(daten: FormData): Promise<Antwort | null> {
    return new Promise((fertig) => {
      const anfrage = new XMLHttpRequest();
      anfrage.open('POST', form.action);
      anfrage.setRequestHeader('Accept', 'application/json');
      anfrage.upload.addEventListener('progress', (ereignis) => {
        if (ereignis.lengthComputable && ereignis.total > 0) zeigeFortschritt(ereignis.loaded / ereignis.total);
      });
      anfrage.addEventListener('load', () =>
        fertig(leseAntwort(anfrage.getResponseHeader('content-type') ?? '', anfrage.responseText)),
      );
      (['error', 'abort', 'timeout'] as const).forEach((art) => anfrage.addEventListener(art, () => fertig(null)));
      anfrage.send(daten);
    });
  }

  async function sende(): Promise<void> {
    const daten = new FormData(form);
    daten.delete('dateien[]');
    dateien.forEach((datei) => daten.append('dateien[]', datei, datei.name));

    let antwort: Antwort | null = null;
    try {
      antwort = await uebertrage(daten);
    } catch {
      antwort = null;
    }

    if (antwort?.ok) {
      zeigeFortschritt(1);
      zeigeErfolg();
      return;
    }
    /* Netzwerkfehler, keine JSON-Antwort oder Ablehnung ohne Begründung */
    if (!antwort || Object.keys(antwort.fehler).length === 0) {
      zeigeMeldung(texte.fehlerTitel, texte.fehlerText, {});
      return;
    }
    /* Der Server nennt Felder und/oder einen allgemeinen Grund */
    vomServer = {};
    const allgemein: string[] = [];
    for (const [schluessel, text] of Object.entries(antwort.fehler)) {
      if (istFeldName(schluessel)) vomServer[schluessel] = text;
      else allgemein.push(text);
    }
    zeigeAlle(vomServer);
    const mitFeldern = Object.keys(vomServer).length > 0;
    zeigeMeldung(
      mitFeldern ? texte.pruefen : texte.fehlerTitel,
      allgemein.join(' ') || (mitFeldern ? '' : texte.fehlerText),
      vomServer,
    );
  }

  /** Vorschau (localhost, GitHub Pages): Ablauf wie beim Senden, aber ohne Übertragung. */
  async function vorschau(): Promise<void> {
    if (dateien.length > 0) {
      for (let schritt = 1; schritt <= 12; schritt += 1) {
        await warte(110);
        zeigeFortschritt(schritt / 12);
      }
      await warte(250);
    } else {
      await warte(900);
    }
    zeigeErfolg();
  }

  /* ---------- Ereignisse ---------- */
  form.addEventListener('submit', (ereignis) => {
    ereignis.preventDefault();
    if (sendet) return;
    versucht = true;
    vomServer = {};

    const geburt = leseDatum(eingabe.geburtsdatum.value);
    if (geburt) eingabe.geburtsdatum.value = schreibeDatum(geburt);

    const fehler = pruefe();
    zeigeAlle(fehler);
    if (Object.keys(fehler).length > 0) {
      zeigeMeldung(texte.pruefen, '', fehler);
      return;
    }
    versteckeMeldung();
    setzeSendet(true);
    const ablauf = VORSCHAU ? vorschau() : sende();
    void ablauf.finally(() => setzeSendet(false));
  });

  const feldVon = (ereignis: Event) =>
    ereignis.target instanceof Element ? (ereignis.target.closest<HTMLElement>('[data-feld]')?.dataset.feld ?? '') : '';
  form.addEventListener('input', (ereignis) => aktualisiere(feldVon(ereignis)));
  form.addEventListener('change', (ereignis) => {
    if (ereignis.target instanceof HTMLInputElement && ereignis.target.name === 'anliegen') zeigeFelder();
    if (ereignis.target === eingabe.dateien) return;
    aktualisiere(feldVon(ereignis));
  });

  /* 2. Geburtsdatum */
  eingabe.geburtsdatum.addEventListener('input', (ereignis) => {
    const feld = eingabe.geburtsdatum;
    const art = ereignis instanceof InputEvent ? (ereignis.inputType ?? '') : '';
    if (art.startsWith('delete') || feld.selectionStart !== feld.value.length) return;
    const neu = maskiereDatum(feld.value);
    if (neu !== feld.value) feld.value = neu;
  });
  eingabe.geburtsdatum.addEventListener('blur', () => {
    const geburt = leseDatum(eingabe.geburtsdatum.value);
    if (geburt) eingabe.geburtsdatum.value = schreibeDatum(geburt);
  });

  /* Dateien wählen oder hineinziehen */
  eingabe.dateien.addEventListener('change', () => nimmDateien(Array.from(eingabe.dateien.files ?? [])));
  (['dragenter', 'dragover'] as const).forEach((art) =>
    zone.addEventListener(art, (ereignis) => {
      ereignis.preventDefault();
      zone.classList.add('zieht');
    }),
  );
  (['dragleave', 'dragend'] as const).forEach((art) => zone.addEventListener(art, () => zone.classList.remove('zieht')));
  zone.addEventListener('drop', (ereignis) => {
    ereignis.preventDefault();
    zone.classList.remove('zieht');
    nimmDateien(Array.from(ereignis.dataTransfer?.files ?? []));
  });

  if (!imDialog) {
    /* Vorauswahl: Verweise auf dieser Seite (a[data-anliegen]) und Links mit ?anliegen=… hierher –
       z. B. „Rezept“ in der Aktionsleiste, „Rezept anfragen“ im Menü … */
    document.querySelectorAll<HTMLAnchorElement>('a[data-anliegen], a[href*="anliegen="]').forEach((link) => {
      link.addEventListener('click', (ereignis) => {
        const ausLink = link.pathname === ort.pathname ? new URLSearchParams(link.search).get('anliegen') : null;
        const wunsch = link.dataset.anliegen ?? ausLink ?? '';
        if (!istAnliegen(wunsch)) return;
        waehle(wunsch);
        /* Anderer Suchteil: der Browser würde die Seite neu laden und Eingaben verwerfen – nur springen */
        if (ausLink && link.search !== ort.search) {
          ereignis.preventDefault();
          const ziel = link.hash ? document.getElementById(decodeURIComponent(link.hash.slice(1))) : null;
          if (link.hash) window.history.pushState(null, '', link.hash);
          requestAnimationFrame(() => ziel?.scrollIntoView({ block: 'start' }));
        }
      });
    });
    /* … und über die Adresse: /service/?anliegen=rezept#anfrage */
    const vorwahl = parameter.get('anliegen') ?? '';
    if (istAnliegen(vorwahl)) waehle(vorwahl);
  }

  form.dataset.bereit = '';
  zeigeFelder();
  if (eingabe.dateien.files?.length) nimmDateien(Array.from(eingabe.dateien.files));
  /* Stellt der Browser beim Zurückblättern Eingaben wieder her, passen die Felder danach wieder zur Auswahl */
  window.addEventListener('pageshow', zeigeFelder);

  const textfelder = [
    eingabe.medikamente,
    eingabe.fachrichtung,
    eingabe.nachricht,
    eingabe.vorname,
    eingabe.nachname,
    eingabe.geburtsdatum,
    eingabe.telefon,
    eingabe.email,
  ];
  return {
    wurzel,
    form,
    waehle,
    anliegen,
    sendet: () => sendet,
    istFertig: () => form.hidden === true,
    hatEingaben: () =>
      sendet ||
      (!form.hidden &&
        (textfelder.some((feld) => feld.value.trim() !== '') ||
          dateien.length > 0 ||
          eingabe.datenschutz.checked ||
          form.querySelector('input[name="versicherung"]:checked') !== null)),
    neu: () => neueAnfrage(false),
  };
}

/* ------------------------------------------------------------ alle Instanzen starten */
const instanzen = new WeakMap<Element, Anfrage>();

/** Steuerung der Formular-Instanz in `wurzel` (oder darin) – undefined, wenn das Skript sie nicht starten konnte. */
export function anfrageVon(wurzel: Element): Anfrage | undefined {
  const ziel = wurzel.matches('[data-anfrage-wurzel]') ? wurzel : wurzel.querySelector('[data-anfrage-wurzel]');
  return ziel ? instanzen.get(ziel) : undefined;
}

document.querySelectorAll<HTMLElement>('[data-anfrage-wurzel]').forEach((wurzel) => {
  if (instanzen.has(wurzel)) return;
  try {
    instanzen.set(wurzel, starte(wurzel));
  } catch (fehler) {
    /* Das Formular funktioniert dann wie ohne Skript: normaler POST, alle Felder sichtbar. */
    console.error(fehler);
  }
});
