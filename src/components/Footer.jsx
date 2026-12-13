import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import Logo from './Logo';
import FlagStripe from './FlagStripe';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons';
import { NAV_LIENS } from './Navbar';
import { useContenu } from '../data/contenu';
import { isTodo, telHref, whatsappHref } from '../utils/content';

export default function Footer() {
  const { event: EVENT } = useContenu();
  const { contact, liens } = EVENT;
  const lien = 'transition hover:text-snjk-yellow';

  return (
    <footer className="bg-[#070a36] text-white/80">
      <FlagStripe className="h-1.5" />
      <div className="container-snjk grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <div className="flex items-center gap-3">
            <Logo className="h-14 w-16" />
            <div>
              <p className="text-xl font-black text-white">
                {EVENT.sigle} {EVENT.annee}
              </p>
              <p className="text-sm font-medium">
                {EVENT.nom} · {EVENT.edition}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md font-hand text-2xl font-bold leading-snug text-snjk-yellow">« {EVENT.slogan} »</p>
        </div>

        <nav aria-label="Liens rapides">
          <h2 className="text-sm font-black uppercase tracking-widest text-white">Liens rapides</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium sm:grid-cols-1">
            {NAV_LIENS.map((l) => (
              <li key={l.ancre}>
                <Link to={`/#${l.ancre}`} className={lien}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/partenaires" className={lien}>
                Tous les partenaires
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-black uppercase tracking-widest text-white">Contacts</h2>
          <ul className="mt-4 space-y-3 text-sm font-medium">
            {contact.telephones.filter(Boolean).map((tel) => (
              <li key={tel}>
                <a href={telHref(tel)} className={`inline-flex items-center gap-2 tabular-nums ${lien}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" /> {tel}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} className={`inline-flex items-center gap-2 break-all ${lien}`}>
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref(contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${lien}`}
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </li>
            {!isTodo(liens.facebook) && (
              <li>
                <a href={liens.facebook} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${lien}`}>
                  <FacebookIcon className="h-4 w-4" /> {contact.facebookNom}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-snjk flex flex-col gap-2 pb-28 pt-6 text-xs text-white/70 sm:flex-row sm:justify-between md:pb-6">
          <p>© {EVENT.annee} SNJK — Tous droits réservés</p>
          <p>
            Site réalisé par{' '}
            <a href="https://asitechsolution.com" target="_blank" rel="noopener noreferrer" className="font-bold underline-offset-2 hover:text-snjk-yellow hover:underline">
              ASITECH SOLUTION
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
