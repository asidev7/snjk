import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BadgeCheck, Eye, Handshake, Mail, Phone, Sprout } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import PartnerLogo from '../components/PartnerLogo';
import StickyMobileCTA from '../components/StickyMobileCTA';
import { CATEGORIES } from '../data/partenaires';
import { useContenu } from '../data/contenu';
import { isTodo, telHref } from '../utils/content';

const RAISONS = [
  {
    Icone: Eye,
    titre: 'Visibilité auprès de la jeunesse',
    texte: 'Votre marque devant des centaines de jeunes de Kétou, de la diaspora et sur nos réseaux sociaux.',
  },
  {
    Icone: Sprout,
    titre: 'Impact local concret',
    texte: 'Contribuez directement à des actions solidaires et à des projets de développement pour Kétou.',
  },
  {
    Icone: BadgeCheck,
    titre: 'Image RSE renforcée',
    texte: 'Associez votre structure à un engagement citoyen, inclusif et durable reconnu localement.',
  },
];

const lienPartenaire = (p) => p.site || p.facebook || '';

function CartePartenaire({ partenaire }) {
  const lien = lienPartenaire(partenaire);
  const contenu = (
    <>
      <div className="flex items-center gap-4">
        <PartnerLogo partenaire={partenaire} taille="lg" />
        <h3 className="text-lg font-black uppercase leading-tight">{partenaire.nom}</h3>
      </div>
      {!isTodo(partenaire.description) && (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-snjk-navy/80">{partenaire.description}</p>
      )}
      {lien && (
        <span className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-snjk-yellow px-4 py-2 text-sm font-black transition group-hover:bg-snjk-navy group-hover:text-white">
          Visiter <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </>
  );
  const classes = 'card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-snjk-yellow';

  return lien ? (
    <a href={lien} target="_blank" rel="noopener noreferrer" className={classes}>
      {contenu}
    </a>
  ) : (
    <div className={classes}>{contenu}</div>
  );
}

export default function Partenaires() {
  const { event: EVENT, partenaires } = useContenu();
  const PARTENAIRES = partenaires.filter((p) => p?.nom);
  const [params, setParams] = useSearchParams();
  const filtre = params.get('categorie') ?? 'tous';

  useEffect(() => {
    const titrePrecedent = document.title;
    document.title = `Nos partenaires – ${EVENT.sigle} ${EVENT.annee}`;
    return () => {
      document.title = titrePrecedent;
    };
  }, [EVENT.sigle, EVENT.annee]);

  const categoriesRemplies = CATEGORIES.map((c) => ({
    ...c,
    partenaires: PARTENAIRES.filter((p) => p.categorie === c.id),
  })).filter((c) => c.partenaires.length > 0);

  const visibles = filtre === 'tous' ? categoriesRemplies : categoriesRemplies.filter((c) => c.id === filtre);

  const choisir = (id) => setParams(id === 'tous' ? {} : { categorie: id }, { replace: true, preventScrollReset: true });

  const pastille = (actif) =>
    `rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
      actif ? 'border-snjk-navy bg-snjk-navy text-white' : 'border-snjk-navy/15 bg-white hover:border-snjk-navy'
    }`;

  return (
    <>
      <section id="partenaires-hero" className="bg-white pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="container-snjk text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-snjk-navy/70 transition hover:text-snjk-navy">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour à l’accueil
          </Link>
          <h1 className="mt-6 text-4xl font-black uppercase leading-tight sm:text-6xl">
            Nos <span className="surligne">partenaires</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-snjk-navy/80">
            Le {EVENT.sigle} {EVENT.annee} existe grâce à l’engagement d’institutions, d’entreprises, de médias et de
            personnes qui croient en la jeunesse kétoise. Merci à chacun d’entre eux !
          </p>
        </div>
      </section>

      <section className="section pt-10 md:pt-14" aria-label="Liste des partenaires">
        <div className="container-snjk">
          {categoriesRemplies.length > 0 && (
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
              <button type="button" className={pastille(filtre === 'tous')} aria-pressed={filtre === 'tous'} onClick={() => choisir('tous')}>
                Tous ({PARTENAIRES.length})
              </button>
              {categoriesRemplies.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`shrink-0 ${pastille(filtre === c.id)}`}
                  aria-pressed={filtre === c.id}
                  onClick={() => choisir(c.id)}
                >
                  {c.court} ({c.partenaires.length})
                </button>
              ))}
            </div>
          )}

          <div className="mt-12 space-y-14">
            {visibles.map((c) => (
              <Reveal as="section" key={c.id} aria-labelledby={`cat-${c.id}`}>
                <h2 id={`cat-${c.id}`} className="flex items-center gap-3 text-xl font-black uppercase sm:text-2xl">
                  <span className="h-8 w-2 rounded-full bg-snjk-yellow" aria-hidden="true" />
                  {c.label}
                </h2>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {c.partenaires.map((p, i) => (
                    <li key={`${i}-${p.nom}`}>
                      <CartePartenaire partenaire={p} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            {visibles.length === 0 && (
              <p className="text-center font-bold text-snjk-navy/70">Aucun partenaire dans cette catégorie pour l’instant.</p>
            )}
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="devenir-partenaire">
        <div className="container-snjk">
          <SectionTitle
            eyebrow="Rejoignez l’aventure"
            avant="Devenir"
            surligne="partenaire"
            sousTitre="Entreprises, institutions, associations, médias : soutenez la 4ᵉ édition du SNJK."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {RAISONS.map(({ Icone, titre, texte }, i) => (
              <Reveal as="li" key={titre} delai={i * 100}>
                <div className="card h-full p-6">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-snjk-yellow">
                    <Icone className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-black uppercase leading-tight">{titre}</h3>
                  <p className="mt-2 text-snjk-navy/80">{texte}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal className="card-snjk mx-auto mt-14 max-w-3xl p-6 text-center sm:p-10">
            <h3 id="devenir-partenaire" className="text-2xl font-black uppercase">
              Parlons de votre soutien
            </h3>
            <p className="mt-3 text-snjk-navy/80">
              Remplissez le formulaire partenaires ou contactez directement le comité d’organisation.
            </p>
            <a
              href={EVENT.liens.devenirPartenaire}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 px-8 py-4 text-lg"
            >
              <Handshake className="h-5 w-5" aria-hidden="true" />
              Devenir partenaire
            </a>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm font-bold sm:flex-row sm:flex-wrap">
              {EVENT.contact.telephones.filter(Boolean).map((tel) => (
                <a key={tel} href={telHref(tel)} className="inline-flex items-center gap-2 rounded-full bg-snjk-light px-4 py-2 tabular-nums transition hover:bg-snjk-yellow">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {tel}
                </a>
              ))}
              <a
                href={`mailto:${EVENT.contact.email}?subject=${encodeURIComponent('Partenariat SNJK 2026')}`}
                className="inline-flex items-center gap-2 break-all rounded-full bg-snjk-light px-4 py-2 transition hover:bg-snjk-yellow"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {EVENT.contact.email}
              </a>
            </div>
          </Reveal>

          <div className="mt-12 text-center">
            <Link to="/" className="btn-outline px-6 py-3.5">
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              Retour à l’accueil
            </Link>
          </div>
        </div>
      </section>

      <StickyMobileCTA idObserve="partenaires-hero" />
    </>
  );
}
