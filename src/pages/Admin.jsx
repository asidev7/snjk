import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ExternalLink, Loader2, LogOut, RotateCcw, Save } from 'lucide-react';
import Logo from '../components/Logo';
import FlagStripe from '../components/FlagStripe';
import { Bloc, Case, Choix, Image, Liste, Texte, Zone } from '../components/admin/Champs';
import { fusionner, recupererContenu } from '../data/contenu';
import { CATEGORIES } from '../data/partenaires';
import { depuisChampDate, versChampDate } from '../utils/dates';

const CLE_SESSION = 'snjk-admin-session';

const ONGLETS = [
  { id: 'general', label: 'Général' },
  { id: 'programme', label: 'Programme' },
  { id: 'intervenants', label: 'Intervenants' },
  { id: 'partenaires', label: 'Partenaires' },
  { id: 'faq', label: 'FAQ' },
  { id: 'plus', label: 'Objectifs & chiffres' },
];

const TYPES_ACTIVITE = [
  { valeur: 'accueil', label: 'Accueil' },
  { valeur: 'ceremonie', label: 'Cérémonie' },
  { valeur: 'conference', label: 'Conférence' },
  { valeur: 'panel', label: 'Panel' },
  { valeur: 'atelier', label: 'Atelier' },
  { valeur: 'solidarite', label: 'Solidarité' },
  { valeur: 'culture', label: 'Culture' },
];

// ── Session (jeton signé renvoyé par /api/login) ───────────
function lireSession() {
  try {
    const session = JSON.parse(localStorage.getItem(CLE_SESSION));
    return session?.expire > Date.now() ? session.jeton : '';
  } catch {
    return '';
  }
}

function ecrireSession(session) {
  try {
    if (session) localStorage.setItem(CLE_SESSION, JSON.stringify(session));
    else localStorage.removeItem(CLE_SESSION);
  } catch {
    /* stockage indisponible : la session ne durera que le temps de l’onglet */
  }
}

// Mise à jour immuable d’une valeur imbriquée : modifier(objet, ['event', 'lieu', 'nom'], 'Salle X')
function modifier(objet, chemin, valeur) {
  if (!chemin.length) return valeur;
  const [cle, ...suite] = chemin;
  const copie = Array.isArray(objet) ? [...objet] : { ...objet };
  copie[cle] = modifier(objet?.[cle], suite, valeur);
  return copie;
}

const aEnregistrer = ({ event, programme, intervenants, partenaires, faq }) => ({
  event,
  programme,
  intervenants,
  partenaires,
  faq,
});

