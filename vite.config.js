import { createReadStream, existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { EVENT } from './src/data/event.js';
import { isTodo, lieuCourt } from './src/utils/content.js';

// En développement, exécute les fonctions de api/*.js (format Web Request/Response,
// identique à Vercel) directement dans le serveur Vite : l’admin marche avec `npm run dev`.
function apiLocale() {
  return {
    name: 'snjk-api-locale',
    apply: 'serve',
    configureServer(serveur) {
      const env = loadEnv(serveur.config.mode, process.cwd(), '');
      for (const [cle, valeur] of Object.entries(env)) process.env[cle] ??= valeur;
      if (!process.env.ADMIN_PASSWORD) {
        serveur.config.logger.warn('[snjk] ADMIN_PASSWORD absent : crée un fichier .env.local (voir .env.example).');
      }

      serveur.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost');

        // Images envoyées depuis l’admin, stockées dans .local-data/
        if (url.pathname.startsWith('/local-uploads/')) {
          const { RACINE_IMAGES_LOCALES } = await serveur.ssrLoadModule('/api/_lib/stockage.js');
          const fichier = path.join(RACINE_IMAGES_LOCALES, path.basename(url.pathname));
          if (!existsSync(fichier)) return next();
          const ext = path.extname(fichier).slice(1);
          res.setHeader('Content-Type', { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[ext] ?? 'application/octet-stream');
          return createReadStream(fichier).pipe(res);
        }

        const route = url.pathname.match(/^\/api\/([a-z-]+)\/?$/);
        if (!route) return next();
        try {
          const module = await serveur.ssrLoadModule(`/api/${route[1]}.js`);
          const gestionnaire = module[req.method];
          if (!gestionnaire) {
            res.statusCode = 405;
            return res.end();
          }
          const morceaux = [];
          for await (const morceau of req) morceaux.push(morceau);
          const corps = morceaux.length ? Buffer.concat(morceaux) : undefined;
          const requete = new Request(url, { method: req.method, headers: req.headers, body: corps });
          const reponse = await gestionnaire(requete);
          res.statusCode = reponse.status;
          reponse.headers.forEach((valeur, cle) => res.setHeader(cle, valeur));
          res.end(Buffer.from(await reponse.arrayBuffer()));
        } catch (e) {
          if (e?.code === 'ERR_LOAD_URL') return next();
          serveur.config.logger.error(`[snjk] /api/${route[1]} : ${e?.stack ?? e}`);
          res.statusCode = 500;
          res.end(JSON.stringify({ erreur: 'Erreur serveur (voir le terminal).' }));
        }
      });
    },
  };
}

// Injecte dans index.html l’URL du site (balises og:, canonical) et le JSON-LD
// « Event » à partir de src/data/event.js : un seul endroit à modifier.
function snjkSeo() {
  const site = EVENT.siteUrl.replace(/\/$/, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${EVENT.sigle} ${EVENT.annee} – ${EVENT.nom} (4e édition)`,
    description: `${EVENT.theme.accroche} ${EVENT.theme.suite}`,
    startDate: EVENT.dates.debut,
    endDate: EVENT.dates.fin,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: 'fr',
    image: [`${site}/og-image.jpg`],
    url: site,
    location: {
      '@type': 'Place',
      name: lieuCourt(EVENT.lieu),
      address: {
        '@type': 'PostalAddress',
        addressLocality: EVENT.lieu.ville,
        addressRegion: EVENT.lieu.departement,
        addressCountry: 'BJ',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: `${EVENT.sigle} – ${EVENT.nom}`,
      email: EVENT.contact.email,
      url: site,
    },
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      url: [EVENT.liens.billet, EVENT.liens.jySerai].find((l) => !isTodo(l)) ?? site,
      price: 0,
      priceCurrency: 'XOF',
      availability: 'https://schema.org/InStock',
    },
  };

  return {
    name: 'snjk-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const script = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
        return html.replaceAll('{{SITE_URL}}', site).replace('<!-- {{JSON_LD}} -->', script);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), snjkSeo(), apiLocale()],
  // Port dédié (5173 est déjà utilisé par un autre projet sur cette machine)
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
});
