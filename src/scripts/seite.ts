/**
 * Kleines Seiten-Skript (Vanilla, wird vom Layout Basis eingebunden).
 * Alles hier ist Zugabe – die Inhalte sind ohne JavaScript vollständig da.
 *
 *   1. Kopfzeile: feine Linie, sobald gescrollt wird
 *   2. Menü (solange der Menü-Knopf sichtbar ist): öffnen/schließen mit Fokusführung
 *   3. „Heute“-Anzeige der Sprechzeiten        [data-heute], [data-zeiten], [data-zu-bis]
 *   4. Adresse kopieren                         [data-kopieren]
 *   5. Dateiliste zur Datei-Auswahl             input[type=file][data-dateiliste]
 *   6. Sanftes Einblenden beim Scrollen         [data-einblenden]
 *   7. Prüf-Markierung: Aufklapptext bleibt im Bild, Escape schließt   [data-pruefen]
 *   8. Akkordeon: Frage per #anker öffnen, beim Drucken alle offen     [data-akkordeon]
 *   9. Sprungmarken: aktiven Abschnitt markieren, Wisch-Hinweis         [data-sprungmarken]
 *  10. Überschriften: Trennung nur für Wörter, die nicht in die Zeile passen   (.trennbar, .trennt)
 *  11. Mobile Aktionsleiste weicht markierten Bereichen                      [data-leiste-weicht]
 *  12. Kopieren ohne unsichtbare Umbruchhilfen (U+2060, U+00AD)
 */

const wurzel = document.documentElement;

/* ------------------------------------------------------------------ 1 */
const kopf = document.querySelector<HTMLElement>('[data-kopfzeile]');
if (kopf) {
  const pruefe = () => kopf.classList.toggle('ist-gescrollt', window.scrollY > 12);
  pruefe();
  window.addEventListener('scroll', pruefe, { passive: true });
}

/* ------------------------------------------------------------------ 2 */
const menueKnopf = document.querySelector<HTMLButtonElement>('[data-menue-knopf]');
const menue = document.querySelector<HTMLElement>('[data-menue]');
if (menueKnopf && menue) {
  const wort = menueKnopf.querySelector<HTMLElement>('[data-menue-wort]');
  const rest = () => document.querySelectorAll<HTMLElement>('main, footer, [data-aktionsleiste]');
  const setze = (offen: boolean, fokus = true) => {
    if (offen) wurzel.style.setProperty('--menue-oben', `${Math.max(0, kopf?.getBoundingClientRect().bottom ?? 0)}px`);
    menue.hidden = !offen;
    menueKnopf.setAttribute('aria-expanded', String(offen));
    if (wort) wort.textContent = offen ? 'Schließen' : 'Menü';
    wurzel.classList.toggle('menue-offen', offen);
    rest().forEach((el) => {
      el.inert = offen;
    });
    if (!fokus) return;
    if (offen) menue.querySelector<HTMLElement>('a, button')?.focus();
    else menueKnopf.focus();
  };
  /* hidden kann laut DOM-Typen auch "until-found" sein – alles außer false heißt: Menü ist zu */
  menueKnopf.addEventListener('click', () => setze(menue.hidden !== false));
  menue.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setze(false, false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menue.hidden) setze(false);
  });
  /* Wird die Kopfzeile breit genug für die volle Navigation, verschwindet der Menü-Knopf – dann auch das Menü schließen */
  window.addEventListener('resize', () => {
    if (!menue.hidden && menueKnopf.offsetParent === null) setze(false, false);
  });
}

/* ------------------------------------------------------------------ 3 */
interface HeuteDaten {
  tage: Record<string, [string, string][]>;
  zu: [string, string, string, string][];
  zusatz: string;
  bereitschaft: string;
}
const TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const NB = '\u00a0';

