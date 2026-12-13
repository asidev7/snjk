// ─────────────────────────────────────────────────────────────
//  SNJK 2026 — fichier unique des informations de l’événement.
//  Modifie ce fichier pour mettre à jour le site sans toucher
//  aux composants. Les valeurs « À COMPLÉTER » / « A_COMPLETER »
//  sont détectées automatiquement et masquées côté visiteur.
//  ⚠️ Ce fichier est aussi lu par vite.config.js (balises SEO) :
//  il doit rester du JavaScript « pur » (aucun import).
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  sigle: 'SNJK',
  nom: 'Sommet National de la Jeunesse Kétoise',
  edition: '4ᵉ édition',
  annee: 2026,
  theme: {
    accroche: 'Jeunesse Kétoise et solidarité :',
    suite: 'agir ensemble pour un développement local durable et inclusif.',
  },
  slogan: 'Jeune de Kétou, le développement de Kétou, c’est nous !',
  dates: {
    affichage: '25 – 26 – 27 décembre 2026',
    debut: '2026-12-25T08:00:00+01:00', // heure du Bénin (UTC+1)
    fin: '2026-12-27T18:00:00+01:00',
  },
  lieu: {
    nom: 'À COMPLÉTER',
    ville: 'Kétou',
    departement: 'Plateau',
    pays: 'Bénin',
    mapsUrl: 'https://maps.google.com/?q=Kétou,Bénin', // À COMPLÉTER avec l'adresse exacte
    mapsEmbed: 'https://www.google.com/maps?q=Kétou,Bénin&output=embed',
  },
  liens: {
    jySerai: 'https://forms.gle/A_COMPLETER', // ← LIEN EXTERNE « J'Y SERAI » (vide → mène à la billetterie)
    billet: 'https://panda-tickets.com/evenement/snjk2026/', // entrée gratuite (Panda Tickets)
    devenirPartenaire: 'https://forms.gle/A_COMPLETER', // formulaire partenaires
    facebook: 'https://www.facebook.com/A_COMPLETER',
    whatsappGroupe: '', // optionnel
  },
  contact: {
    email: 'snjkketou.3.0@gmail.com',
    telephones: ['+229 01 69 43 95 65', '+229 01 53 66 94 90'],
    whatsapp: '2290169439565', // numéro WhatsApp principal (format wa.me, sans + ni espaces)
    facebookNom: '@SNJK KÉTOU',
  },
  siteUrl: 'https://snjk-2026.vercel.app', // à mettre à jour après déploiement (non modifiable depuis /admin)

  affiche: '/affiche-snjk-2026.jpg', // affiche officielle (remplaçable depuis /admin)

  objectifs: [
    'Mobiliser la jeunesse kétoise autour d’actions concrètes',
    'Renforcer la solidarité entre jeunes, associations et institutions',
    'Proposer des pistes pour un développement local durable',
    'Favoriser l’inclusion (femmes, jeunes ruraux, personnes en situation de handicap)',
    'Créer des opportunités : réseau, emploi, entrepreneuriat',
    'Formuler des recommandations aux autorités locales',
  ],

  // Texte « C’est quoi le SNJK ? » (à faire valider par le comité)
  presentation:
    'Le Sommet National de la Jeunesse Kétoise (SNJK) est un rendez-vous annuel qui réunit les jeunes de Kétou, de la diaspora et leurs partenaires autour des grands défis du développement local. Pour sa 4ᵉ édition, le sommet met l’accent sur la solidarité comme moteur d’un développement durable et inclusif, où chaque jeune devient acteur du changement dans sa communauté.',

  // Frise des éditions — années et thèmes passés : À COMPLÉTER
  // (un champ vide n’est simplement pas affiché)
  editions: [
    { numero: '1ʳᵉ', annee: '', theme: '' },
    { numero: '2ᵉ', annee: '', theme: '' },
    { numero: '3ᵉ', annee: '', theme: '' },
    { numero: '4ᵉ', annee: '2026', theme: 'Jeunesse Kétoise et solidarité', actuelle: true },
  ],

  // Bande « Chiffres » — valeurs À COMPLÉTER par le comité
  chiffres: [
    { valeur: 4, label: 'éditions' },
    { valeur: 3, label: 'jours de sommet' },
    { valeur: 500, suffixe: '+', label: 'participants attendus' }, // À COMPLÉTER
    { valeur: 15, suffixe: '+', label: 'partenaires' }, // À COMPLÉTER
  ],
};
