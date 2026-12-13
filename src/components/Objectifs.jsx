import { Accessibility, Briefcase, HeartHandshake, Megaphone, ScrollText, Sprout } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

import { useContenu } from '../data/contenu';

// Les icônes sont attribuées dans l’ordre des objectifs (modifiables depuis /admin).
const ICONES = [Megaphone, HeartHandshake, Sprout, Accessibility, Briefcase, ScrollText];

export default function Objectifs() {
  const objectifs = useContenu().event.objectifs.filter(Boolean);
  return (
    <section id="objectifs" className="section">
      <div className="container-snjk">
        <SectionTitle
          eyebrow="Nos ambitions"
          avant="Les"
          surligne="objectifs"
          apres="du sommet"
          sousTitre="Trois jours pour passer des idées aux actions, ensemble."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {objectifs.map((texte, i) => {
            const Icone = ICONES[i % ICONES.length];
            return (
            <Reveal as="li" key={`${i}-${texte}`} delai={(i % 3) * 100}>
              <div className="card group relative h-full p-6 transition hover:-translate-y-1 hover:border-snjk-yellow">
                <span className="absolute right-5 top-4 text-4xl font-black text-snjk-navy/10" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-snjk-yellow text-snjk-navy transition group-hover:rotate-6">
                  <Icone className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="mt-5 text-lg font-bold leading-snug">{texte}</p>
              </div>
            </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
