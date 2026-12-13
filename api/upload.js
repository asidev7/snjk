import { exigerAdmin } from './_lib/auth.js';
import { erreur, json } from './_lib/http.js';
import { stockage, stockageDisponible } from './_lib/stockage.js';

const TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
const TAILLE_MAX = 4 * 1024 * 1024; // limite des fonctions Vercel : 4,5 Mo

const nettoyer = (nom) =>
  (nom || 'image')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'image';

/**
 * POST /api/upload — corps = octets de l’image (PNG, JPEG ou WebP).
 * En-têtes : Content-Type, X-Nom-Fichier (facultatif). Réponse : { url }.
 */
export async function POST(requete) {
  const refus = exigerAdmin(requete);
  if (refus) return refus;
  if (!stockageDisponible()) {
    return erreur('Stockage non configuré : connecte un store Vercel Blob au projet.', 503);
  }

  const type = (requete.headers.get('content-type') || '').split(';')[0].trim();
  const extension = TYPES[type];
  if (!extension) return erreur('Format accepté : PNG, JPEG ou WebP.', 415);

  const octets = Buffer.from(await requete.arrayBuffer());
  if (!octets.length) return erreur('Fichier vide.');
  if (octets.length > TAILLE_MAX) return erreur('Image trop lourde (4 Mo maximum).', 413);

  const nom = `${nettoyer(decodeURIComponent(requete.headers.get('x-nom-fichier') || ''))}.${extension}`;
  try {
    const url = await stockage().ecrireImage(nom, octets, type);
    return json({ url });
  } catch (e) {
    console.error('[api/upload]', e);
    return erreur('Envoi impossible, réessaie dans un instant.', 500);
  }
}
