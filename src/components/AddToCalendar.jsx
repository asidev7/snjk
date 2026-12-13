import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, ChevronDown, Download } from 'lucide-react';
import { lienGoogleAgenda, telechargerICS } from '../utils/calendar';
import { useContenu } from '../data/contenu';

/** Bouton « Ajouter à mon agenda » : Google Agenda ou fichier .ics. */
export default function AddToCalendar({ className = '' }) {
  const { event } = useContenu();
  const [ouvert, setOuvert] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ouvert) return undefined;
    const clicExterieur = (e) => {
      if (!ref.current?.contains(e.target)) setOuvert(false);
    };
    const echap = (e) => {
      if (e.key === 'Escape') setOuvert(false);
    };
    document.addEventListener('pointerdown', clicExterieur);
    document.addEventListener('keydown', echap);
    return () => {
      document.removeEventListener('pointerdown', clicExterieur);
      document.removeEventListener('keydown', echap);
    };
  }, [ouvert]);

  const option =
    'flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-bold text-snjk-navy transition hover:bg-snjk-yellow/30 focus-visible:bg-snjk-yellow/30';

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        className="btn-outline w-full px-6 py-3.5 text-base"
        aria-expanded={ouvert}
        aria-controls="menu-agenda"
        onClick={() => setOuvert((o) => !o)}
      >
        <CalendarPlus className="h-5 w-5" aria-hidden="true" />
        Ajouter à mon agenda
        <ChevronDown className={`h-4 w-4 transition ${ouvert ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {ouvert && (
        <div
          id="menu-agenda"
          className="absolute left-1/2 top-full z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 animate-fade-in overflow-hidden rounded-2xl border-2 border-snjk-navy bg-white shadow-xl"
        >
          <a
            href={lienGoogleAgenda(event)}
            target="_blank"
            rel="noopener noreferrer"
            className={option}
            onClick={() => setOuvert(false)}
          >
            <CalendarPlus className="h-5 w-5 text-snjk-green" aria-hidden="true" />
            Google Agenda
          </a>
          <button
            type="button"
            className={`${option} border-t border-snjk-navy/10`}
            onClick={() => {
              telechargerICS(event);
              setOuvert(false);
            }}
          >
            <Download className="h-5 w-5 text-snjk-red" aria-hidden="true" />
            Apple, Outlook… (fichier .ics)
          </button>
        </div>
      )}
    </div>
  );
}
