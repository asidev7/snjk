import { useRef, useState } from 'react';
import { Award, DoorOpen, HeartHandshake, Lightbulb, MessagesSquare, Mic, Music } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { useContenu } from '../data/contenu';
import { dateCourte, periode } from '../utils/dates';

const TYPES = {
  accueil: { label: 'Accueil', Icone: DoorOpen, classes: 'bg-slate-100 text-snjk-navy' },
  ceremonie: { label: 'Cérémonie', Icone: Award, classes: 'bg-snjk-yellow/40 text-snjk-navy' },
  conference: { label: 'Conférence', Icone: Mic, classes: 'bg-snjk-navy text-white' },
  panel: { label: 'Panel', Icone: MessagesSquare, classes: 'bg-indigo-100 text-indigo-900' },
  atelier: { label: 'Atelier', Icone: Lightbulb, classes: 'bg-orange-100 text-orange-900' },
  solidarite: { label: 'Solidarité', Icone: HeartHandshake, classes: 'bg-green-100 text-green-900' },
  culture: { label: 'Culture', Icone: Music, classes: 'bg-red-100 text-red-900' },
};

// Pendant le sommet, l’onglet du jour est ouvert par défaut.
function jourParDefaut(debut, nbJours) {
  const minuit = new Date(`${debut.slice(0, 10)}T00:00:00+01:00`).getTime();
  const index = Math.floor((Date.now() - minuit) / 864e5);
  return index >= 0 && index < nbJours ? index : 0;
}

function TypeBadge({ type }) {
  const t = TYPES[type] ?? TYPES.conference;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${t.classes}`}>
      <t.Icone className="h-3.5 w-3.5" aria-hidden="true" />
      {t.label}
    </span>
  );
}

export default function Programme() {
  const { programme: PROGRAMME, event } = useContenu();
  const [choix, setActif] = useState(() => jourParDefaut(event.dates.debut, PROGRAMME.length));
  const actif = Math.min(choix, Math.max(PROGRAMME.length - 1, 0));
  const onglets = useRef([]);

  const clavier = (e) => {
    const sens = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    let suivant;
    if (sens) suivant = (actif + sens + PROGRAMME.length) % PROGRAMME.length;
    else if (e.key === 'Home') suivant = 0;
    else if (e.key === 'End') suivant = PROGRAMME.length - 1;
    else return;
    e.preventDefault();
    setActif(suivant);
    onglets.current[suivant]?.focus();
  };

  const jour = PROGRAMME[actif];
  if (!jour) return null;

  return (
    <section id="programme" className="section bg-white">
      <div className="container-snjk">
        <SectionTitle
          eyebrow={periode(event.dates.debut, event.dates.fin)}
          avant="Le"
          surligne="programme"
          sousTitre="Trois jours de conférences, d’ateliers, d’actions solidaires et de culture."
        />

        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div
            role="tablist"
            aria-label="Jours du sommet"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:justify-center sm:px-0"
            onKeyDown={clavier}
          >
            {PROGRAMME.map((j, i) => {
              const selectionne = i === actif;
              return (
                <button
                  key={i}
                  ref={(el) => (onglets.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`onglet-${i}`}
                  aria-selected={selectionne}
                  aria-controls={`panneau-${i}`}
                  tabIndex={selectionne ? 0 : -1}
                  onClick={() => setActif(i)}
                  className={`flex shrink-0 flex-col items-start rounded-2xl border-[3px] px-5 py-3 text-left transition ${
                    selectionne
                      ? 'border-snjk-navy bg-snjk-navy text-white shadow-lg'
                      : 'border-snjk-navy/15 bg-white text-snjk-navy hover:border-snjk-navy'
                  }`}
                >
                  <span className={`text-lg font-black uppercase ${selectionne ? 'text-snjk-yellow' : ''}`}>{j.jour}</span>
                  <span className="text-sm font-medium">{dateCourte(j.date)}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panneau-${actif}`}
            aria-labelledby={`onglet-${actif}`}
            tabIndex={0}
            className="mt-6 rounded-3xl bg-snjk-light p-5 sm:p-8"
          >
            <div className="mb-6">
              <p className="text-sm font-bold uppercase tracking-wider text-snjk-red">{jour.date}</p>
              <h3 className="mt-1 text-2xl font-black uppercase sm:text-3xl">{jour.titre}</h3>
            </div>

            <ol key={actif} className="animate-fade-in">
              {(jour.activites ?? []).map((a, i) => (
                <li key={i} className="grid grid-cols-[3.75rem_1fr] gap-3 sm:grid-cols-[5rem_1fr] sm:gap-5">
                  <time className="pt-4 text-right text-base font-black tabular-nums sm:text-lg">{a.heure}</time>
                  <div className={`relative border-l-4 border-snjk-yellow pl-5 sm:pl-7 ${i < jour.activites.length - 1 ? 'pb-4' : ''}`}>
                    <span
                      className="absolute -left-[0.7rem] top-5 h-4 w-4 rounded-full border-4 border-snjk-navy bg-snjk-yellow"
                      aria-hidden="true"
                    />
                    <div className="rounded-2xl border border-snjk-navy/10 bg-white p-4 shadow-sm">
                      <TypeBadge type={a.type} />
                      <p className="mt-2 font-bold leading-snug sm:text-lg">{a.titre}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-4 text-center text-sm italic text-snjk-navy/70">Programme susceptible d’être modifié.</p>
        </Reveal>
      </div>
    </section>
  );
}
