import { useEffect, useState } from 'react';
import JySeraiButton from './JySeraiButton';
import { WhatsAppIcon } from './BrandIcons';
import { useContenu } from '../data/contenu';
import { whatsappHref } from '../utils/content';

/** Barre fixe « J’Y SERAI » sur mobile, visible une fois la section `idObserve` dépassée. */
export default function StickyMobileCTA({ idObserve = 'accueil' }) {
  const { contact } = useContenu().event;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById(idObserve);
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observateur = new IntersectionObserver(([entree]) => setVisible(!entree.isIntersecting));
    observateur.observe(el);
    return () => observateur.disconnect();
  }, [idObserve]);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-snjk-navy/10 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-12px_rgba(11,15,74,0.35)] backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <div className="flex items-center gap-2">
        <JySeraiButton size="full" className="flex-1" tabIndex={visible ? 0 : -1} />
        <a
          href={whatsappHref(contact.whatsapp, 'Bonjour, je vous contacte au sujet du SNJK 2026.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Écrire au comité sur WhatsApp"
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full bg-snjk-green-dark text-white shadow-lg transition hover:bg-snjk-green"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}
