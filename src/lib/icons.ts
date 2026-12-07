/**
 * Eigener kleiner Satz Linien-Icons (24 × 24, Strichstärke 1,6, runde Enden).
 * Verwendung über den Baustein <Icon name="telefon" />.
 */
export const ICONS = {
  telefon:
    '<path d="M6.6 3.5h2.6l1.4 4-1.9 1.4a11 11 0 0 0 6.4 6.4l1.4-1.9 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/>',
  kalender:
    '<path d="M6 6h12a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V7.5A1.5 1.5 0 0 1 6 6ZM4.5 10.5h15M8.5 4v3.5M15.5 4v3.5"/>',
  rezept:
    '<rect x="3" y="8.25" width="18" height="7.5" rx="3.75" transform="rotate(-45 12 12)"/><path d="m9.3 9.3 5.4 5.4"/>',
  dokument:
    '<path d="M7 3.5h7L18.5 8v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5ZM14 3.5V8h4.5M8.5 12.5h7M8.5 16h5"/>',
  upload:
    '<path d="M12 15.5v-11M7.5 8.5 12 4l4.5 4.5M4.5 14.5V18A1.5 1.5 0 0 0 6 19.5h12a1.5 1.5 0 0 0 1.5-1.5v-3.5"/>',
  uhr: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  ort: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>',
  pfeil: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  'pfeil-links': '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
  'pfeil-unten': '<path d="M12 4.5v15M6 13.5l6 6 6-6"/>',
  'pfeil-oben': '<path d="M12 19.5v-15M6 10.5l6-6 6 6"/>',
  winkel: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5.5v13M5.5 12h13"/>',
  minus: '<path d="M5.5 12h13"/>',
  mail: '<path d="M5 6.5h14A1.5 1.5 0 0 1 20.5 8v8.5A1.5 1.5 0 0 1 19 18H5a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 5 6.5ZM4 7.5l8 6 8-6"/>',
  kopieren:
    '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  extern:
    '<path d="M13.5 5H19v5.5M19 5l-8 8M17 14v3.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 17.5v-9A1.5 1.5 0 0 1 6.5 7H10"/>',
  warnung: '<path d="M12 4.5 20.5 19h-17L12 4.5ZM12 10v4.5M12 16.9v.1"/>',
  haken: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  auto: '<path d="M4.5 16.5v-3.2a2 2 0 0 1 .6-1.4l.9-.9 1.3-3.7A2 2 0 0 1 9.2 6h5.6a2 2 0 0 1 1.9 1.3L18 11l.9.9a2 2 0 0 1 .6 1.4v3.2ZM6 11h12M6.5 16.5v2M17.5 16.5v2M7.9 13.8v.1M16.1 13.8v.1"/>',
  parken: '<rect x="4.5" y="4.5" width="15" height="15" rx="3.5"/><path d="M10 16V8h2.6a2.4 2.4 0 0 1 0 4.8H10"/>',
  bus: '<rect x="5.5" y="4.5" width="13" height="13" rx="2.5"/><path d="M5.5 12.5h13M8 17.5v2M16 17.5v2M8.8 15v.1M15.2 15v.1M9.5 7.5h5"/>',
  rollstuhl:
    '<circle cx="10.2" cy="4.9" r="1.5"/><path d="M10.2 8.3v5.2h4.6l2.4 4.7M10.2 10.8h3.4M8.3 11.9a4.9 4.9 0 1 0 6.4 6.2"/>',
  menue: '<path d="M4.5 8.5h15M4.5 15.5h15"/>',
  schliessen: '<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.9v.1"/>',
  frage: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.6a2.4 2.4 0 1 1 3.6 2.1c-.8.5-1.3 1-1.3 2M12 16.4v.1"/>',
  fax: '<path d="M7.5 8.5v-4h9v4M7.5 16h-3v-6A1.5 1.5 0 0 1 6 8.5h12a1.5 1.5 0 0 1 1.5 1.5v6h-3M7.5 13.5h9v6h-9z"/>',
  euro: '<path d="M17.5 7.2A6.2 6.2 0 0 0 8 12a6.2 6.2 0 0 0 9.5 4.8M5.5 10.5h7M5.5 13.5h7"/>',
  person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5"/>',
  route:
    '<circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="6.5" r="2"/><path d="M8.5 17.5H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.5"/>',
  herz: '<path d="M12 19.5S4.5 15 4.5 9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.5 1.6c0 5.4-7.5 9.9-7.5 9.9Z"/>',
  lupe: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  schild: '<path d="m12 3.5 7 2.5v5.5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6l7-2.5ZM9 12l2.2 2.2L15 10.4"/>',
  kamera:
    '<path d="M8.5 7 10 4.5h4L15.5 7H18a1.5 1.5 0 0 1 1.5 1.5V17a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 17V8.5A1.5 1.5 0 0 1 6 7Z"/><circle cx="12" cy="12.5" r="3"/>',
  schloss: '<rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  papierkorb: '<path d="M5 7.5h14M9.5 7.5v-2h5v2M7 7.5l.8 11a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4l.8-11"/>',
  /** Startseite / Haus */
  haus: '<path d="M4 11 12 4.5l8 6.5M6.5 9.2V18a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5V9.2M10 19.5v-4.8a2 2 0 0 1 4 0v4.8"/>',
} as const;

export type IconName = keyof typeof ICONS;
