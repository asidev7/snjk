import { Building2, MapPin, Navigation } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { useContenu } from '../data/contenu';
import { isTodo } from '../utils/content';
import { heure, periode } from '../utils/dates';

export default function Lieu() {
  const { event: EVENT } = useContenu();
  const { lieu } = EVENT;
  const lieuConnu = !isTodo(lieu.nom);

  return (
    <section id="lieu" className="section">
      <div className="container-snjk">
        <SectionTitle eyebrow="Rendez-vous à Kétou" avant="Le" surligne="lieu" apres="du sommet" />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="card-snjk flex h-full flex-col p-6 sm:p-8">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-snjk-red text-white">
                <MapPin className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-black uppercase leading-tight">
                {lieuConnu ? lieu.nom : lieu.ville}
              </h3>
              {!lieuConnu && (
                <p className="mt-2 text-sm font-bold text-snjk-red">Lieu exact communiqué très bientôt.</p>
              )}
              <dl className="mt-6 space-y-3 text-base">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 shrink-0 text-snjk-navy/60" aria-hidden="true" />
                  <dt className="sr-only">Ville</dt>
                  <dd className="font-bold">{lieu.ville}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-snjk-navy/60" aria-hidden="true" />
                  <dt className="sr-only">Département et pays</dt>
                  <dd>
                    Département du {lieu.departement}, {lieu.pays}
                  </dd>
                </div>
              </dl>
              <p className="mt-6 rounded-2xl bg-snjk-light p-4 text-sm font-medium">
                <strong>Du {periode(EVENT.dates.debut, EVENT.dates.fin)}</strong>
                <br />
                Accueil des participants dès {heure(EVENT.dates.debut)}.
              </p>
              <div className="mt-auto pt-8">
                <a href={lieu.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full px-6 py-3.5">
                  <Navigation className="h-5 w-5" aria-hidden="true" />
                  Ouvrir l’itinéraire
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delai={100}>
            <div className="h-80 overflow-hidden rounded-3xl border-4 border-snjk-navy bg-snjk-navy/5 shadow-xl sm:h-96 lg:h-full lg:min-h-[28rem]">
              <iframe
                title={`Carte : ${lieuConnu ? `${lieu.nom}, ` : ''}${lieu.ville}, ${lieu.pays}`}
                src={lieu.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
