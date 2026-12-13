import { Sparkles, UserRound } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import ImageFallback from './ImageFallback';
import { useContenu } from '../data/contenu';
import { initiales, isTodo } from '../utils/content';

function CarteIntervenant({ personne }) {
  return (
    <div className="card h-full p-6 text-center">
      <ImageFallback
        src={personne.photo}
        alt={`Photo de ${personne.nom}`}
        className="mx-auto h-28 w-28 rounded-full"
        imgClassName="border-4 border-snjk-yellow object-cover"
        fallback={
          <div
            className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-snjk-yellow bg-snjk-navy text-3xl font-black text-snjk-yellow"
            aria-hidden="true"
          >
            {initiales(personne.nom)}
          </div>
        }
      />
      <h3 className="mt-5 text-lg font-black uppercase leading-tight">{personne.nom}</h3>
      {personne.role && (
        <p className="mt-2 inline-block rounded-full bg-snjk-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide">
          {personne.role}
        </p>
      )}
      {!isTodo(personne.organisation) && <p className="mt-2 text-sm font-medium text-snjk-navy/75">{personne.organisation}</p>}
      {!isTodo(personne.sujet) && <p className="mt-3 text-sm italic text-snjk-navy/80">« {personne.sujet} »</p>}
    </div>
  );
}

function EtatVide() {
  return (
    <div className="relative mt-12">
      <ul className="grid gap-5 sm:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <li key={i} className="card p-6 text-center blur-[3px]">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-snjk-navy/10">
              <UserRound className="h-16 w-16 text-snjk-navy/30" />
            </div>
            <div className="mx-auto mt-5 h-4 w-32 rounded-full bg-snjk-navy/15" />
            <div className="mx-auto mt-3 h-3 w-20 rounded-full bg-snjk-yellow/60" />
            <div className="mx-auto mt-3 h-3 w-40 rounded-full bg-snjk-navy/10" />
          </li>
        ))}
      </ul>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <p className="inline-flex items-center gap-2 rounded-full bg-snjk-navy px-6 py-3 text-center font-black uppercase text-white shadow-xl">
          <Sparkles className="h-5 w-5 shrink-0 text-snjk-yellow" aria-hidden="true" />
          Intervenants dévoilés très bientôt
        </p>
      </div>
    </div>
  );
}

export default function Intervenants() {
  const INTERVENANTS = useContenu().intervenants.filter((p) => p?.nom);
  return (
    <section id="intervenants" className="section">
      <div className="container-snjk">
        <SectionTitle
          eyebrow="Panélistes & invités"
          avant="Les"
          surligne="intervenants"
          sousTitre="Des voix inspirantes pour nourrir les échanges et les ateliers."
        />

        {INTERVENANTS.length === 0 ? (
          <Reveal>
            <EtatVide />
          </Reveal>
        ) : (
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INTERVENANTS.map((personne, i) => (
              <Reveal as="li" key={`${i}-${personne.nom}`} delai={(i % 3) * 100}>
                <CarteIntervenant personne={personne} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
