import { Link } from 'react-router-dom';
import { ArrowRight, Handshake } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import PartnerLogo from './PartnerLogo';
import { useContenu } from '../data/contenu';

const lienPartenaire = (p) => p.site || p.facebook || '';

function ElementBande({ partenaire, doublon }) {
  const contenu = (
    <>
      <PartnerLogo partenaire={partenaire} taille="sm" />
      <span className="whitespace-nowrap text-sm font-black uppercase tracking-wide">{partenaire.nom}</span>
    </>
  );
  const classes =
    'flex items-center gap-3 rounded-full border-2 border-snjk-navy/10 bg-white py-2 pl-2 pr-6 shadow-sm transition hover:border-snjk-yellow';
  const lien = lienPartenaire(partenaire);

  return (
    <li aria-hidden={doublon || undefined}>
      {lien ? (
        <a href={lien} target="_blank" rel="noopener noreferrer" className={classes} tabIndex={doublon ? -1 : undefined}>
          {contenu}
        </a>
      ) : (
        <div className={classes}>{contenu}</div>
      )}
    </li>
  );
}

export default function PartenairesPreview() {
  const { partenaires, event: EVENT } = useContenu();
  const PARTENAIRES = partenaires.filter((p) => p?.nom);
  // On répète la liste pour remplir la bande même avec peu de partenaires,
  // puis on la double pour une boucle infinie sans à-coup.
  const repetitions = Math.max(1, Math.ceil(8 / Math.max(PARTENAIRES.length, 1)));
  const serie = Array.from({ length: repetitions }, () => PARTENAIRES).flat();
  const duree = `${Math.max(20, serie.length * 5)}s`;

  return (
    <section id="partenaires" className="section">
      <div className="container-snjk">
        <SectionTitle
          eyebrow="Partenaires & sponsors"
          avant="Ils nous"
          surligne="accompagnent"
          sousTitre="Merci à celles et ceux qui rendent cette 4ᵉ édition possible."
        />
      </div>

      {PARTENAIRES.length > 0 && (
        <Reveal className="marquee mt-12 py-2">
          <ul className="marquee-track flex animate-marquee gap-4 pr-4" style={{ animationDuration: duree }}>
            {serie.map((p, i) => (
              <ElementBande key={`a-${i}`} partenaire={p} doublon={i >= PARTENAIRES.length} />
            ))}
            {serie.map((p, i) => (
              <ElementBande key={`b-${i}`} partenaire={p} doublon />
            ))}
          </ul>
        </Reveal>
      )}

      <Reveal className="container-snjk mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to="/partenaires" className="btn-outline px-6 py-3.5">
          Voir tous les partenaires
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
        <a href={EVENT.liens.devenirPartenaire} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3.5">
          <Handshake className="h-5 w-5" aria-hidden="true" />
          Devenir partenaire
        </a>
      </Reveal>
    </section>
  );
}
