# SNJK 2026 — Site de présentation

Site vitrine du **Sommet National de la Jeunesse Kétoise (SNJK), 4ᵉ édition**, du 25 au 27 décembre 2026 à Kétou (Bénin).

- One-page (`/`) + page partenaires (`/partenaires`)
- React 18 + Vite, Tailwind CSS v3, react-router-dom v6, lucide-react
- 100 % statique, mobile-first, déployable sur Vercel en quelques minutes

---

## Démarrer en local

```bash
npm install
npm run dev        # http://localhost:5180 (port fixé dans vite.config.js)
npm run build      # génère dist/
npm run preview    # teste la version de production en local
```

Le site fonctionne immédiatement, **même sans images** : des placeholders propres (logo triangle SVG, initiales des partenaires, affiche maquette) s’affichent tant que les fichiers ne sont pas déposés.

> Projet créé à partir de zéro ? Les commandes équivalentes sont :
> 1. `npm create vite@latest snjk-2026 -- --template react`
> 2. `npm install react-router-dom lucide-react`
> 3. `npm install -D tailwindcss@3 postcss autoprefixer && npx tailwindcss init -p`

---

## Page d’administration `/admin` (modifier le site sans coder)

Le comité peut tout modifier depuis un téléphone, protégé par un mot de passe : liens « J’y serai » / partenaires / Facebook, dates, lieu, contacts, thème, programme, intervenants (avec photo), partenaires (avec logo), FAQ, objectifs, chiffres, éditions, affiche. Les modifications sont visibles sur le site **en ~10 secondes**, sans redéploiement.

**En local** : le mot de passe est dans `.env.local` (créé à partir de `.env.example`), et le contenu enregistré va dans le dossier `.local-data/` (ignoré par Git). Ouvrir http://localhost:5180/admin.

**Sur Vercel (une seule fois)** :
1. *Settings → Environment Variables* → ajouter `ADMIN_PASSWORD` (un mot de passe long, à partager avec le comité)
2. *Storage → Create → Blob* → choisir un store **public** → *Connect to project* (cela ajoute `BLOB_READ_WRITE_TOKEN`)
3. Redéployer

Fonctionnement : chaque enregistrement crée une nouvelle version dans Vercel Blob (les 30 dernières sont conservées, récupérables depuis le dashboard Blob). Le site lit `/api/content` au chargement ; si l’API ne répond pas, il affiche les valeurs par défaut de `src/data/`. Changer `ADMIN_PASSWORD` déconnecte toutes les sessions (valables 7 jours sinon).

> Les balises SEO / aperçu WhatsApp (`index.html`) sont générées au build à partir de `src/data/event.js` : elles ne changent pas avec l’admin.

---

## Valeurs par défaut (fichiers `src/data/`)

Le contenu de départ est dans `src/data/`. Ce que l’admin enregistre **remplace** ces valeurs :

| Fichier | Contenu |
|---|---|
| `event.js` | Infos générales, dates, lieu, **liens « J’y serai » et partenaires**, contacts, URL du site, texte « À propos », éditions, chiffres |
| `programme.js` | Programme jour par jour (types : `accueil`, `ceremonie`, `conference`, `panel`, `atelier`, `solidarite`, `culture`) |
| `intervenants.js` | Panélistes / invités (liste vide → « Intervenants dévoilés très bientôt ») |
| `partenaires.js` | Catégories et partenaires (une catégorie vide n’est pas affichée) |
| `faq.js` | Questions fréquentes |

**Valeurs « À COMPLÉTER »** : toute valeur contenant `À COMPLÉTER` ou `A_COMPLETER` est détectée automatiquement et n’est **pas affichée telle quelle** aux visiteurs (ex. « Lieu exact communiqué très bientôt », « Information communiquée très bientôt par le comité »). Les **liens** (`jySerai`, `devenirPartenaire`) restent en revanche cliquables : il faut absolument les remplacer avant la mise en ligne. En développement, la console affiche un avertissement tant que le lien « J’y serai » n’est pas renseigné.

**Exception — les chiffres** (`EVENT.chiffres`) : 500+ participants et 15+ partenaires sont des valeurs d’exemple, elles **s’affichent telles quelles**. À corriger avant la mise en ligne.

