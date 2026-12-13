import { createContext, useContext, useEffect, useState } from 'react';
import { EVENT } from './event';
import { PROGRAMME } from './programme';
import { INTERVENANTS } from './intervenants';
import { PARTENAIRES } from './partenaires';
import { FAQ } from './faq';

// ─────────────────────────────────────────────────────────────
//  Contenu du site = valeurs par défaut (fichiers src/data/*.js)
//  + modifications enregistrées depuis /admin (API /api/content).
//  Les composants lisent tout via useContenu().
// ─────────────────────────────────────────────────────────────

export const CONTENU_PAR_DEFAUT = {
  event: EVENT,
  programme: PROGRAMME,
  intervenants: INTERVENANTS,
  partenaires: PARTENAIRES,
  faq: FAQ,
};

const estObjet = (v) => v && typeof v === 'object' && !Array.isArray(v);

// Fusion profonde : les objets sont fusionnés, les tableaux et valeurs remplacés.
function fusion(base, ajout) {
  if (!estObjet(base) || !estObjet(ajout)) return ajout === undefined ? base : ajout;
  const resultat = { ...base };
  for (const [cle, valeur] of Object.entries(ajout)) resultat[cle] = fusion(base[cle], valeur);
  return resultat;
}

/** Contenu publié + valeurs par défaut pour tout ce qui manque. */
export function fusionner(distant) {
  if (!estObjet(distant)) return CONTENU_PAR_DEFAUT;
  const contenu = fusion(CONTENU_PAR_DEFAUT, distant);
  // Non modifiables depuis l’admin : liés au build (balises SEO) et à l’identité du site.
  contenu.event = { ...contenu.event, siteUrl: EVENT.siteUrl, sigle: EVENT.sigle };
  return contenu;
}

/** Récupère le contenu publié ; renvoie null si l’API est indisponible ou vide. */
export async function recupererContenu({ frais = false } = {}) {
  try {
    const reponse = await fetch(`/api/content${frais ? `?frais&t=${Date.now()}` : ''}`, {
      cache: frais ? 'no-store' : 'default',
    });
    if (!reponse.ok) return null;
    const { contenu } = await reponse.json();
    return estObjet(contenu) ? contenu : null;
  } catch {
    return null;
  }
}

const ContenuContexte = createContext(CONTENU_PAR_DEFAUT);

/**
 * `initial` : contenu déjà récupéré avant le premier affichage (ou null).
 * `enAttente` : requête encore en cours si elle a dépassé le délai d’attente.
 */
export function ContenuProvider({ initial, enAttente, children }) {
  const [contenu, setContenu] = useState(() => fusionner(initial));

  useEffect(() => {
    if (initial || !enAttente) return;
    let actif = true;
    enAttente.then((distant) => actif && distant && setContenu(fusionner(distant)));
    return () => {
      actif = false;
    };
  }, [initial, enAttente]);

  return <ContenuContexte.Provider value={contenu}>{children}</ContenuContexte.Provider>;
}

export const useContenu = () => useContext(ContenuContexte);
