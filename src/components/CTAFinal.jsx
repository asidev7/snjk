import Reveal from './Reveal';
import JySeraiButton from './JySeraiButton';
import { useContenu } from '../data/contenu';
import { periode } from '../utils/dates';

// « Jeune de Kétou, le développement de Kétou, c’est nous ! » → la fin (après la dernière virgule) est surlignée.
function decouper(slogan) {
  const i = slogan.lastIndexOf(',');
  return i === -1 ? [slogan, ''] : [slogan.slice(0, i + 1), slogan.slice(i + 1).trim()];
}

export default function CTAFinal() {
  const { event } = useContenu();
  const [debut, fin] = decouper(event.slogan || '');

  return (
    <section aria-labelledby="cta-titre" className="relative overflow-hidden bg-snjk-navy text-white">
      {/* Triangles décoratifs, en écho au logo */}
      <svg className="pointer-events-none absolute -left-16 -top-10 h-64 w-64 text-snjk-yellow/10" viewBox="0 0 100 90" aria-hidden="true">
        <path d="M50 0 L100 90 H0 Z" fill="currentColor" />
      </svg>
      <svg className="pointer-events-none absolute -bottom-16 -right-10 h-72 w-72 text-white/5" viewBox="0 0 100 90" aria-hidden="true">
        <path d="M50 0 L100 90 H0 Z" fill="currentColor" />
      </svg>

      <Reveal className="container-snjk relative py-20 text-center md:py-28">
        <h2 id="cta-titre" className="mx-auto max-w-4xl text-balance text-3xl font-black uppercase leading-tight sm:text-5xl lg:text-6xl">
          {debut} {fin && <span className="surligne">{fin}</span>}
        </h2>
        <p className="mt-6 text-lg font-medium text-white/85 sm:text-xl">
          Rejoins-nous du {periode(event.dates.debut, event.dates.fin)}.
        </p>
        <div className="mt-10 flex justify-center">
          <JySeraiButton size="lg" className="px-12 py-5 text-xl" />
        </div>
      </Reveal>
    </section>
  );
}