/** Datum und Uhrzeit in Hamburg – unabhängig davon, wo das Gerät steht. */
function jetztInHamburg() {
  const teile = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const t = Object.fromEntries(teile.map((p) => [p.type, p.value]));
  const datum = `${t.year}-${t.month}-${t.day}`;
  return { datum, minuten: Number(t.hour) * 60 + Number(t.minute) };
}
const alsDatum = (iso: string) => new Date(`${iso}T12:00:00Z`);
const plusTage = (iso: string, n: number) => {
  const d = alsDatum(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const wochentag = (iso: string) => alsDatum(iso).getUTCDay();
const inMinuten = (zeit: string) => {
  const [h, m] = zeit.split(':').map(Number);
  return h * 60 + m;
};
const spanne = (b: [string, string]) => `${b[0]}–${b[1]}${NB}Uhr`;

function heuteAnzeige(brett: HTMLElement) {
  let daten: HeuteDaten;
  try {
    daten = JSON.parse(brett.dataset.heute || '');
  } catch {
    return;
  }
  const { datum, minuten } = jetztInHamburg();
  const schliessung = (iso: string) => daten.zu.find(([von, bis]) => iso >= von && iso <= bis);
  const bloecke = (iso: string) => (schliessung(iso) ? [] : (daten.tage[String(wochentag(iso))] ?? []));

  /* nächster Tag mit Sprechzeit (höchstens fünf Wochen voraus) */
  const naechster = () => {
    for (let n = 1; n <= 35; n++) {
      const iso = plusTage(datum, n);
      const b = bloecke(iso);
      if (!b.length) continue;
      const name = TAGE[wochentag(iso)];
      const [, monat, tag] = iso.split('-').map(Number);
      const wann = n === 1 ? 'morgen' : n < 7 ? `am ${name}` : `am ${name}, ${tag}.${NB}${monat}.`;
      return `${wann} ab ${b[0][0]}${NB}Uhr`;
    }
    return '';
  };

  const etikett = brett.querySelector<HTMLElement>('[data-heute-etikett]');
  const titel = brett.querySelector<HTMLElement>('[data-heute-tag]');
  const zeiten = brett.querySelector<HTMLElement>('[data-heute-zeiten]');
  const zusatz = brett.querySelector<HTMLElement>('[data-heute-zusatz]');
  if (!titel || !zeiten || !zusatz) return;

  const heute = bloecke(datum);
  const tagName = TAGE[wochentag(datum)];
  if (etikett) etikett.textContent = 'Heute';
  zeiten.textContent = '';

  if (heute.length) {
    titel.textContent = `Heute, ${tagName}`;
    /* Hülle + Reihe: der Trennpunkt vor der ersten Spanne jeder Zeile wird abgeschnitten */
    const huelle = Object.assign(document.createElement('span'), { className: 'spannen' });
    const reihe = Object.assign(document.createElement('span'), { className: 'spannen__reihe' });
    heute.forEach((b) => {
      reihe.append(Object.assign(document.createElement('span'), { className: 'zeit', textContent: spanne(b) }), ' ');
    });
    huelle.append(reihe);
    zeiten.append(huelle);
    const ende = inMinuten(heute[heute.length - 1][1]);
    const wieder = naechster();
    zusatz.textContent =
      minuten >= ende && wieder ? `Die Sprechzeit für heute ist beendet. Wir sind ${wieder} wieder für Sie da.` : daten.zusatz;
    document.querySelectorAll(`[data-zeiten] [data-wochentag="${wochentag(datum)}"]`).forEach((zeile) => {
      zeile.classList.add('ist-heute');
    });
  } else {
    const zu = schliessung(datum);
    const wieder = naechster();
    titel.textContent = 'Heute geschlossen';
    zeiten.textContent = wieder ? `Wieder für Sie da: ${wieder}` : tagName;
    const grund = zu ? `Praxis geschlossen: ${zu[2]}. ${zu[3] ? `${zu[3]} ` : ''}` : '';
    zusatz.textContent = `${grund}Dringend, aber nicht lebensbedrohlich? Ärztlicher Bereitschaftsdienst ${daten.bereitschaft.replace(/ /g, NB)}.`;
  }
}
document.querySelectorAll<HTMLElement>('[data-heute]').forEach(heuteAnzeige);

/* Heutigen Tag in jeder Sprechzeiten-Tabelle markieren – auch ohne „Heute“-Brett auf der Seite.
   [data-zeiten] trägt { tage: { Wochentag: Anzahl Blöcke }, zu: [[von, bis]] } (zeitenDaten()). */
{
  const { datum } = jetztInHamburg();
  document.querySelectorAll<HTMLElement>('[data-zeiten]').forEach((tabelle) => {
    let daten: { tage: Record<string, number>; zu: [string, string][] } | null = null;
    try {
      daten = tabelle.dataset.zeiten ? JSON.parse(tabelle.dataset.zeiten) : null;
    } catch {
      daten = null;
    }
    if (!daten) return;
    const zu = daten.zu.some(([von, bis]) => datum >= von && datum <= bis);
    const tag = wochentag(datum);
    if (zu || !daten.tage[String(tag)]) return;
    tabelle.querySelectorAll(`[data-wochentag="${tag}"]`).forEach((zeile) => zeile.classList.add('ist-heute'));
  });
  /* abgelaufene Schließzeiten ausblenden (beim Bauen fallen sie ohnehin weg) */
  document.querySelectorAll<HTMLElement>('[data-zu-bis]').forEach((eintrag) => {
    if ((eintrag.dataset.zuBis ?? '') < datum) eintrag.hidden = true;
  });
  document.querySelectorAll<HTMLElement>('.zeiten__zu').forEach((block) => {
    if (block.querySelector('[data-zu-bis]') && !block.querySelector('[data-zu-bis]:not([hidden])')) block.hidden = true;
  });
}

/* ------------------------------------------------------------------ 4 */
document.querySelectorAll<HTMLButtonElement>('[data-kopieren]').forEach((knopf) => {
  const wort = knopf.querySelector<HTMLElement>('[data-kopieren-wort]') ?? knopf.querySelector<HTMLElement>('span') ?? knopf;
  const vorher = wort.textContent;
  knopf.addEventListener('click', async () => {
    const text = knopf.dataset.kopieren || '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const feld = Object.assign(document.createElement('textarea'), { value: text });
      feld.style.cssText = 'position:fixed;opacity:0';
      document.body.append(feld);
      feld.select();
      document.execCommand('copy');
      feld.remove();
    }
    wort.textContent = knopf.dataset.kopiert || 'Adresse kopiert';
    knopf.classList.add('ist-kopiert');
    window.setTimeout(() => {
      wort.textContent = vorher;
      knopf.classList.remove('ist-kopiert');
    }, 2400);
  });
});

/* ------------------------------------------------------------------ 5 */
const groesse = (bytes: number) =>
  bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1).replace('.', ',')}${NB}MB` : `${Math.max(1, Math.round(bytes / 1024))}${NB}KB`;

document.querySelectorAll<HTMLInputElement>('input[type="file"][data-dateiliste]').forEach((feld) => {
  const liste = document.getElementById(feld.dataset.dateiliste || '');
  if (!liste) return;
  const maxMb = Number(feld.dataset.maxMb || 0);
  const zeichne = () => {
    liste.textContent = '';
    Array.from(feld.files ?? []).forEach((datei, index) => {
      const li = document.createElement('li');
      const zuGross = maxMb > 0 && datei.size > maxMb * 1048576;
      if (zuGross) li.className = 'zu-gross';
      li.innerHTML =
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7L18.5 8v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5ZM14 3.5V8h4.5"/></svg>' +
        '<span class="dateiliste__name"></span><span class="dateiliste__groesse"></span>' +
        '<button type="button" class="dateiliste__weg"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/></svg></button>';
      li.querySelector('.dateiliste__name')!.textContent = datei.name;
      li.querySelector('.dateiliste__groesse')!.textContent = zuGross ? `${groesse(datei.size)} – zu groß` : groesse(datei.size);
      const weg = li.querySelector<HTMLButtonElement>('.dateiliste__weg')!;
      weg.setAttribute('aria-label', `${datei.name} entfernen`);
      weg.addEventListener('click', () => {
        const rest = new DataTransfer();
        Array.from(feld.files ?? []).forEach((d, i) => {
          if (i !== index) rest.items.add(d);
        });
        feld.files = rest.files;
        feld.dispatchEvent(new Event('change', { bubbles: true }));
      });
      liste.append(li);
    });
  };
  feld.addEventListener('change', zeichne);
});

/* ------------------------------------------------------------------ 6 */
const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const kandidaten = document.querySelectorAll<HTMLElement>('[data-einblenden]');
if (!ruhig && kandidaten.length && 'IntersectionObserver' in window) {
  const beobachter = new IntersectionObserver(
    (eintraege) => {
      eintraege.forEach((eintrag) => {
        if (!eintrag.isIntersecting) return;
        const el = eintrag.target as HTMLElement;
        el.classList.add('kommt');
        el.classList.remove('wartet');
        beobachter.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -5% 0px', threshold: 0.05 },
  );
  kandidaten.forEach((el) => {
    /* Nur was beim Laden noch unterhalb des Bildschirms liegt, wird eingeblendet –
       so flackert nichts und ohne Skript bleibt alles sichtbar. */
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
      el.classList.add('wartet');
      beobachter.observe(el);
    }
  });
}

/* ------------------------------------------------------------------ 7 */
/* Der Aufklapptext öffnet unter der Pille; ragt er seitlich hinaus, wird er verschoben,
   ist unten kein Platz, öffnet er nach oben. Escape schließt ihn. */
const RAND = 16;
document.querySelectorAll<HTMLElement>('[data-pruefen]').forEach((marke) => {
  if (marke.classList.contains('pruefen--offen')) return;
  const text = marke.querySelector<HTMLElement>('.pruefen__text');
  if (!text) return;
  const richte = () => {
    marke.classList.remove('pruefen--zu');
    text.style.removeProperty('--pruefen-x');
    marke.classList.remove('pruefen--oben');
    requestAnimationFrame(() => {
      if (getComputedStyle(text).position === 'fixed') return; /* schmal: feste Notiz am unteren Rand */
      let box = text.getBoundingClientRect();
      if (!box.width) return;
      const pille = marke.getBoundingClientRect();
      /* nach oben nur, wenn der Text dort ganz unter die klebende Kopfzeile passt */
      const kopfUnten = Math.max(0, kopf?.getBoundingClientRect().bottom ?? 0);
      if (box.bottom > window.innerHeight - RAND && pille.top - kopfUnten - RAND > box.height) {
        marke.classList.add('pruefen--oben');
        box = text.getBoundingClientRect();
      }
      const breite = document.documentElement.clientWidth;
      let x = 0;
      if (box.right > breite - RAND) x = breite - RAND - box.right;
      if (box.left + x < RAND) x = RAND - box.left;
      if (x) text.style.setProperty('--pruefen-x', `${Math.round(x)}px`);
    });
  };
  marke.addEventListener('pointerenter', richte);
  marke.addEventListener('focusin', richte);
  marke.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    marke.classList.add('pruefen--zu');
    marke.blur();
  });
  marke.addEventListener('pointerleave', () => marke.classList.remove('pruefen--zu'));
});

/* ------------------------------------------------------------------ 8 */
/* Frage öffnen, wenn die Adresse auf sie zeigt (#frage-…) – beim Laden und bei Klicks auf Sprunglinks */
const oeffneZiel = (hash: string, scrollen: boolean) => {
  if (!hash || hash.length < 2) return;
  let ziel: HTMLElement | null = null;
  try {
    ziel = document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return;
  }
  const details = ziel?.closest<HTMLDetailsElement>('[data-akkordeon] details');
  if (!ziel || !details) return;
  if (!details.open) details.open = true;
  if (scrollen) requestAnimationFrame(() => ziel?.scrollIntoView({ block: 'start' }));
};
oeffneZiel(location.hash, true);
window.addEventListener('hashchange', () => oeffneZiel(location.hash, false));
document.addEventListener('click', (e) => {
  const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (link && link.pathname === location.pathname && link.hash === location.hash) oeffneZiel(link.hash, true);
});
/* Drucken: alle Antworten offen, danach wieder wie vorher */
let vorDemDruck: HTMLDetailsElement[] = [];
window.addEventListener('beforeprint', () => {
  vorDemDruck = [...document.querySelectorAll<HTMLDetailsElement>('[data-akkordeon] details:not([open])')];
  vorDemDruck.forEach((d) => {
    d.removeAttribute('name');
    d.open = true;
  });
});
window.addEventListener('afterprint', () => {
  vorDemDruck.forEach((d) => {
    d.open = false;
  });
});

/* ------------------------------------------------------------------ 9 */
/* Sprungmarken: Link des Abschnitts, der gerade gelesen wird, trägt aria-current="location".
   Ein Abschnitt gilt als aktiv, solange er das obere Drittel unter der Kopfzeile berührt. */
document.querySelectorAll<HTMLElement>('[data-sprungmarken]').forEach((leiste) => {
  const links = [...leiste.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const paare = links
    .map((link) => {
      let ziel: HTMLElement | null = null;
      try {
        ziel = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      } catch {
        ziel = null;
      }
      return { link, ziel };
    })
    .filter((p): p is { link: HTMLAnchorElement; ziel: HTMLElement } => p.ziel !== null);
  const liste = leiste.querySelector<HTMLElement>('ul, ol');

  if (paare.length && 'IntersectionObserver' in window) {
    const oben = (parseFloat(getComputedStyle(wurzel).scrollPaddingTop) || 0) + 8;
    const sichtbar = new Set<Element>();
    let aktiv: HTMLAnchorElement | null = null;
    /* Stehen zwei Ziele gleichzeitig im Bild (z. B. zwei Spalten nebeneinander), gewinnt das aus der
       Adresse (#…) bzw. das zuletzt angeklickte – sonst das erste in der Reihenfolge der Seite. */
    let bevorzugt: Element | null = null;
    const ausAdresse = () => {
      const p = paare.find(({ link }) => link.hash === location.hash);
      if (p) bevorzugt = p.ziel;
    };
    ausAdresse();
    window.addEventListener('hashchange', () => {
      ausAdresse();
      setze();
    });
    paare.forEach(({ link, ziel }) =>
      link.addEventListener('click', () => {
        bevorzugt = ziel;
      }),
    );
    const setze = () => {
      const treffer =
        (bevorzugt && sichtbar.has(bevorzugt) ? paare.find((p) => p.ziel === bevorzugt) : undefined) ??
        paare.find((p) => sichtbar.has(p.ziel));
      const neu = treffer ? treffer.link : window.scrollY < 40 ? null : aktiv;
      if (neu === aktiv) return;
      aktiv = neu;
      paare.forEach(({ link }) => {
        if (link === aktiv) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      /* in der waagerecht scrollbaren Leiste den aktiven Punkt ins Bild holen */
      if (aktiv && liste && liste.scrollWidth > liste.clientWidth) {
        const a = aktiv.getBoundingClientRect();
        const l = liste.getBoundingClientRect();
        if (a.left < l.left || a.right > l.right) liste.scrollBy({ left: a.left - l.left - 24, behavior: 'smooth' });
      }
    };
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        eintraege.forEach((e) => (e.isIntersecting ? sichtbar.add(e.target) : sichtbar.delete(e.target)));
        setze();
      },
      { rootMargin: `-${Math.round(oben)}px 0px -62% 0px` },
    );
    paare.forEach(({ ziel }) => beobachter.observe(ziel));
  }

  /* waagerecht scrollbare Leiste: Hinweis-Verlauf am Rand, solange es weitergeht */
  if (liste) {
    const pruefe = () => {
      const mehr = liste.scrollWidth - liste.clientWidth;
      leiste.toggleAttribute('data-mehr-rechts', mehr > 2 && liste.scrollLeft < mehr - 2);
      leiste.toggleAttribute('data-mehr-links', mehr > 2 && liste.scrollLeft > 2);
    };
    pruefe();
    liste.addEventListener('scroll', pruefe, { passive: true });
    window.addEventListener('resize', pruefe);
  }
});

/* ------------------------------------------------------------------ 10 */
/* Überschriften trennen nicht automatisch (basis.css). Zwei Stufen, jeweils nur wo nötig:
   1. Weiche Trennstellen (titelText) gelten mit Skript erst, wenn ein Wort ohne sie nicht in die
      Zeile passt (Klasse „trennbar“) – sonst nutzt text-wrap: balance sie auch auf breiten
      Bildschirmen ohne Not („Vorsorge-/untersuchungen“).
   2. Passt ein Wortteil auch dann nicht, darf der Browser diese eine Überschrift selbst trennen
      (Klasse „trennt“) – statt das Wort an beliebiger Stelle umzubrechen.
   Gemessen wird gebündelt: erst alle Klassen zurücksetzen, dann lesen, dann setzen. */
const UEBERSCHRIFTEN = 'h1, h2, h3, h4, .titel-display, .titel-1, .titel-2, .titel-3, .titel-4, .akkordeon__frage';
const WORT_GANZ = /[^\s\u00a0/-]{5,}/g; /* ganzes Wort samt weicher Trennstellen */
const WORT_TEIL = /[^\s\u00a0\u00ad\u2060/-]{5,}/g; /* Wortteil zwischen zwei Trennstellen */
const zuLang = (el: HTMLElement, muster: RegExp) => {
  const box = el.getBoundingClientRect();
  if (box.width < 2 || el.closest('.nur-vorlesen')) return false;
  /* rechte Kante: die eigene, die Inhaltskante des Elternelements oder der Bildschirmrand – je nachdem, was zuerst kommt */
  const eltern = el.parentElement;
  const innenRechts = eltern
    ? eltern.getBoundingClientRect().right - (parseFloat(getComputedStyle(eltern).paddingRight) || 0)
    : Infinity;
  const rechts = Math.min(box.right, innenRechts, document.documentElement.clientWidth) + 1;
  if (box.right > rechts) return true;
  const schmal = parseFloat(getComputedStyle(el).fontSize) * 0.5;
  const laeufer = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let knoten = laeufer.nextNode() as Text | null; knoten; knoten = laeufer.nextNode() as Text | null) {
    if (knoten.parentElement?.closest('.pruefen__text, .nur-vorlesen')) continue;
    muster.lastIndex = 0;
    for (let m = muster.exec(knoten.data); m; m = muster.exec(knoten.data)) {
      const bereich = document.createRange();
      bereich.setStart(knoten, m.index);
      bereich.setEnd(knoten, m.index + m[0].length);
      let teile = [...bereich.getClientRects()].filter((r) => r.width > 0.5);
      /* Der Trennstrich einer genutzten weichen Trennstelle erscheint als schmales erstes Stück des
         folgenden Wortteils – nur dieses Stück übergehen. Ein schmaler Rest am Ende („Krankenhau-s“)
         zählt dagegen: Er ist ein echter Umbruch mitten im Wort. */
      if (teile.length > 1 && teile[0].width <= schmal && knoten.data[m.index - 1] === '\u00ad') teile = teile.slice(1);
      if (teile.length > 1 && Math.abs(teile[0].top - teile[teile.length - 1].top) > 2) return true;
      if (teile.some((r) => r.right > rechts)) return true;
    }
  }
  return false;
};
const pruefeTrennung = () => {
  const alle = [...document.querySelectorAll<HTMLElement>(UEBERSCHRIFTEN)];
  alle.forEach((el) => el.classList.remove('trennt', 'trennbar'));
  const sichtbar = alle.filter((el) => el.offsetParent !== null);
  /* 1. ohne weiche Trennstellen messen */
  sichtbar
    .filter((el) => el.textContent?.includes('\u00ad') && zuLang(el, WORT_GANZ))
    .forEach((el) => el.classList.add('trennbar'));
  /* 2. mit den freigegebenen Trennstellen messen */
  sichtbar.filter((el) => zuLang(el, WORT_TEIL)).forEach((el) => el.classList.add('trennt'));
};
let trennZeit = 0;
const planeTrennung = (verzoegerung: number) => {
  window.clearTimeout(trennZeit);
  trennZeit = window.setTimeout(() => requestAnimationFrame(pruefeTrennung), verzoegerung);
};
document.fonts.ready.then(pruefeTrennung);
window.addEventListener('resize', () => planeTrennung(200));
/* Inhalte in Akkordeons werden erst beim Aufklappen sichtbar */
document.addEventListener('toggle', () => planeTrennung(50), true);

/* ------------------------------------------------------------------ 11 */
/* Mobile Aktionsleiste (unter 600 px): Sie gleitet weg, solange ein Bereich mit [data-leiste-weicht]
   im Bild ist – z. B. das Anfrageformular, damit sie weder Felder noch den Absenden-Knopf verdeckt.
   Ohne Skript bleibt sie auf solchen Seiten ganz aus (Aktionsleiste.astro). */
const leisteWeicht = document.querySelectorAll<HTMLElement>('[data-leiste-weicht]');
if (leisteWeicht.length && document.querySelector('[data-aktionsleiste]') && 'IntersectionObserver' in window) {
  const imBild = new Set<Element>();
  const beobachter = new IntersectionObserver((eintraege) => {
    eintraege.forEach((e) => (e.isIntersecting ? imBild.add(e.target) : imBild.delete(e.target)));
    wurzel.classList.toggle('leiste-weg', imBild.size > 0);
  });
  leisteWeicht.forEach((bereich) => beobachter.observe(bereich));
}

/* ------------------------------------------------------------------ 12 */
/* Kopieren: Die unsichtbaren Umbruchhilfen (Wortverbinder U+2060, weiches Trennzeichen U+00AD) gehören
   nicht in die Zwischenablage – sonst wäre z. B. eine kopierte E-Mail-Adresse ungültig. */
const UNSICHTBAR = /[\u00ad\u2060]/g;
document.addEventListener('copy', (e) => {
  const auswahl = window.getSelection();
  if (!auswahl || auswahl.isCollapsed || !e.clipboardData) return;
  const text = auswahl.toString();
  if (!UNSICHTBAR.test(text)) return;
  UNSICHTBAR.lastIndex = 0;
  const huelle = document.createElement('div');
  for (let i = 0; i < auswahl.rangeCount; i++) huelle.append(auswahl.getRangeAt(i).cloneContents());
  e.clipboardData.setData('text/plain', text.replace(UNSICHTBAR, ''));
  e.clipboardData.setData('text/html', huelle.innerHTML.replace(UNSICHTBAR, '').replace(/&shy;/g, ''));
  e.preventDefault();
});

window.addEventListener('load', () => {
  window.setTimeout(() => wurzel.classList.add('sanft'), 400);
});
