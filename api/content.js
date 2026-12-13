import { exigerAdmin } from './_lib/auth.js';
import { erreur, json } from './_lib/http.js';
import { stockage, stockageDisponible } from './_lib/stockage.js';

const TAILLE_MAX = 500_000; // 500 Ko de JSON, très largement suffisant
const CLES = { event: 'object', programme: 'array', intervenants: 'array', partenaires: 'array', faq: 'array' };

// Refuse les liens « javascript: » et les structures anormalement profondes.
function verifier(valeur, profondeur = 0) {
  if (profondeur > 8) return 'Structure trop profonde.';
  if (typeof valeur === 'string') {
    return /^\s*(javascript|data|vbscript):/i.test(valeur) ? `Lien refusé : « ${valeur.slice(0, 40)} »` : null;
  }
  if (Array.isArray(valeur)) {
    for (const v of valeur) {
      const e = verifier(v, profondeur + 1);
      if (e) return e;
    }
    return null;
  }
  if (valeur && typeof valeur === 'object') {
    for (const v of Object.values(valeur)) {
      const e = verifier(v, profondeur + 1);
      if (e) return e;
    }
  }
  return null;
}

/** GET /api/content — contenu publié (mis en cache quelques secondes sur le CDN). */
export async function GET(requete) {
  const frais = new URL(requete.url).searchParams.has('frais');
  try {
    const resultat = stockageDisponible() ? await stockage().lireContenu() : null;
    return json(resultat ?? { contenu: null, majLe: null }, 200, {
      'Cache-Control': frais ? 'no-store' : 'public, max-age=0, s-maxage=10, stale-while-revalidate=60',
    });
  } catch (e) {
    console.error('[api/content] lecture', e);
    return json({ contenu: null, majLe: null, erreur: 'Lecture impossible' }, 200, { 'Cache-Control': 'no-store' });
  }
}

/** PUT /api/content — enregistre une nouvelle version (admin uniquement). */
export async function PUT(requete) {
  const refus = exigerAdmin(requete);
  if (refus) return refus;
  if (!stockageDisponible()) {
    return erreur('Stockage non configuré : connecte un store Vercel Blob au projet.', 503);
  }

  const texte = await requete.text();
  if (texte.length > TAILLE_MAX) return erreur('Contenu trop volumineux.', 413);

  let donnees;
  try {
    donnees = JSON.parse(texte);
  } catch {
    return erreur('JSON invalide.');
  }
  if (!donnees || typeof donnees !== 'object' || Array.isArray(donnees)) return erreur('Format invalide.');

  const contenu = {};
  for (const [cle, type] of Object.entries(CLES)) {
    const v = donnees[cle];
    if (v === undefined) continue;
    const ok = type === 'array' ? Array.isArray(v) : v && typeof v === 'object' && !Array.isArray(v);
    if (!ok) return erreur(`Champ « ${cle} » invalide.`);
    contenu[cle] = v;
  }
  const probleme = verifier(contenu);
  if (probleme) return erreur(probleme);

  try {
    await stockage().ecrireContenu(contenu);
    return json({ ok: true, majLe: new Date().toISOString() });
  } catch (e) {
    console.error('[api/content] écriture', e);
    return erreur('Enregistrement impossible, réessaie dans un instant.', 500);
  }
}
