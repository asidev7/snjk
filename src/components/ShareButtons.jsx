import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Link2, Share2 } from 'lucide-react';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons';
import { useContenu } from '../data/contenu';
import { datesCourtes } from '../utils/dates';

const messagePartage = (e) =>
  `🇧🇯 ${e.sigle} ${e.annee} – ${e.edition} | ${datesCourtes(e.dates.debut, e.dates.fin)} à ${e.lieu.ville}. Thème : ${e.theme.accroche.replace(/\s*:\s*$/, '')}. Je serai là, et toi ? 👉 ${e.siteUrl}`;

async function copier(texte) {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    // Repli pour les navigateurs sans API Presse-papiers (http, vieux Android)
    const zone = document.createElement('textarea');
    zone.value = texte;
    zone.setAttribute('readonly', '');
    zone.style.position = 'fixed';
    zone.style.opacity = '0';
    document.body.appendChild(zone);
    zone.select();
    const ok = document.execCommand('copy');
    zone.remove();
    return ok;
  }
}

export default function ShareButtons({ className = '' }) {
  const { event: EVENT } = useContenu();
  const MESSAGE = messagePartage(EVENT);
  const [toast, setToast] = useState('');
  const [partageNatif, setPartageNatif] = useState(false);

  useEffect(() => setPartageNatif(typeof navigator.share === 'function'), []);

  useEffect(() => {
    if (!toast) return undefined;
    const minuteur = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(minuteur);
  }, [toast]);

  const copierLien = async () => {
    setToast((await copier(EVENT.siteUrl)) ? 'Lien copié !' : 'Impossible de copier le lien');
  };

  const partager = async () => {
    try {
      await navigator.share({
        title: 'SNJK 2026',
        text: MESSAGE.replace(EVENT.siteUrl, '').trim(),
        url: EVENT.siteUrl,
      });
    } catch {
      /* partage annulé */
    }
  };

  const bouton = 'btn px-5 py-3 text-sm';

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(MESSAGE)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${bouton} bg-snjk-green-dark text-white hover:bg-snjk-green`}
        >
          <WhatsAppIcon /> WhatsApp
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(EVENT.siteUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${bouton} bg-[#1559c9] text-white hover:bg-[#0f4aab]`}
        >
          <FacebookIcon /> Facebook
        </a>
        <button
          type="button"
          onClick={copierLien}
          className={`${bouton} border-2 border-snjk-navy bg-white text-snjk-navy`}
        >
          <Link2 className="h-5 w-5" aria-hidden="true" /> Copier le lien
        </button>
        {partageNatif && (
          <button
            type="button"
            onClick={partager}
            className={`${bouton} border-2 border-snjk-navy bg-white text-snjk-navy`}
          >
            <Share2 className="h-5 w-5" aria-hidden="true" /> Partager…
          </button>
        )}
      </div>

      {/* Toast rendu dans <body> : aucun parent transformé ne peut décaler sa position fixe. */}
      {createPortal(
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 transition duration-300 md:bottom-8 ${
            toast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          {toast && (
            <p className="inline-flex items-center gap-2 rounded-full bg-snjk-navy px-5 py-3 font-bold text-white shadow-2xl">
              <Check className="h-5 w-5 text-snjk-yellow" aria-hidden="true" />
              {toast}
            </p>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
