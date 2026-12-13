import { promises as fs } from 'node:fs';
import path from 'node:path';

// Stockage du contenu et des images.
//  - En production (Vercel) : Vercel Blob (variable BLOB_READ_WRITE_TOKEN ajoutée
//    automatiquement quand on connecte un store Blob au projet).
//  - En local (npm run dev) sans jeton : dossier .local-data/ à la racine du projet.
// Chaque enregistrement crée une NOUVELLE version (jamais d’écrasement) : pas de
// problème de cache CDN, et les versions précédentes restent récupérables.

const PREFIXE_CONTENU = 'snjk/contenu/';
const PREFIXE_IMAGES = 'snjk/images/';
const VERSIONS_CONSERVEES = 30;

const horodatage = () => new Date().toISOString().replace(/[:.]/g, '-');

export const stockageDisponible = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN) || !process.env.VERCEL;

// ── Vercel Blob ─────────────────────────────────────────────
const blob = {
  async lireContenu() {
    const { list } = await import('@vercel/blob');
    const { blobs } = await list({ prefix: PREFIXE_CONTENU, limit: 1000 });
    if (!blobs.length) return null;
    const dernier = blobs.sort((a, b) => a.pathname.localeCompare(b.pathname)).at(-1);
    const reponse = await fetch(dernier.url, { cache: 'no-store' });
    if (!reponse.ok) throw new Error(`Lecture du contenu impossible (${reponse.status})`);
    return { contenu: await reponse.json(), majLe: dernier.uploadedAt };
  },

  async ecrireContenu(contenu) {
    const { put, list, del } = await import('@vercel/blob');
    await put(`${PREFIXE_CONTENU}${horodatage()}.json`, JSON.stringify(contenu), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
    });
    // Ménage : on garde les VERSIONS_CONSERVEES dernières versions
    const { blobs } = await list({ prefix: PREFIXE_CONTENU, limit: 1000 });
    const anciens = blobs.sort((a, b) => a.pathname.localeCompare(b.pathname)).slice(0, -VERSIONS_CONSERVEES);
    if (anciens.length) await del(anciens.map((b) => b.url));
  },

  async ecrireImage(nom, octets, type) {
    const { put } = await import('@vercel/blob');
    const { url } = await put(`${PREFIXE_IMAGES}${nom}`, octets, {
      access: 'public',
      contentType: type,
      addRandomSuffix: true,
    });
    return url;
  },
};

// ── Dossier local (développement) ───────────────────────────
const RACINE_LOCALE = path.resolve(process.cwd(), '.local-data');

const local = {
  async lireContenu() {
    const dossier = path.join(RACINE_LOCALE, PREFIXE_CONTENU);
    const fichiers = (await fs.readdir(dossier).catch(() => [])).filter((f) => f.endsWith('.json')).sort();
    if (!fichiers.length) return null;
    const fichier = path.join(dossier, fichiers.at(-1));
    const [texte, stat] = await Promise.all([fs.readFile(fichier, 'utf8'), fs.stat(fichier)]);
    return { contenu: JSON.parse(texte), majLe: stat.mtime.toISOString() };
  },

  async ecrireContenu(contenu) {
    const dossier = path.join(RACINE_LOCALE, PREFIXE_CONTENU);
    await fs.mkdir(dossier, { recursive: true });
    await fs.writeFile(path.join(dossier, `${horodatage()}.json`), JSON.stringify(contenu, null, 2));
    const fichiers = (await fs.readdir(dossier)).filter((f) => f.endsWith('.json')).sort();
    await Promise.all(fichiers.slice(0, -VERSIONS_CONSERVEES).map((f) => fs.unlink(path.join(dossier, f))));
  },

  async ecrireImage(nom, octets) {
    const dossier = path.join(RACINE_LOCALE, PREFIXE_IMAGES);
    await fs.mkdir(dossier, { recursive: true });
    const unique = `${Date.now().toString(36)}-${nom}`;
    await fs.writeFile(path.join(dossier, unique), octets);
    return `/local-uploads/${unique}`; // servi par le serveur de dev (vite.config.js)
  },
};

export const RACINE_IMAGES_LOCALES = path.join(RACINE_LOCALE, PREFIXE_IMAGES);

export const stockage = () => (process.env.BLOB_READ_WRITE_TOKEN ? blob : local);
