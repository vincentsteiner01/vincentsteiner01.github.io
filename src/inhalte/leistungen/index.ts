/**
 * Alle sechs Leistungsbereiche in der Reihenfolge der Website.
 */
import type { Leistungsbereich, LeistungenUebersicht } from '../typen';
import { vorsorge } from './vorsorge.ts';
import { diagnostik } from './diagnostik.ts';
import { behandlung } from './behandlung.ts';
import { impfungenReise } from './impfungen-reise.ts';
import { eignungAtteste } from './eignung-atteste.ts';
import { akut } from './akut.ts';

export const leistungsbereiche: Leistungsbereich[] = [vorsorge, diagnostik, behandlung, impfungenReise, eignungAtteste, akut];

export { vorsorge, diagnostik, behandlung, impfungenReise, eignungAtteste, akut };

/** Kopf und SEO der Übersicht /leistungen/. Untertitel = Praxismotto (wie praxis.leitsatz). */
export const leistungenUebersicht: LeistungenUebersicht = {
  kopf: {
    dachzeile: 'Leistungen im Überblick',
    titel: 'Unsere Leistungen',
    untertitel: 'Ihre Begleitung für Gesundheit und Wohlbefinden',
    /* SEO/GEO 25.11.2026: Praxisart und Ort im ersten Satz – und kein wörtliches Doppel mehr zum Leistungsabschnitt der Startseite */
    text: 'In unserer internistischen Hausarztpraxis in Hamburg-Fuhlsbüttel reicht das Angebot von der Vorsorge über die Diagnostik bis zur Hilfe bei akuten Beschwerden. In sechs Bereichen sehen Sie, womit Sie zu uns kommen können.',
  },
  seo: {
    title: 'Hausärztliche Leistungen in Hamburg-Fuhlsbüttel',
    description:
      'Vorsorge, Diagnostik, Behandlung, Impfungen, Atteste und Hilfe bei akuten Beschwerden: die Leistungen unserer Hausarztpraxis in Hamburg-Fuhlsbüttel.',
  },
};
