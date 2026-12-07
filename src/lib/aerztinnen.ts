/**
 * Sätze über die Ärztinnen für Fließtexte (/praxis/, /faq/, /leistungen/behandlung/).
 * Namen, Zusatzbezeichnungen und Sprachen kommen immer aus src/data/praxis.ts (aerztinnen), nie abgetippt.
 */
import { aerztinnen } from '../data/praxis';
import type { Aerztin } from '../data/praxis';
import { aufzaehlung } from './zeiten';

/** „Dr. med.“ im Fließtext mit geschütztem Leerzeichen (wie auf den Ärztinnen-Karten) */
export const nameImText = (name: string) => name.replace(/Dr\.\s*med\./, 'Dr. med.');

/**
 * Ordnet eine Zusatzbezeichnung der Ärztin zu, die sie führt (recherche/recht.md, „Qualifikationen“):
 * „Dr. med. … führt die ärztliche Zusatzbezeichnung Naturheilverfahren.“ – `ersatz`, wenn sie niemand führt.
 */
export function zusatzSatz(zusatz: string, ersatz = ''): string {
  const namen = aerztinnen.filter((a) => a.zusatz.includes(zusatz)).map((a) => nameImText(a.name));
  if (!namen.length) return ersatz;
  return `${aufzaehlung(namen)} ${namen.length > 1 ? 'führen' : 'führt'} die ärztliche Zusatzbezeichnung ${zusatz}.`;
}

/**
 * Ein Satz je Ärztin mit Zusatzbezeichnungen und weiteren Sprachen, z. B.
 * „Dr. med. … führt die ärztliche Zusatzbezeichnung Notfallmedizin und spricht neben Deutsch auch Englisch.“
 * Nennt nur, dass sie die Sprache spricht – nicht, dass Sprechstunden in dieser Sprache angeboten werden.
 * Leer, wenn es nichts zu sagen gibt.
 */
export function steckbriefSatz(a: Aerztin): string {
  const weitere = a.sprachen.filter((s) => s !== 'Deutsch');
  const mehrere = a.zusatz.length > 1;
  const teile = [
    a.zusatz.length
      ? `führt die ärztliche${mehrere ? 'n' : ''} Zusatzbezeichnung${mehrere ? 'en' : ''} ${aufzaehlung(a.zusatz)}`
      : '',
    weitere.length ? `spricht neben Deutsch auch ${aufzaehlung(weitere)}` : '',
  ].filter(Boolean);
  return teile.length ? `${nameImText(a.name)} ${teile.join(' und ')}.` : '';
}
