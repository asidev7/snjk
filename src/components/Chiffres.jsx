import { useEffect, useRef, useState } from 'react';
import FlagStripe from './FlagStripe';
import { useContenu } from '../data/contenu';

/** Compteur animé de 0 à `valeur` quand il devient visible. */
function Compteur({ valeur, suffixe = '' }) {
  const ref = useRef(null);
  const [affiche, setAffiche] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduit || !('IntersectionObserver' in window)) {
      setAffiche(valeur);
      return undefined;
    }
    let frame;
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return;
        observateur.disconnect();
        const debut = performance.now();
        const duree = 1600;
        const pas = (t) => {
          const p = Math.min((t - debut) / duree, 1);
          setAffiche(Math.round(valeur * (1 - (1 - p) ** 3)));
          if (p < 1) frame = requestAnimationFrame(pas);
        };
        frame = requestAnimationFrame(pas);
      },
      { threshold: 0.4 },
    );
    observateur.observe(el);
    return () => {
      observateur.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [valeur]);

  return (
    <span ref={ref} className="tabular-nums">
      {affiche}
      {suffixe}
    </span>
  );
}

export default function Chiffres() {
  const { chiffres } = useContenu().event;
  if (!chiffres?.length) return null;
  return (
    <section aria-label="Le SNJK en chiffres" className="relative bg-snjk-navy text-white">
      <FlagStripe className="h-1.5" />
      <div className="container-snjk py-14 md:py-20">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 text-center md:grid-flow-col md:auto-cols-fr">
          {chiffres.map((c, i) => (
            <li key={i}>
              <p className="text-5xl font-black text-snjk-yellow sm:text-6xl">
                <Compteur valeur={Number(c.valeur) || 0} suffixe={c.suffixe} />
              </p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wider text-white/85 sm:text-base">{c.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
