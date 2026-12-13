import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import FlagStripe from './FlagStripe';
import JySeraiButton from './JySeraiButton';
import BilletButton from './BilletButton';
import { WhatsAppIcon } from './BrandIcons';
import { useContenu } from '../data/contenu';
import { telHref, whatsappHref } from '../utils/content';

export const NAV_LIENS = [
  { label: 'Thème', ancre: 'theme' },
  { label: 'Programme', ancre: 'programme' },
  { label: 'Intervenants', ancre: 'intervenants' },
  { label: 'Partenaires', ancre: 'partenaires' },
  { label: 'Lieu', ancre: 'lieu' },
  { label: 'FAQ', ancre: 'faq' },
  { label: 'Contact', ancre: 'contact' },
];

export default function Navbar() {
  const { event: EVENT } = useContenu();
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);
  const boutonMenu = useRef(null);
  const boutonFermer = useRef(null);

  useEffect(() => {
    const surScroll = () => setDefile(window.scrollY > 8);
    surScroll();
    window.addEventListener('scroll', surScroll, { passive: true });
    return () => window.removeEventListener('scroll', surScroll);
  }, []);

  useEffect(() => {
    if (!ouvert) return undefined;
    document.body.style.overflow = 'hidden';
    boutonFermer.current?.focus();
    const echap = (e) => e.key === 'Escape' && setOuvert(false);
    document.addEventListener('keydown', echap);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', echap);
      boutonMenu.current?.focus({ preventScroll: true });
    };
  }, [ouvert]);

  const fermer = () => setOuvert(false);

  // Le panneau mobile est rendu HORS du <header> : le backdrop-filter du header
  // en ferait sinon le bloc conteneur de l’élément `fixed` (panneau limité à 64 px).
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-shadow duration-300 ${
          defile ? 'bg-white/90 shadow-[0_6px_24px_-12px_rgba(11,15,74,0.35)]' : 'bg-white/75'
        } backdrop-blur-md`}
      >
        <FlagStripe className="h-1" />
        <nav
          className="container-snjk flex h-16 items-center justify-between gap-3 md:h-20"
          aria-label="Navigation principale"
        >
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="SNJK 2026 – retour à l’accueil">
            <Logo className="h-10 w-11 md:h-12 md:w-[3.3rem]" eager />
            <span className="text-lg font-black leading-none tracking-tight md:text-xl">
              SNJK <span className="text-snjk-red">2026</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LIENS.map((lien) => (
              <li key={lien.ancre}>
                <Link
                  to={`/#${lien.ancre}`}
                  className="rounded-full px-3 py-2 text-sm font-bold text-snjk-navy/80 transition hover:bg-snjk-yellow/30 hover:text-snjk-navy"
                >
                  {lien.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <JySeraiButton size="sm" className="hidden min-[380px]:inline-flex" />
            <button
              ref={boutonMenu}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-snjk-navy text-snjk-navy transition hover:bg-snjk-navy hover:text-white lg:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={ouvert}
              aria-controls="menu-mobile"
              onClick={() => setOuvert(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {ouvert && (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex animate-fade-in flex-col overflow-y-auto bg-snjk-navy text-white lg:hidden"
        >
          <FlagStripe className="h-1" />
          <div className="container-snjk flex h-16 items-center justify-between">
            <span className="text-lg font-black">
              SNJK <span className="text-snjk-yellow">2026</span>
            </span>
            <button
              ref={boutonFermer}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/70 transition hover:bg-white hover:text-snjk-navy"
              aria-label="Fermer le menu"
              onClick={fermer}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="container-snjk mt-4 flex flex-col">
            {[{ label: 'Accueil', ancre: 'accueil' }, ...NAV_LIENS].map((lien) => (
              <li key={lien.ancre} className="border-b border-white/10">
                <Link
                  to={`/#${lien.ancre}`}
                  onClick={fermer}
                  className="flex items-center justify-between py-4 text-2xl font-black uppercase tracking-tight transition hover:text-snjk-yellow"
                >
                  {lien.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-white/10">
              <Link
                to="/partenaires"
                onClick={fermer}
                className="flex py-4 text-lg font-bold text-snjk-yellow transition hover:text-white"
              >
                Tous nos partenaires →
              </Link>
            </li>
          </ul>

          <div className="container-snjk mt-8 pb-10">
            <JySeraiButton size="full" />
            <BilletButton size="full" className="mt-3" />
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
              <a href={telHref(EVENT.contact.telephones[0])} className="btn-light px-4 py-2.5">
                <Phone className="h-4 w-4" aria-hidden="true" /> Appeler
              </a>
              <a
                href={whatsappHref(EVENT.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light px-4 py-2.5"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <a href={`mailto:${EVENT.contact.email}`} className="btn-light px-4 py-2.5">
                <Mail className="h-4 w-4" aria-hidden="true" /> E-mail
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
