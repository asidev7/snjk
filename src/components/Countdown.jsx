import { useEffect, useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { useContenu } from '../data/contenu';

const UNITES = [
  ['jours', 'jour', 'jours'],
  ['heures', 'heure', 'heures'],
  ['minutes', 'minute', 'minutes'],
  ['secondes', 'seconde', 'secondes'],
];

function calculer(maintenant, DEBUT, FIN) {
  if (maintenant >= FIN) return { phase: 'apres' };
  if (maintenant >= DEBUT) return { phase: 'pendant' };
  const reste = DEBUT - maintenant;
  return {
    phase: 'avant',
    jours: Math.floor(reste / 864e5),
    heures: Math.floor(reste / 36e5) % 24,
    minutes: Math.floor(reste / 6e4) % 60,
    secondes: Math.floor(reste / 1e3) % 60,
  };
}

/** Compte à rebours jusqu’au 25/12/2026 08h00 (UTC+1). */
export default function Countdown({ className = '' }) {
  const { dates } = useContenu().event;
  const [maintenant, setMaintenant] = useState(() => Date.now());
  const t = calculer(maintenant, new Date(dates.debut).getTime(), new Date(dates.fin).getTime());

  useEffect(() => {
    if (t.phase === 'apres') return undefined;
    const minuteur = setInterval(() => setMaintenant(Date.now()), 1000);
    return () => clearInterval(minuteur);
  }, [t.phase]);

  if (t.phase !== 'avant') {
    return (
      <div className={`flex items-center justify-center gap-3 rounded-2xl bg-snjk-navy px-5 py-4 text-white ${className}`}>
        {t.phase === 'pendant' ? (
          <>
            <span className="relative flex h-3 w-3" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-snjk-green opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-snjk-green" />
            </span>
            <p className="font-black uppercase">Le sommet est en cours !</p>
          </>
        ) : (
          <>
            <PartyPopper className="h-6 w-6 shrink-0 text-snjk-yellow" aria-hidden="true" />
            <p className="font-black">
              Merci à tous ! Rendez-vous pour la prochaine édition
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-snjk-navy/70">Le sommet commence dans</p>
      <p className="sr-only">
        {t.jours} jours, {t.heures} heures et {t.minutes} minutes
      </p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
        {UNITES.map(([cle, singulier, pluriel]) => (
          <div key={cle} className="rounded-2xl bg-snjk-navy px-1 py-3 text-center shadow-lg shadow-snjk-navy/20 sm:py-4">
            <span className="block text-2xl font-black tabular-nums leading-none text-white sm:text-4xl">
              {String(t[cle]).padStart(2, '0')}
            </span>
            <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-wider text-snjk-yellow sm:text-xs">
              {t[cle] > 1 ? pluriel : singulier}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