// ── Connexion ───────────────────────────────────────────────
function Connexion({ onConnecte }) {
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const valider = async (e) => {
    e.preventDefault();
    setEnvoi(true);
    setErreur('');
    try {
      const reponse = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ motDePasse }),
      });
      const donnees = await reponse.json().catch(() => ({}));
      if (!reponse.ok) throw new Error(donnees.erreur || `Erreur ${reponse.status}`);
      ecrireSession(donnees);
      onConnecte(donnees.jeton);
    } catch (err) {
      setErreur(err.message === 'Failed to fetch' ? 'Serveur injoignable.' : err.message);
    } finally {
      setEnvoi(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={valider} className="card-snjk w-full max-w-sm p-6 text-center sm:p-8">
        <Logo className="mx-auto h-24 w-28" eager />
        <h1 className="mt-4 text-2xl font-black uppercase">Administration</h1>
        <p className="mt-1 text-sm text-snjk-navy/70">Site du SNJK — réservé au comité</p>
        <label htmlFor="mdp" className="mt-6 block text-left text-sm font-bold">
          Mot de passe
        </label>
        <input
          id="mdp"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          className="mt-1.5 w-full rounded-xl border-2 border-snjk-navy/15 px-3.5 py-3 text-base outline-none focus:border-snjk-navy"
        />
        {erreur && <p className="mt-3 text-sm font-bold text-snjk-red">{erreur}</p>}
        <button type="submit" disabled={envoi} className="btn-primary mt-6 w-full px-6 py-3.5 disabled:opacity-60">
          {envoi && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
          Se connecter
        </button>
        <Link to="/" className="mt-5 inline-block text-sm font-bold text-snjk-navy/70 hover:text-snjk-navy">
          ← Retour au site
        </Link>
      </form>
    </div>
  );
}

// ── Onglets ─────────────────────────────────────────────────
function OngletGeneral({ c, maj, envoyer }) {
  const e = c.event;
  const genererCarte = () => {
    const adresse = [e.lieu.nom, e.lieu.ville, e.lieu.pays].filter((v) => v && !/compl[eé]ter/i.test(v)).join(', ');
    const q = encodeURIComponent(adresse);
    maj(['event', 'lieu', 'mapsUrl'], `https://www.google.com/maps/search/?api=1&query=${q}`);
    maj(['event', 'lieu', 'mapsEmbed'], `https://www.google.com/maps?q=${q}&output=embed`);
  };

  return (
    <>
      <Bloc titre="Liens importants" description="Les boutons « J’y serai », « Mon entrée gratuite » et « Devenir partenaire » ouvrent ces liens. Sans formulaire « J’y serai », ce bouton mène à la billetterie.">
        <Texte label="Lien « J’y serai » (formulaire d’inscription)" valeur={e.liens.jySerai} onChange={(v) => maj(['event', 'liens', 'jySerai'], v)} type="url" placeholder="https://forms.gle/…" />
        <Texte label="Billetterie — entrée gratuite (Panda Tickets)" valeur={e.liens.billet} onChange={(v) => maj(['event', 'liens', 'billet'], v)} type="url" placeholder="https://panda-tickets.com/…" aide="Bouton vert « Mon entrée gratuite ». Laisser vide pour le masquer." />
        <Texte label="Formulaire « Devenir partenaire »" valeur={e.liens.devenirPartenaire} onChange={(v) => maj(['event', 'liens', 'devenirPartenaire'], v)} important type="url" placeholder="https://forms.gle/…" />
        <Texte label="Page Facebook" valeur={e.liens.facebook} onChange={(v) => maj(['event', 'liens', 'facebook'], v)} important type="url" placeholder="https://www.facebook.com/…" />
        <Texte label="Groupe WhatsApp (facultatif)" valeur={e.liens.whatsappGroupe} onChange={(v) => maj(['event', 'liens', 'whatsappGroupe'], v)} type="url" placeholder="https://chat.whatsapp.com/…" />
      </Bloc>

      <Bloc titre="Événement">
        <Texte label="Nom complet" valeur={e.nom} onChange={(v) => maj(['event', 'nom'], v)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Texte label="Édition" valeur={e.edition} onChange={(v) => maj(['event', 'edition'], v)} aide="Ex. : 4ᵉ édition" />
          <Texte label="Année" valeur={e.annee} onChange={(v) => maj(['event', 'annee'], v)} type="number" />
        </div>
        <Texte label="Thème — 1re ligne" valeur={e.theme.accroche} onChange={(v) => maj(['event', 'theme', 'accroche'], v)} />
        <Zone label="Thème — suite" valeur={e.theme.suite} onChange={(v) => maj(['event', 'theme', 'suite'], v)} lignes={2} />
        <Texte label="Slogan" valeur={e.slogan} onChange={(v) => maj(['event', 'slogan'], v)} aide="La fin (après la dernière virgule) est surlignée en jaune." />
        <Zone label="Présentation « C’est quoi le SNJK ? »" valeur={e.presentation} onChange={(v) => maj(['event', 'presentation'], v)} lignes={6} />
      </Bloc>

      <Bloc titre="Dates" description="Heure du Bénin. Le compte à rebours, le calendrier et tous les textes de dates se mettent à jour automatiquement.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Texte label="Début" type="datetime-local" valeur={versChampDate(e.dates.debut)} onChange={(v) => maj(['event', 'dates', 'debut'], depuisChampDate(v))} />
          <Texte label="Fin" type="datetime-local" valeur={versChampDate(e.dates.fin)} onChange={(v) => maj(['event', 'dates', 'fin'], depuisChampDate(v))} />
        </div>
      </Bloc>

      <Bloc titre="Lieu">
        <Texte label="Nom du lieu" valeur={e.lieu.nom} onChange={(v) => maj(['event', 'lieu', 'nom'], v)} important placeholder="Ex. : Salle des fêtes de Kétou" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Texte label="Ville" valeur={e.lieu.ville} onChange={(v) => maj(['event', 'lieu', 'ville'], v)} />
          <Texte label="Département" valeur={e.lieu.departement} onChange={(v) => maj(['event', 'lieu', 'departement'], v)} />
          <Texte label="Pays" valeur={e.lieu.pays} onChange={(v) => maj(['event', 'lieu', 'pays'], v)} />
        </div>
        <button type="button" onClick={genererCarte} className="rounded-full bg-snjk-yellow px-4 py-2 text-sm font-bold transition hover:bg-[#ffc534]">
          Générer les liens Google Maps à partir du lieu
        </button>
        <Texte label="Lien « Ouvrir l’itinéraire »" valeur={e.lieu.mapsUrl} onChange={(v) => maj(['event', 'lieu', 'mapsUrl'], v)} type="url" />
        <Texte label="Lien de la carte intégrée" valeur={e.lieu.mapsEmbed} onChange={(v) => maj(['event', 'lieu', 'mapsEmbed'], v)} type="url" aide="Doit contenir « output=embed »." />
      </Bloc>

      <Bloc titre="Contacts">
        <Texte label="E-mail" valeur={e.contact.email} onChange={(v) => maj(['event', 'contact', 'email'], v)} type="email" />
        <Liste
          elements={e.contact.telephones}
          onChange={(v) => maj(['event', 'contact', 'telephones'], v)}
          nouveau=""
          titre={(t, i) => t || `Téléphone ${i + 1}`}
          libelleAjout="Ajouter un téléphone"
          rendu={(t, set) => <Texte label="Numéro" valeur={t} onChange={set} type="tel" placeholder="+229 01 …" />}
        />
        <Texte label="Numéro WhatsApp" valeur={e.contact.whatsapp} onChange={(v) => maj(['event', 'contact', 'whatsapp'], v.replace(/[^\d]/g, ''))} aide="Chiffres uniquement, avec l’indicatif : 2290169439565" inputMode="numeric" />
        <Texte label="Nom de la page Facebook" valeur={e.contact.facebookNom} onChange={(v) => maj(['event', 'contact', 'facebookNom'], v)} />
      </Bloc>

      <Bloc titre="Affiche officielle">
        <Image label="Affiche" valeur={e.affiche} onChange={(v) => maj(['event', 'affiche'], v)} envoyer={envoyer} tailleMax={1600} format="image/jpeg" apercu="h-32 w-32" />
      </Bloc>
    </>
  );
}

function OngletProgramme({ c, maj }) {
  return (
    <Bloc titre="Programme" description="Un élément par jour, avec ses activités dans l’ordre.">
      <Liste
        elements={c.programme}
        onChange={(v) => maj(['programme'], v)}
        nouveau={() => ({ jour: `Jour ${c.programme.length + 1}`, date: '', titre: '', activites: [] })}
        titre={(j) => `${j.jour || 'Jour'} — ${j.titre || 'sans titre'}`}
        libelleAjout="Ajouter un jour"
        rendu={(j, set) => (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Texte label="Libellé" valeur={j.jour} onChange={(v) => set({ ...j, jour: v })} />
              <Texte label="Date" valeur={j.date} onChange={(v) => set({ ...j, date: v })} placeholder="Vendredi 25 décembre 2026" />
              <Texte label="Titre du jour" valeur={j.titre} onChange={(v) => set({ ...j, titre: v })} />
            </div>
            <Liste
              elements={j.activites}
              onChange={(v) => set({ ...j, activites: v })}
              nouveau={{ heure: '', titre: '', type: 'conference' }}
              titre={(a) => `${a.heure || '--h--'} · ${a.titre || 'Nouvelle activité'}`}
              libelleAjout="Ajouter une activité"
              rendu={(a, setA) => (
                <div className="grid gap-3 sm:grid-cols-[7rem_1fr_10rem]">
                  <Texte label="Heure" valeur={a.heure} onChange={(v) => setA({ ...a, heure: v })} placeholder="09h00" />
                  <Texte label="Activité" valeur={a.titre} onChange={(v) => setA({ ...a, titre: v })} />
                  <Choix label="Type" valeur={a.type} onChange={(v) => setA({ ...a, type: v })} options={TYPES_ACTIVITE} />
                </div>
              )}
            />
          </>
        )}
      />
    </Bloc>
  );
}

function OngletIntervenants({ c, maj, envoyer }) {
  return (
    <Bloc titre="Intervenants" description="Liste vide → le site affiche « Intervenants dévoilés très bientôt ».">
      <Liste
        elements={c.intervenants}
        onChange={(v) => maj(['intervenants'], v)}
        nouveau={{ nom: '', role: 'Panéliste', organisation: '', sujet: '', photo: '' }}
        titre={(p) => p.nom || 'Nouvel intervenant'}
        libelleAjout="Ajouter un intervenant"
        rendu={(p, set) => (
          <>
            <Image label="Photo" valeur={p.photo} onChange={(v) => set({ ...p, photo: v })} envoyer={envoyer} tailleMax={600} format="image/jpeg" aide="Photo carrée de préférence." />
            <div className="grid gap-3 sm:grid-cols-2">
              <Texte label="Nom" valeur={p.nom} onChange={(v) => set({ ...p, nom: v })} />
              <Texte label="Rôle" valeur={p.role} onChange={(v) => set({ ...p, role: v })} placeholder="Panéliste, invité d’honneur…" />
              <Texte label="Organisation" valeur={p.organisation} onChange={(v) => set({ ...p, organisation: v })} />
              <Texte label="Sujet" valeur={p.sujet} onChange={(v) => set({ ...p, sujet: v })} />
            </div>
          </>
        )}
      />
    </Bloc>
  );
}

function OngletPartenaires({ c, maj, envoyer }) {
  return (
    <Bloc titre="Partenaires" description="Sans logo, le site affiche les initiales dans un cercle. Une catégorie vide n’est pas affichée.">
      <Liste
        elements={c.partenaires}
        onChange={(v) => maj(['partenaires'], v)}
        nouveau={{ nom: '', categorie: 'officiel', description: '', logo: '', site: '', facebook: '' }}
        titre={(p) => p.nom || 'Nouveau partenaire'}
        libelleAjout="Ajouter un partenaire"
        rendu={(p, set) => (
          <>
            <Image label="Logo" valeur={p.logo} onChange={(v) => set({ ...p, logo: v })} envoyer={envoyer} tailleMax={600} aide="PNG ou WebP à fond transparent de préférence." />
            <div className="grid gap-3 sm:grid-cols-2">
              <Texte label="Nom" valeur={p.nom} onChange={(v) => set({ ...p, nom: v })} />
              <Choix label="Catégorie" valeur={p.categorie} onChange={(v) => set({ ...p, categorie: v })} options={CATEGORIES.map((cat) => ({ valeur: cat.id, label: cat.label }))} />
            </div>
            <Zone label="Description courte" valeur={p.description} onChange={(v) => set({ ...p, description: v })} lignes={2} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Texte label="Site web" valeur={p.site} onChange={(v) => set({ ...p, site: v })} type="url" placeholder="https://…" />
              <Texte label="Page Facebook" valeur={p.facebook} onChange={(v) => set({ ...p, facebook: v })} type="url" placeholder="https://www.facebook.com/…" />
            </div>
          </>
        )}
      />
    </Bloc>
  );
}

function OngletFaq({ c, maj }) {
  return (
    <Bloc titre="Questions fréquentes" description="Une réponse vide s’affiche « Information communiquée très bientôt par le comité ».">
      <Liste
        elements={c.faq}
        onChange={(v) => maj(['faq'], v)}
        nouveau={{ q: '', r: '' }}
        titre={(f) => f.q || 'Nouvelle question'}
        libelleAjout="Ajouter une question"
        rendu={(f, set) => (
          <>
            <Texte label="Question" valeur={f.q} onChange={(v) => set({ ...f, q: v })} />
            <Zone label="Réponse" valeur={f.r} onChange={(v) => set({ ...f, r: v })} lignes={3} important />
          </>
        )}
      />
    </Bloc>
  );
}

function OngletPlus({ c, maj }) {
  const e = c.event;
  return (
    <>
      <Bloc titre="Objectifs du sommet">
        <Liste
          elements={e.objectifs}
          onChange={(v) => maj(['event', 'objectifs'], v)}
          nouveau=""
          titre={(o, i) => `Objectif ${i + 1}`}
          libelleAjout="Ajouter un objectif"
          rendu={(o, set) => <Zone label="Texte" valeur={o} onChange={set} lignes={2} />}
        />
      </Bloc>

      <Bloc titre="Chiffres" description="Bande bleue avec les compteurs animés.">
        <Liste
          elements={e.chiffres}
          onChange={(v) => maj(['event', 'chiffres'], v)}
          nouveau={{ valeur: 0, suffixe: '', label: '' }}
          titre={(ch) => `${ch.valeur ?? 0}${ch.suffixe ?? ''} ${ch.label || ''}`}
          libelleAjout="Ajouter un chiffre"
          rendu={(ch, set) => (
            <div className="grid gap-3 sm:grid-cols-[8rem_6rem_1fr]">
              <Texte label="Valeur" type="number" min="0" valeur={ch.valeur} onChange={(v) => set({ ...ch, valeur: v })} />
              <Texte label="Suffixe" valeur={ch.suffixe} onChange={(v) => set({ ...ch, suffixe: v })} placeholder="+" />
              <Texte label="Libellé" valeur={ch.label} onChange={(v) => set({ ...ch, label: v })} />
            </div>
          )}
        />
      </Bloc>

      <Bloc titre="Les éditions" description="Frise de la section « C’est quoi le SNJK ? ».">
        <Liste
          elements={e.editions}
          onChange={(v) => maj(['event', 'editions'], v)}
          nouveau={{ numero: '', annee: '', theme: '' }}
          titre={(ed) => `${ed.numero || '?'} édition ${ed.annee || ''}`}
          libelleAjout="Ajouter une édition"
          rendu={(ed, set) => (
            <>
              <div className="grid gap-3 sm:grid-cols-[8rem_8rem_1fr]">
                <Texte label="Numéro" valeur={ed.numero} onChange={(v) => set({ ...ed, numero: v })} placeholder="5ᵉ" />
                <Texte label="Année" valeur={ed.annee} onChange={(v) => set({ ...ed, annee: v })} />
                <Texte label="Thème" valeur={ed.theme} onChange={(v) => set({ ...ed, theme: v })} />
              </div>
              <Case label="Édition en cours (mise en avant)" valeur={ed.actuelle} onChange={(v) => set({ ...ed, actuelle: v })} />
            </>
          )}
        />
      </Bloc>
    </>
  );
}

// ── Page ────────────────────────────────────────────────────
export default function Admin() {
  const [jeton, setJeton] = useState(lireSession);
  const [reference, setReference] = useState(null);
  const [brouillon, setBrouillon] = useState(null);
  const [onglet, setOnglet] = useState('general');
  const [statut, setStatut] = useState({ type: '', message: '' });

  useEffect(() => {
    const precedent = document.title;
    document.title = 'Administration – SNJK';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => {
      document.title = precedent;
      robots.remove();
    };
  }, []);

  const deconnecter = useCallback((message = '') => {
    ecrireSession(null);
    setJeton('');
    if (message) setStatut({ type: 'erreur', message });
  }, []);

  // Chargement du contenu publié (sans cache)
  useEffect(() => {
    if (!jeton) return;
    let actif = true;
    recupererContenu({ frais: true }).then((distant) => {
      if (!actif) return;
      const complet = aEnregistrer(fusionner(distant));
      setReference(complet);
      setBrouillon(complet);
    });
    return () => {
      actif = false;
    };
  }, [jeton]);

  const modifie = useMemo(
    () => Boolean(brouillon && reference && JSON.stringify(brouillon) !== JSON.stringify(reference)),
    [brouillon, reference],
  );

  useEffect(() => {
    if (!modifie) return undefined;
    const avertir = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', avertir);
    return () => window.removeEventListener('beforeunload', avertir);
  }, [modifie]);

  const maj = useCallback((chemin, valeur) => {
    setBrouillon((b) => modifier(b, chemin, valeur));
    setStatut({ type: '', message: '' });
  }, []);

  const envoyerImage = useCallback(
    async (blob, nom) => {
      const reponse = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${jeton}`, 'Content-Type': blob.type, 'X-Nom-Fichier': encodeURIComponent(nom) },
        body: blob,
      });
      const donnees = await reponse.json().catch(() => ({}));
      if (reponse.status === 401) deconnecter(donnees.erreur);
      if (!reponse.ok) throw new Error(donnees.erreur || `Erreur ${reponse.status}`);
      return donnees.url;
    },
    [jeton, deconnecter],
  );

  const enregistrer = async () => {
    setStatut({ type: 'envoi', message: 'Enregistrement…' });
    try {
      const reponse = await fetch('/api/content', {
        method: 'PUT',
        headers: { Authorization: `Bearer ${jeton}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(brouillon),
      });
      const donnees = await reponse.json().catch(() => ({}));
      if (reponse.status === 401) return deconnecter(donnees.erreur);
      if (!reponse.ok) throw new Error(donnees.erreur || `Erreur ${reponse.status}`);
      setReference(brouillon);
      setStatut({ type: 'ok', message: 'Enregistré ! Visible sur le site d’ici quelques secondes.' });
    } catch (err) {
      setStatut({ type: 'erreur', message: err.message === 'Failed to fetch' ? 'Serveur injoignable.' : err.message });
    }
  };

  if (!jeton) return <Connexion onConnecte={setJeton} />;

  if (!brouillon) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-3 font-bold">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> Chargement du contenu…
      </div>
    );
  }

  const props = { c: brouillon, maj, envoyer: envoyerImage };

  return (
    <div className="min-h-screen pb-16">
      <header className="sticky top-0 z-40 bg-snjk-navy text-white shadow-lg">
        <FlagStripe className="h-1" />
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-11" eager />
            <div>
              <p className="font-black uppercase leading-tight">Administration</p>
              <p className="text-xs text-white/70">
                {modifie ? 'Modifications non enregistrées' : 'À jour'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href="/" target="_blank" rel="noopener noreferrer" className="btn-light px-3 py-2 text-sm">
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Voir le site
            </a>
            <button type="button" onClick={() => deconnecter()} className="btn-light px-3 py-2 text-sm" aria-label="Se déconnecter">
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav className="no-scrollbar mx-auto flex max-w-4xl gap-1 overflow-x-auto px-4 pb-3" aria-label="Sections de l’administration">
          {ONGLETS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setOnglet(o.id)}
              aria-current={onglet === o.id ? 'page' : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
                onglet === o.id ? 'bg-snjk-yellow text-snjk-navy' : 'text-white/80 hover:bg-white/10'
              }`}
            >
              {o.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6">
        {onglet === 'general' && <OngletGeneral {...props} />}
        {onglet === 'programme' && <OngletProgramme {...props} />}
        {onglet === 'intervenants' && <OngletIntervenants {...props} />}
        {onglet === 'partenaires' && <OngletPartenaires {...props} />}
        {onglet === 'faq' && <OngletFaq {...props} />}
        {onglet === 'plus' && <OngletPlus {...props} />}
      </main>

      {/* Barre d’enregistrement */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-snjk-navy/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <p
            role="status"
            className={`min-w-0 flex-1 text-sm font-bold ${
              statut.type === 'erreur' ? 'text-snjk-red' : statut.type === 'ok' ? 'text-snjk-green-dark' : 'text-snjk-navy/70'
            }`}
          >
            {statut.type === 'ok' && <Check className="mr-1 inline h-4 w-4" aria-hidden="true" />}
            {statut.message || (modifie ? 'Pense à enregistrer tes modifications.' : 'Aucune modification.')}
          </p>
          <div className="flex gap-2">
            {modifie && (
              <button
                type="button"
                onClick={() => window.confirm('Annuler toutes les modifications non enregistrées ?') && setBrouillon(reference)}
                className="btn-outline px-4 py-2.5 text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Annuler
              </button>
            )}
            <button
              type="button"
              onClick={enregistrer}
              disabled={!modifie || statut.type === 'envoi'}
              className="btn-primary px-5 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {statut.type === 'envoi' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
