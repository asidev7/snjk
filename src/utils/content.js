// Petits utilitaires de contenu partagés (aucun import : utilisé aussi par vite.config.js).

/** Vrai si la valeur est vide ou encore marquée « À COMPLÉTER » / « A_COMPLETER ». */
export const isTodo = (valeur) => !valeur || /compl[eé]ter/i.test(String(valeur));

const MOTS_VIDES = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'd', 'l', 'au', 'aux']);

/** « ASITECH SOLUTION » → « AS », « Mairie de Kétou » → « MK ». */
export const initiales = (nom = '') =>
  nom
    .split(/[\s'’-]+/)
    .filter((mot) => mot && !MOTS_VIDES.has(mot.toLowerCase()))
    .slice(0, 2)
    .map((mot) => mot[0])
    .join('')
    .toUpperCase();

export const telHref = (numero) => `tel:${numero.replace(/[^\d+]/g, '')}`;

export const whatsappHref = (numero, texte) =>
  `https://wa.me/${numero}${texte ? `?text=${encodeURIComponent(texte)}` : ''}`;

/** « Salle X, Kétou, Bénin » ou « Kétou, Bénin » si le lieu exact n’est pas encore connu. */
export const lieuCourt = (lieu) =>
  [isTodo(lieu.nom) ? null : lieu.nom, lieu.ville, lieu.pays].filter(Boolean).join(', ');
