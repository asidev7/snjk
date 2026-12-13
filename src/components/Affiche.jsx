import { useEffect, useState } from 'react';
import { Download, MapPin, X, ZoomIn } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import ShareButtons from './ShareButtons';
import { LogoMark } from './Logo';
import FlagStripe from './FlagStripe';
import Edition from './Edition';
import { useContenu } from '../data/contenu';
import { moisCourt, numerosJours, periode } from '../utils/dates';

/** Affiche « maquette » affichée tant que le vrai fichier n’est pas déposé dans public/. */
function AffichePlaceholder({ EVENT }) {
  return (
    <div className="flex aspect-[4/5] w-full flex-col items-center justify-between overflow-hidden rounded-3xl bg-white p-6 text-center sm:p-8">
      <FlagStripe className="h-1.5 rounded-full" />
      <div className="flex flex-col items-center">
        <LogoMark className="h-24 w-28" />
        <p className="mt-4 text-xl font-black uppercase leading-tight sm:text-2xl">
          Sommet National de la <span className="surligne">Jeunesse Kétoise</span>
        </p>
        <p className="mt-2 font-hand text-3xl font-bold text-snjk-red">
          <Edition texte={EVENT.edition} />
        </p>
      </div>
      <p className="text-sm font-bold text-snjk-navy/80">
        {EVENT.theme.accroche} {EVENT.theme.suite}
      </p>
      <div>
        <p className="text-4xl font-black text-snjk-green">{numerosJours(EVENT.dates.debut, EVENT.dates.fin)}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-sm font-bold uppercase">
          <MapPin className="h-4 w-4 text-snjk-red" aria-hidden="true" /> {moisCourt(EVENT.dates.debut)} {EVENT.annee} · {EVENT.lieu.ville}
        </p>
      </div>
    </div>
  );
}

export default function Affiche() {
  const { event: EVENT } = useContenu();
  const AFFICHE = EVENT.affiche || '/affiche-snjk-2026.jpg';
  const ALT = `Affiche officielle du ${EVENT.sigle} ${EVENT.annee} – du ${periode(EVENT.dates.debut, EVENT.dates.fin)} à ${EVENT.lieu.ville}`;
  const [statut, setStatut] = useState('chargement');
  const [afficheChargee, setAfficheChargee] = useState(AFFICHE);
  if (afficheChargee !== AFFICHE) {
    setAfficheChargee(AFFICHE);
    setStatut('chargement');
  }
  const [plein, setPlein] = useState(false);
  const disponible = statut === 'ok';

  useEffect(() => {
    if (!plein) return undefined;
    document.body.style.overflow = 'hidden';
    const echap = (e) => e.key === 'Escape' && setPlein(false);
    document.addEventListener('keydown', echap);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', echap);
    };
  }, [plein]);

  return (
    <section id="affiche" className="section bg-white">
      <div className="container-snjk grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="mx-auto w-full max-w-md">
          <div className="card-snjk overflow-hidden p-0">
            {!disponible && <AffichePlaceholder EVENT={EVENT} />}
            {statut !== 'erreur' && (
              <button
                type="button"
                onClick={() => setPlein(true)}
                className={disponible ? 'group relative block w-full' : 'sr-only'}
                aria-label="Agrandir l’affiche"
                aria-hidden={!disponible || undefined}
                tabIndex={disponible ? 0 : -1}
              >
                <img
                  src={AFFICHE}
                  alt={ALT}
                  loading="lazy"
                  decoding="async"
                  onLoad={(e) => setStatut(e.currentTarget.naturalWidth > 0 ? 'ok' : 'erreur')}
                  onError={() => setStatut('erreur')}
                  className="block h-auto w-full"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-snjk-navy/90 px-3 py-2 text-xs font-bold text-white opacity-90 transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" /> Agrandir
                </span>
              </button>
            )}
          </div>
        </Reveal>

        <div>
          <SectionTitle
            eyebrow="À partager sans modération"
            avant="L’affiche"
            surligne="officielle"
            sousTitre="Télécharge l’affiche, partage-la dans tes groupes WhatsApp et sur Facebook : plus on est nombreux, plus on agit !"
            centre={false}
          />
          <Reveal className="mt-8 space-y-6" delai={100}>
            {disponible ? (
              <a href={AFFICHE} download={`affiche-snjk-${EVENT.annee}.jpg`} className="btn-primary px-6 py-3.5">
                <Download className="h-5 w-5" aria-hidden="true" />
                Télécharger l’affiche
              </a>
            ) : (
              <p className="inline-flex rounded-full bg-snjk-light px-4 py-2 text-sm font-bold text-snjk-navy/80">
                Affiche haute définition disponible très bientôt.
              </p>
            )}
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-snjk-navy/70">Partager le site</p>
              <ShareButtons />
            </div>
          </Reveal>
        </div>
      </div>

      {plein && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Affiche officielle en plein écran"
          className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-black/90 p-4"
          onClick={() => setPlein(false)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-snjk-navy shadow-lg"
            aria-label="Fermer"
            autoFocus
            onClick={() => setPlein(false)}
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <img src={AFFICHE} alt={ALT} className="max-h-full max-w-full rounded-xl object-contain" />
        </div>
      )}
    </section>
  );
}
