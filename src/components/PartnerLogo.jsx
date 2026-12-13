import ImageFallback from './ImageFallback';
import { initiales } from '../utils/content';

const TAILLES = {
  sm: 'h-14 w-14 text-lg',
  md: 'h-20 w-20 text-2xl',
  lg: 'h-24 w-24 text-3xl',
};

/** Logo du partenaire, ou cercle navy avec ses initiales en jaune si le logo manque. */
export default function PartnerLogo({ partenaire, taille = 'md' }) {
  const dimensions = TAILLES[taille] ?? TAILLES.md;
  return (
    <ImageFallback
      src={partenaire.logo}
      alt={`Logo ${partenaire.nom}`}
      className={`${dimensions} shrink-0`}
      imgClassName="object-contain"
      fallback={
        <div
          className={`${dimensions} flex items-center justify-center rounded-full bg-snjk-navy font-black text-snjk-yellow ring-4 ring-snjk-yellow/40`}
          aria-hidden="true"
        >
          {initiales(partenaire.nom)}
        </div>
      }
    />
  );
}