**SEO automatique** : les balises `og:`, `canonical` et le JSON-LD `Event` de `index.html` sont générés au build à partir de `src/data/event.js` (plugin dans `vite.config.js`). Il suffit donc de mettre à jour `EVENT.siteUrl` : inutile de modifier `index.html`.

---

## Images à fournir (dossier `public/`)

| Fichier | Usage | Conseils |
|---|---|---|
| `logo-snjk.png` | Navbar, hero, footer | PNG fond transparent, ~512 px |
| `affiche-snjk-2026.jpg` | Section « Affiche » + téléchargement | JPG compressé **< 400 Ko** |
| `og-image.jpg` | Aperçu WhatsApp / Facebook | **1200 × 630 px**, < 300 Ko |
| `favicon.png` | Icône Apple / Android | 512 × 512 px (un `favicon.svg` est déjà fourni) |
| `partenaires/*.png` | Logos partenaires | PNG/WebP fond transparent, chemin à indiquer dans `partenaires.js` |
| `intervenants/*.jpg` | Photos des intervenants | Carrées, 400 × 400 px |

Une image absente est remplacée automatiquement par son placeholder ; dès qu’elle est déposée, elle s’affiche.
Pour compresser : [squoosh.app](https://squoosh.app) (gratuit, dans le navigateur).

---

## Déployer sur Vercel

1. Pousser le projet sur GitHub
2. Sur **vercel.com** → *Add New Project* → importer le dépôt → Framework : **Vite** → *Deploy*
3. Configurer l’admin : variable `ADMIN_PASSWORD` + store Blob public (voir « Page d’administration »)
4. Récupérer l’URL (ex. `snjk-2026.vercel.app`), la mettre dans `EVENT.siteUrl` (`src/data/event.js`), puis redéployer (les balises `og:` suivent automatiquement)
5. (Optionnel) Ajouter un domaine perso dans *Settings → Domains* (ex. `snjk.asitechsolution.com`), puis mettre à jour `EVENT.siteUrl`

`vercel.json` contient la réécriture SPA indispensable pour que `/partenaires` fonctionne quand on ouvre le lien directement, ainsi qu’un cache long pour les fichiers de `assets/`.

---

## Checklist avant mise en ligne

- [ ] Lien **« J’y serai »** remplacé par le vrai formulaire (`EVENT.liens.jySerai`)
- [ ] Lien du formulaire **partenaires** renseigné (`EVENT.liens.devenirPartenaire`)
- [ ] Lieu exact + lien Google Maps (`EVENT.lieu.nom`, `mapsUrl`, `mapsEmbed`)
- [ ] Programme détaillé validé par le comité
- [ ] Liste des **intervenants** (ou état « bientôt dévoilés »)
- [ ] Liste complète des **partenaires** + logos dans `public/partenaires/`
- [ ] Logo SNJK, affiche et `og-image.jpg` (1200×630) dans `public/`
- [ ] URL de la page Facebook @SNJK KÉTOU (`EVENT.liens.facebook`)
- [ ] Chiffres (participants attendus, nombre de partenaires)
- [ ] Années et thèmes des éditions passées (`EVENT.editions`)
- [ ] Réponses FAQ « gratuité » et « attestation »
- [ ] Mention « Site réalisé par ASITECH SOLUTION » validée par le comité (`Footer.jsx`)
- [ ] Test de l’aperçu du lien sur WhatsApp (envoyer le lien à soi-même)
- [ ] Test sur un vrai smartphone Android

---

## Structure

```
api/              fonctions Vercel : login, content (lecture/écriture), upload (images)
src/
├── data/         valeurs par défaut + contenu.jsx (useContenu : défauts + contenu publié)
├── pages/Admin   page /admin (chargée à part, jamais téléchargée par les visiteurs)
├── components/   sections de la page + composants réutilisables
│                 (JySeraiButton, ShareButtons, AddToCalendar, ImageFallback, Reveal…)
├── pages/        Home, Partenaires, NotFound
└── utils/        calendar.js (.ics + Google Agenda), content.js (helpers)
```
