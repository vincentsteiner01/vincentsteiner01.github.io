/**
 * /llms.txt – Kurzfassung der Website für KI-Systeme (Format nach llmstxt.org:
 * H1, Zusammenfassung als Zitat, Faktenliste, Linklisten).
 * Entsteht beim Bauen aus src/data/praxis.ts, src/lib/zeiten.ts und den Inhaltsmodulen –
 * nie von Hand pflegen. Keine Preise, keine unbestätigten Angaben, keine Werbesprache.
 * Nutzen gering (Google wertet llms.txt nicht aus), schadet aber nicht.
 */
import type { APIRoute } from 'astro';
import { praxis, aerztinnen, anfahrt, sprechzeitenHinweise, ENTWURF } from '../data/praxis';
import { wochenSaetze, aufzaehlung, kommendeSchliesszeiten, heuteIso } from '../lib/zeiten';
import { leistungsbereiche } from '../inhalte/leistungen';
import { service } from '../inhalte/service';

const url = (pfad: string) => new URL(pfad, praxis.url).href;
const rein = (text: string) => text.replace(/[\u00ad\u2060]/g, '').replace(/[\u00a0\u202f]/g, ' ');
/* Naturheilverfahren nur als Ergänzung nennen */
const stichwort = (s: string) => (s === 'Naturheilverfahren' ? 'Naturheilverfahren als Ergänzung' : s);

export const GET: APIRoute = () => {
  const { adresse, telefon, fax, email, notfall } = praxis;
  const akut = sprechzeitenHinweise.akut;
  const zu = kommendeSchliesszeiten();
  const zeilen = [
    `# ${praxis.name}`,
    '',
    `> Internistische Hausarztpraxis in ${adresse.ort}-${adresse.stadtteil} (${adresse.strasse}, ${adresse.plz} ${adresse.ort}). Zwei Fachärztinnen für Innere Medizin sind hier hausärztlich tätig – bei akuten Beschwerden, zur Vorsorge und bei chronischen Erkrankungen, ergänzend mit Naturheilverfahren.`,
    '',
    ENTWURF
      ? 'Entwurf: Die Angaben werden von der Praxis noch bestätigt.'
      : `Stand: ${heuteIso()}. Diese Datei fasst die Website zusammen und ersetzt keine ärztliche Beratung.`,
    '',
    `- Adresse: ${adresse.strasse}, ${adresse.plz} ${adresse.ort} (Stadtteil ${adresse.stadtteil}, Bezirk ${adresse.bezirk}). ${anfahrt.orientierung}`,
    `- Telefon: ${telefon.anzeige} · Fax: ${fax.anzeige} · E-Mail: ${email.allgemein}`,
    `- Sprechzeiten: ${wochenSaetze().join('. ')}. ${sprechzeitenHinweise.zusatz}`,
    `- ${akut.titel}: ${akut.text}`,
    ...(zu.length ? [`- Geschlossen: ${zu.map((s) => `${s.wann} (${s.grund})`).join('; ')}`] : []),
    `- Termine: ${praxis.terminUrl ? `online unter ${praxis.terminUrl} oder telefonisch` : 'telefonisch während der Sprechzeiten'}`,
    ...aerztinnen.map(
      (a) =>
        `- ${a.name}: ${a.facharzt}${a.zusatz.length ? `, Zusatzbezeichnung ${aufzaehlung(a.zusatz)}` : ''}; Sprachen: ${a.sprachen.join(', ')}`,
    ),
    `- Anfahrt: ${anfahrt.oepnv.map((o) => `${o.titel} – ${o.text}`).join(' ')}`,
    `- Notfall: Bei Lebensgefahr ${notfall.rettungsdienst.nummer}. Außerhalb der Sprechzeiten ärztlicher Bereitschaftsdienst (${notfall.bereitschaft.name}) ${notfall.bereitschaft.nummer}. E-Mail und Formular sind nicht für Notfälle gedacht.`,
    '',
    '## Leistungen',
    '',
    ...leistungsbereiche.map((b) => `- [${b.titel}](${url(`/leistungen/${b.slug}/`)}): ${b.stichworte.map(stichwort).join(', ')}`),
    '',
    '## Patientenservice',
    '',
    `- [${service.kopf.titel}](${url('/service/')}): Folgerezept und Überweisung anfragen, Befunde über das Formular senden`,
    `- [Häufige Fragen](${url('/faq/')})`,
    `- [Selbstzahlerleistungen](${url('/selbstzahler/')}): voraussichtliche Kosten nach der Gebührenordnung für Ärzte (GOÄ)`,
    `- [Kontakt und Anfahrt](${url('/kontakt/')})`,
    '',
    '## Optional',
    '',
    `- [Praxis und Team](${url('/praxis/')})`,
    `- [Karriere](${url('/karriere/')})`,
    `- [Impressum](${url('/impressum/')})`,
    `- [Datenschutzerklärung](${url('/datenschutz/')})`,
    '',
  ];
  return new Response(rein(zeilen.join('\n')), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
