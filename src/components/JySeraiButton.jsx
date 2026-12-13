import { ArrowUpRight } from 'lucide-react';
import { useContenu } from '../data/contenu';
import { isTodo } from '../utils/content';

let avertissementAffiche = false;

const TAILLES = {
  sm: 'px-4 py-2.5 text-sm',
  md: 'px-6 py-3.5 text-base',
  lg: 'px-8 py-4 text-lg',
  full: 'w-full px-6 py-4 text-base',
};

/** Bouton d’inscription — toujours utiliser ce composant (lien externe). */
export default function JySeraiButton({ size = 'md', className = '', ...rest }) {
  const { jySerai, billet } = useContenu().event.liens;
  // Formulaire pas encore renseigné → le bouton mène à la billetterie (entrée gratuite)
  const lien = isTodo(jySerai) && !isTodo(billet) ? billet : jySerai;

  if (import.meta.env.DEV && !avertissementAffiche && lien.includes('A_COMPLETER')) {
    avertissementAffiche = true;
    console.warn('[SNJK] Le lien « J’Y SERAI » est encore un exemple : renseigne-le dans /admin (onglet Général).');
  }

  return (
    <a
      href={lien}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary uppercase tracking-wide ${TAILLES[size] ?? TAILLES.md} ${className}`}
      {...rest}
    >
      J’y serai
      <ArrowUpRight className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">(inscription, nouvel onglet)</span>
    </a>
  );
}
