import { Link } from 'react-router-dom';
import { ListChecks, MapPin, Ticket } from 'lucide-react';
import Logo from './Logo';
import Countdown from './Countdown';
import JySeraiButton from './JySeraiButton';
import AddToCalendar from './AddToCalendar';
import BilletButton from './BilletButton';
import Edition from './Edition';
import { useContenu } from '../data/contenu';
import { lieuCourt } from '../utils/content';
import { annee, moisCourt, numerosJours, periode } from '../utils/dates';

export default function Hero() {
  const { event } = useContenu();
  const { debut, fin } = event.dates;
  return (
    <section id="accueil" className="relative bg-white pt-24 md:pt-32">
      {/* Décor : halos aux couleurs du drapeau + losanges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(253,185,19,0.35),transparent_65%)]" />
        <div className="absolute -right-32 top-48 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(30,142,62,0.18),transparent_65%)]" />
        <div className="absolute bottom-24 left-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(225,37,27,0.10),transparent_65%)]" />
      </div>

      <div className="container-snjk relative flex flex-col items-center pb-12 text-center md:pb-16">
        <Logo className="h-36 w-[10.4rem] drop-shadow-xl sm:h-48 sm:w-[13.9rem]" eager />

        <h1 className="mt-6 text-balance text-[1.65rem] font-black uppercase leading-[1.15] text-snjk-navy min-[400px]:text-3xl sm:text-5xl lg:text-6xl">
          <span className="block">Sommet National de</span>
          <span className="mt-1 block sm:mt-2">
            la <span className="surligne">Jeunesse Kétoise</span>
          </span>
        </h1>

        <p className="mt-3 translate-x-6 font-hand text-4xl font-bold text-snjk-red sm:translate-x-24 sm:text-5xl">
          <span className="inline-block -rotate-6 motion-safe:animate-wiggle">
            <Edition texte={event.edition} />
          </span>
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <p className="sr-only">Du {periode(debut, fin)}</p>
          <span
            className="text-[2.6rem] font-black leading-none tracking-tight text-snjk-green sm:text-7xl"
            aria-hidden="true"
          >
            {numerosJours(debut, fin)}
          </span>
          <span
            className="rotate-3 rounded-2xl bg-snjk-orange px-3 py-2 text-left text-lg font-black uppercase leading-none text-snjk-navy shadow-md sm:px-4 sm:text-2xl"
            aria-hidden="true"
          >
            {moisCourt(debut)}
            <br />
            {annee(debut)}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <p className="inline-flex items-center gap-2 rounded-full bg-snjk-light px-4 py-2 font-bold">
            <MapPin className="h-5 w-5 text-snjk-red" aria-hidden="true" />
            {lieuCourt(event.lieu)}
          </p>
          <p className="inline-flex items-center gap-2 rounded-full bg-snjk-green-dark px-4 py-2 font-black uppercase tracking-wide text-white">
            <Ticket className="h-5 w-5" aria-hidden="true" />
            Entrée gratuite
          </p>
        </div>

        <Countdown className="mt-8 w-full max-w-md" />

        <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
          <JySeraiButton size="lg" />
          <BilletButton size="lg" />
          <Link to="/#programme" className="btn-outline px-6 py-3.5 text-base">
            <ListChecks className="h-5 w-5" aria-hidden="true" />
            Voir le programme
          </Link>
          <AddToCalendar />
        </div>
      </div>

      {/* Courbe jaune + navy (reprise de la vague de l’affiche) */}
      <svg
        className="relative block h-16 w-full sm:h-24 md:h-28"
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,46 C320,132 760,-12 1440,66 L1440,140 L0,140 Z" fill="#FDB913" />
        <path d="M0,74 C340,148 790,16 1440,92 L1440,140 L0,140 Z" fill="#0B0F4A" />
        <path d="M0,104 C360,152 820,54 1440,118 L1440,140 L0,140 Z" fill="#F2F3F7" />
      </svg>
    </section>
  );
}
