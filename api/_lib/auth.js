import { createHmac, timingSafeEqual } from 'node:crypto';
import { erreur } from './http.js';

// Authentification sans base de données : le mot de passe est dans la variable
// d’environnement ADMIN_PASSWORD, et la session est un jeton signé (HMAC) qui expire.
// Changer ADMIN_PASSWORD déconnecte immédiatement toutes les sessions.

const DUREE_SESSION_MS = 7 * 24 * 3600 * 1000; // 7 jours

const motDePasse = () => process.env.ADMIN_PASSWORD || '';
const secret = () => process.env.ADMIN_SECRET || motDePasse();

const signer = (valeur) => createHmac('sha256', secret()).update(valeur).digest('base64url');

const egaux = (a, b) => {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ba.length === bb.length && timingSafeEqual(ba, bb);
};

export const adminConfigure = () => motDePasse().length > 0;

export const motDePasseValide = (essai) => adminConfigure() && egaux(essai ?? '', motDePasse());

export function creerJeton() {
  const expire = Date.now() + DUREE_SESSION_MS;
  return { jeton: `${expire}.${signer(String(expire))}`, expire };
}

export function jetonValide(jeton) {
  if (!adminConfigure() || typeof jeton !== 'string') return false;
  const [expire, signature] = jeton.split('.');
  if (!expire || !signature || Number(expire) < Date.now()) return false;
  return egaux(signature, signer(expire));
}

/** Renvoie une Response d’erreur si la requête n’est pas authentifiée, sinon null. */
export function exigerAdmin(requete) {
  if (!adminConfigure()) return erreur('ADMIN_PASSWORD n’est pas configuré sur le serveur.', 503);
  const entete = requete.headers.get('authorization') || '';
  const jeton = entete.startsWith('Bearer ') ? entete.slice(7) : '';
  return jetonValide(jeton) ? null : erreur('Session expirée : reconnecte-toi.', 401);
}
