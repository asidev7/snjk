// Petits utilitaires HTTP partagés par les fonctions /api (format Web Request/Response).

export const json = (donnees, statut = 200, entetes = {}) =>
  new Response(JSON.stringify(donnees), {
    status: statut,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...entetes },
  });

export const erreur = (message, statut = 400) => json({ erreur: message }, statut);

export const attendre = (ms) => new Promise((resoudre) => setTimeout(resoudre, ms));
