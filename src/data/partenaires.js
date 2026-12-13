// Catégories affichées dans cet ordre. Une catégorie sans partenaire n’est pas affichée.
export const CATEGORIES = [
  { id: 'institutionnel', label: 'Partenaires institutionnels', court: 'Institutionnels' },
  { id: 'officiel',       label: 'Partenaires officiels',       court: 'Officiels' },
  { id: 'technique',      label: 'Partenaires techniques',      court: 'Techniques' },
  { id: 'medias',         label: 'Partenaires médias',          court: 'Médias' },
  { id: 'soutien',        label: 'Ils nous soutiennent',        court: 'Soutiens' },
];

// Logos à placer dans public/partenaires/ (PNG ou WebP, fond transparent).
// Logo vide ou introuvable → cercle navy avec les initiales en jaune.
export const PARTENAIRES = [
  {
    nom: 'ASITECH SOLUTION',
    categorie: 'technique',
    description: 'Entreprise de services numériques et de développement logiciel basée à Kétou. Slogan : « Innovons ensemble ».',
    logo: '/partenaires/asitech-solution.png',
    site: 'https://asitechsolution.com',
    facebook: 'https://www.facebook.com/profile.php?id=61591672714735',
  },
  // { nom: 'Mairie de Kétou', categorie: 'institutionnel', description: '', logo: '/partenaires/mairie-ketou.png', site: '' },
  // { nom: 'À COMPLÉTER', categorie: 'officiel', description: '', logo: '', site: '' },
  // { nom: 'À COMPLÉTER', categorie: 'medias', description: '', logo: '', site: '' },
];
