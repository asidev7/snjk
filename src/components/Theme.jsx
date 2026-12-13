import { HeartHandshake, Leaf, Quote, Users } from 'lucide-react';
import Reveal from './Reveal';
import { useContenu } from '../data/contenu';

const MOTS_CLES = [
  { label: 'Solidarité', Icone: HeartHandshake, couleur: 'text-snjk-red' },
  { label: 'Durabilité', Icone: Leaf, couleur: 'text-snjk-green' },
  { label: 'Inclusion', Icone: Users, couleur: 'text-snjk-orange' },
];

export default function Theme() {
  const { event: EVENT } = useContenu();
  return (
    <section id="theme" className="section pt-12 md:pt-16">
      <div className="container-snjk">
        <Reveal className="text-center">
          <p className="eyebrow">Édition {EVENT.annee}</p>
        </Reveal>

        <Reveal className="relative mx-auto mt-12 max-w-4xl" delai={100}>
          <h2 className="absolute -top-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border-4 border-snjk-navy bg-white px-7 py-1.5 text-xl font-black uppercase tracking-wide text-snjk-red shadow-md sm:-top-7 sm:text-2xl">
            Thème :
          </h2>
          <div className="card-snjk relative px-5 pb-10 pt-12 text-center sm:px-12 sm:pb-12 sm:pt-14">
            <Quote className="absolute left-4 top-4 h-8 w-8 text-snjk-yellow sm:left-6 sm:top-6 sm:h-10 sm:w-10" aria-hidden="true" />
            <p className="text-balance text-xl font-black leading-snug sm:text-3xl">
              <span className="surligne">{EVENT.theme.accroche}</span>
            </p>
            <p className="mt-4 text-balance text-2xl font-extrabold leading-snug sm:text-4xl">{EVENT.theme.suite}</p>
          </div>
        </Reveal>

        <Reveal as="ul" className="mt-12 flex flex-wrap justify-center gap-3" delai={200}>
          {MOTS_CLES.map(({ label, Icone, couleur }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border-2 border-snjk-navy bg-white px-5 py-2.5 text-base font-black uppercase tracking-wide shadow-sm"
            >
              <Icone className={`h-5 w-5 ${couleur}`} aria-hidden="true" />
              {label}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
