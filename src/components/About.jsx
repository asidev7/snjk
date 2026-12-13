import { History } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { useContenu } from '../data/contenu';
import { isTodo } from '../utils/content';

export default function About() {
  const { event: EVENT } = useContenu();
  return (
    <section id="apropos" className="section bg-white">
      <div className="container-snjk grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-3">
          <SectionTitle eyebrow="À propos" avant="C’est quoi le" surligne="SNJK ?" centre={false} />
          <Reveal as="p" className="mt-6 text-lg leading-relaxed text-snjk-navy/85" delai={100}>
            {EVENT.presentation}
          </Reveal>
          <Reveal
            as="blockquote"
            className="mt-8 border-l-4 border-snjk-red pl-5 font-hand text-3xl font-bold leading-tight text-snjk-navy sm:text-4xl"
            delai={200}
          >
            « {EVENT.slogan} »
          </Reveal>
        </div>

        <Reveal className="lg:col-span-2" delai={150}>
          <div className="card-snjk p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-black uppercase">
              <History className="h-5 w-5 text-snjk-red" aria-hidden="true" />
              Les éditions
            </h3>
            <ol className="relative mt-6 space-y-5 border-l-4 border-snjk-yellow pl-6">
              {EVENT.editions.map((ed) => (
                <li key={ed.numero} className="relative">
                  <span
                    className={`absolute -left-[2.15rem] top-1 h-5 w-5 rounded-full border-4 ${
                      ed.actuelle ? 'border-snjk-navy bg-snjk-yellow' : 'border-snjk-yellow bg-white'
                    }`}
                    aria-hidden="true"
                  />
                  <p className={`font-black ${ed.actuelle ? 'text-xl' : 'text-base text-snjk-navy/80'}`}>
                    <span className={ed.actuelle ? 'surligne' : ''}>{ed.numero} édition</span>
                    {!isTodo(ed.annee) && <span className="ml-2 font-bold text-snjk-red">{ed.annee}</span>}
                  </p>
                  {!isTodo(ed.theme) && <p className="mt-1 text-sm text-snjk-navy/75">{ed.theme}</p>}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
