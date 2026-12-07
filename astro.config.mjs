// @ts-check
import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ENTWURF } from './src/data/praxis.ts';

// Statische Website – das Ergebnis in dist/ wird 1:1 auf den Webspace kopiert.
//
// Hinweis zu den Rechtstexten (src/inhalte/recht/*.md): Offene Stellen sind dort als
// ==OFFEN: …== markiert. Die Umwandlung in <mark> übernimmt src/lib/recht.ts
// (markiereOffen) beim Einbinden in die Seiten – ein Markdown-Plugin ist dafür nicht nötig.

/** Entwurfs- und Musterseiten (/entwurf/, /proto/) nur im Entwurf ausliefern:
 *  Steht ENTWURF in src/data/praxis.ts auf false, werden sie nach dem Build aus dist/ gelöscht. */
const ENTWURFSORDNER = ['entwurf', 'proto'];
const entwurfsseitenNurImEntwurf = {
  name: 'entwurfsseiten-nur-im-entwurf',
  hooks: {
    /** @param {{ dir: URL, logger: import('astro').AstroIntegrationLogger }} optionen */
    'astro:build:done': async ({ dir, logger }) => {
      if (ENTWURF) return;
      for (const ordner of ENTWURFSORDNER) {
        await rm(new URL(`${ordner}/`, dir), { recursive: true, force: true });
      }
      logger.info(`Live-Build: /${ENTWURFSORDNER.join('/, /')}/ entfernt.`);
    },
  },
};

export default defineConfig({
  // SITE_URL nur für die Vorschau auf GitHub Pages (.github/workflows/vorschau.yml): Canonical und
  // Vorschaubild zeigen dann auf die Vorschau-Adresse. JSON-LD und llms.txt nennen immer die echte Domain.
  site: process.env.SITE_URL ?? 'https://www.hausarztpraxis-fuhlsbuettel.de',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // Entwurfs- und Hilfsseiten gehören nicht in die Sitemap.
      filter: (seite) => !/\/(entwurf|proto|service\/(danke|fehler))\//.test(seite),
    }),
    entwurfsseitenNurImEntwurf,
  ],
});
