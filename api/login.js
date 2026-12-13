import { adminConfigure, creerJeton, motDePasseValide } from './_lib/auth.js';
import { attendre, erreur, json } from './_lib/http.js';

/** POST /api/login { motDePasse } → { jeton, expire } */
export async function POST(requete) {
  if (!adminConfigure()) return erreur('ADMIN_PASSWORD n’est pas configuré sur le serveur.', 503);

  let corps = {};
  try {
    corps = await requete.json();
  } catch {
    /* corps vide ou invalide */
  }

  if (!motDePasseValide(corps.motDePasse)) {
    await attendre(800); // freine les essais en série
    return erreur('Mot de passe incorrect.', 401);
  }
  return json(creerJeton());
}
