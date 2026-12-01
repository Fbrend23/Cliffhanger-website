# Site de la Compagnie Cliffhanger

Site de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise. Site statique **Astro 7**,
alimenté **au build** par l'instance Directus mutualisée de
[`platform-cms`](../platform-cms) (client `cliff`). Rien ne lit le CMS depuis le navigateur.

- **Maquettes Figma :** https://www.figma.com/design/vP8Z0mWn7ytbZk3IoL3Z6u (page « Site · maquettes (V2) » : desktop 1440, états, téléphone 390, tablette 820 ; « Guide dev » pour les couleurs, textes, animations)
- **Référence de style :** https://www.focusandchaliwate.be/fr
- **Originaux des médias :** Google Drive de la compagnie, dossier `CLIFFHANGER/03_MEDIAS` (accès via Hans)

Le site reprend le prototype qui a servi à montrer le projet à la compagnie : mêmes pages, même
rendu, mêmes animations, mais de vraies adresses par page, le contenu dans le CMS, un sitemap,
Open Graph et des données structurées. Le style est écrit en **Tailwind CSS 4** (voir « Le style »).

## Commandes

```sh
npm install
npm run dev        # astro dev, lit le CMS au démarrage
npm run build      # télécharge les originaux manquants, fabrique les tailles (sharp)
npm run preview    # sert dist/
npm run check      # astro check (charge les collections : il faut le CMS)
npm test           # node --test : fonctions pures, loaders, sans CMS
npm run lint       # ESLint : erreurs de logique, seuils de complexité (en avertissement pour l'existant)
npm run format     # Prettier, à lancer sur les fichiers qu'on touche (le dépôt n'est pas reformaté d'un coup)
npm run test:dist  # contrôle du dist/ construit : tirets, titres, canonical, liens, security.txt
```

## `.env`

Copier `.env.example` en `.env`. Obligatoires : `DIRECTUS_URL`, `DIRECTUS_TOKEN`, `SITE_URL`.

`DIRECTUS_TOKEN` est le jeton d'un utilisateur de développement `dev+cliff` portant la policy
de lecture du build de la compagnie (« lecture build », préfixe cliff), **jamais** le jeton d'administration : le build doit voir ce que la CI
voit, le contenu publié seulement. Sans `.env`, `astro:env` fait échouer le build avant la
première requête : c'est voulu, le site n'a aucun contenu local de repli.

### Sans jeton : le faux Directus

Pour construire et regarder le site sans accès au CMS, `test/faux-directus/` sert le contenu du
prototype (`test/faux-directus/prototype/` : contenu et images) avec la forme de l'API :

```sh
node test/faux-directus/avec.mjs npm run build     # ou npm run check
npm run preview
```

Il ne vit que dans `test/` : le site, lui, ne connaît que le vrai CMS.

## Le cache des images

`.cache/directus-assets/` (git-ignoré) garde les originaux téléchargés et un manifeste : un
fichier absent ou modifié dans le Studio est retéléchargé, le reste ne l'est pas. Le manifeste
garde aussi, par fichier, son aperçu flou (32 px en `data:`) et, pour les photos plein écran
(grandes photos des spectacles, fonds de page), le nom de son recadrage portrait 9:16 autour du
point focal (`<id>.portrait.webp`), refait quand le point bouge. Le loader des photos le purge
en fin de chargement. Le supprimer force un retéléchargement complet.

Les photos plein écran sont servies en AVIF (qualité 60, calibrée face au WebP 84), WebP en
repli, et en recadrage portrait aux écrans tenus droits ; leur `sizes` tient compte de
`object-fit: cover`. Le reste reste en WebP. Tout est décidé dans `src/lib/images.js`.

## Le contenu vit dans le CMS

Tout le contenu (spectacles, personnes, génériques, représentations, photothèque, page Montréal,
réglages) est dans les collections `cliff_*`. Le code garde la structure, les polices et le logo.
Les textes de l'interface sont dans `src/lib/textes.js`.

La vidéo du menu (MP4, sans audio, 720p, `-movflags +faststart` : visez moins de 2 Mo) et son
affiche se changent dans « Réglages » (`menu_video`, `menu_poster`). Vides, `public/menu.mp4` et
`public/menu-poster.webp` servent. Le loader pose la vidéo dans `public/media/menu.<empreinte>.mp4`
(ignoré par git) : remplacer la vidéo change l'adresse.

Le modèle est décrit dans `../platform-cms/clients/cliffhanger.json`. Pour le faire évoluer :

1. modifier le JSON, puis dans platform-cms `npm run provision -- clients/cliffhanger.json --dry-run`,
   lire, puis sans `--dry-run`, et `npm run audit` ;
2. ici : le loader (`src/lib/loaders.js` : champ demandé, `data`, digest), le schéma zod
   (`src/content.config.js`), la page.

### Les dates de Prodysos

Les représentations programmées dans **Prodysos** (le back-office de la compagnie) rejoignent
celles du CMS au build (`src/lib/prodysos.js`). Le site appelle `get_public_company_shows` en
désignant la **compagnie** (`PRODYSOS_COMPANY`, son `public_slug`), jamais un spectacle : un slug
de spectacle est unique sur toute la base Prodysos, en taper un exposerait à afficher la création
d'une autre troupe. Chaque spectacle Prodysos rejoint ensuite le spectacle du CMS **du même titre**
(comparé sans casse, accents, apostrophes ni ponctuation) : la compagnie n'a rien à relier, il lui
suffit de nommer son projet dans Prodysos comme sur le site. Le champ `prodysos_slug` du CMS ne sert
qu'à forcer le lien quand les titres diffèrent.

- Le jour et l'heure sont ceux de Bruxelles ; la commune est lue après le code postal de
  l'adresse Prodysos (sinon la salle s'affiche seule, avec un warning).
- Prodysos n'a pas de prix : c'est le champ `price` du spectacle, qui sert aussi aux dates du CMS
  laissées sans prix.
- Une date saisie dans le CMS l'emporte sur la même venue de Prodysos (même spectacle, jour et
  heure ; sans heure, tout le jour) : c'est la correction à la main.
- Un spectacle Prodysos sans spectacle publié du même titre ni qui le réclame est ignoré avec un
  warning, qui donne son titre ; un titre porté par deux spectacles du CMS ne relie rien (warning) ;
  deux spectacles qui réclament le même arrêtent le build, comme une compagnie inconnue de Prodysos.

La réservation part du navigateur vers l'Edge Function `create-public-reservation` de Prodysos, qui
vérifie un token Cloudflare Turnstile et un champ piège, et plafonne les envois par adresse IP.
`TURNSTILE_SITE_KEY` est la clé publique du widget dont Prodysos détient la clé secrète (celle d'un
autre widget ferait tout refuser). Le domaine du site doit figurer dans ce widget et dans les
origines autorisées de la fonction. Sans la clé, le build échoue.
- Une date ajoutée dans Prodysos paraît à la reconstruction suivante : Prodysos la déclenche
  lui-même dans les minutes qui suivent (voir plus bas), sinon la nuit, ou « Mettre en ligne ».
- Seules les dates d'un spectacle dont la **page publique** est publiée dans Prodysos arrivent.

**Affiche et synopsis.** Le CMS fait foi. Un spectacle du CMS sans affiche prend celle de sa page
publique Prodysos (téléchargée au build dans le cache des originaux, sous
`prodysos-affiche-<slug>`, comme une affiche du Studio) ; sans texte, il prend son synopsis, du
texte brut mis en paragraphes.

**Réservation.** Une date à venir venue de Prodysos se réserve depuis la fiche du spectacle : un
lien « Réserver » sur sa ligne (et sur sa série dans l'agenda) mène au formulaire
(`src/components/Reservation.astro`), qui appelle `create_public_reservation` **depuis le
navigateur**, avec la clé publiable. C'est le seul appel du site au moment de la visite. La demande
arrive dans l'onglet « Page publique » du spectacle dans Prodysos, qui la valide (date à venir, 1 à
20 places) et envoie ses e-mails ; un refus s'affiche avec le message de Prodysos. Une date saisie
dans le CMS qui remplace une date de Prodysos reste réservable ; une date du CMS seule ne l'est
pas. Sans JavaScript, le formulaire est caché et une ligne renvoie vers l'e-mail des réglages.

**Reconstruction déclenchée par Prodysos.** Une date, une affiche ou un synopsis modifiés dans
Prodysos lancent `deploy.yml` (`workflow_dispatch` sur `main`) par la table `site_deploy_targets`
de Prodysos (voir `docs/ops/site-rebuild.md` dans le dépôt Prodysos : jeton GitHub, ligne de la
cible). La reconstruction de la nuit reste le filet : une date jouée ne change rien en base.

Règles de saisie, rappelées dans les notes du Studio :

- le générique d'un spectacle est une seule liste, saisie dans la fiche du spectacle : une ligne
  par rôle, dans l'ordre voulu. La ligne « Avec » porte les interprètes, chacun avec son
  personnage ;
- une photo ne sert que si elle est cochée « Dans la galerie », choisie pour un carrousel ou pour
  un fond de page ;
- le point focal d'une photo se règle dans l'éditeur d'image du Studio ;
- aucun tiret long : le build le signale et le remplace au rendu.

## Le style

Tailwind CSS 4, par son plugin Vite, sans fichier de configuration. Les gabarits s'écrivent en
utilitaires ; `src/styles/site.css` ne garde que ce qu'ils partagent :

- les jetons du « Guide dev » dans `@theme` : noir, blanc, gris (la palette de Tailwind est
  retirée), Jost et Archivo, les tailles de texte sans interligne imposé, la gouttière et la
  respiration qui grandissent avec l'écran (`px-gouttiere`, `my-respiration`) ;
- les variantes d'état : `menu-ouvert:`, `sans-js:`, `visible:` (photo de survol), `parti:`
  (Découvrir), `tactile:` ;
- deux utilitaires maison, `titre` et `lien-souligne`, la base, les polices et les animations.

Le balisage qui revient d'une page à l'autre est un composant, pas une classe : `Section`,
`Accroche`, `TexteRiche` (le HTML du CMS, stylé depuis son conteneur), `Intitule`, `Pastille`,
`TitrePage`, `PageListe`, `PageCentree`, `LienRetour`. Les scripts trouvent leurs éléments par
`js-*` ou `data-*`, jamais par une classe de style.

## Déploiement

- Travail sur `dev`, `main` déploie. Pousser `dev` lance `check.yml` (astro check, tests, build,
  rien de publié).
- `deploy.yml` : tests (fuseau de Bruxelles puis UTC), build, garde-fou du fichier témoin, `lftp
  mirror` vers Infomaniak, puis date de mise en ligne écrite dans `cliff_publication`. Déclenché
  par un push sur `main`, par le bouton « Mettre en ligne » du Studio (`workflow_dispatch`), et
  **chaque nuit à 3 h UTC**, pour qu'une représentation jouée quitte « À venir » sans clic.
- Variables de dépôt : `SITE_URL`, `DIRECTUS_URL`, `PRODYSOS_URL`, `PRODYSOS_COMPANY`, `TURNSTILE_SITE_KEY`, `DEPLOY_MARKER` (ex.
  `.deploy-cible-cliffhanger`, un fichier vide de ce nom à la racine du compte FTP). Secrets :
  `DIRECTUS_TOKEN` (posé par `npm run app-user` dans platform-cms), `PRODYSOS_KEY` (la clé
  publiable de Supabase), `FTP_HOST`, `FTP_USER`,
  `FTP_PASSWORD`.
- Premier déploiement : `workflow_dispatch` avec `dry_run`, lire la liste, puis pour de vrai.

## Choix techniques

- **Statique d'abord** : le contenu change peu et se lit sans compte, une page statique est la plus
  rapide, la moins chère à héberger et la moins exposée (aucun serveur d'application à attaquer).
  Le CMS n'est lu qu'au build, jamais depuis le navigateur ; la nuit, une reconstruction tient l'agenda à jour.
- **Astro 7** : pages statiques sans JavaScript par défaut, images optimisées par sharp, ClientRouter pour le fondu entre pages.
- **Directus** (mutualisé, `platform-cms`) : la compagnie saisit son contenu dans un Studio, sans toucher au code.
- **Tailwind CSS 4** : le style vit dans les gabarits, sans feuille à part à maintenir.
- **Infomaniak en FTP** : l'hébergement de la compagnie, Apache avec `.htaccess` ; le déploiement envoie
  seulement ce qui a changé (`scripts/deployer.mjs`).

## Contrôles

À chaque poussée sur `dev`, `check.yml` : actionlint, gitleaks sur tout l'historique, `npm audit` (dépendances
livrées, gravité haute), astro check, ESLint, tests, build, contrôle du `dist/`. `npm install` active le hook
`.githooks/pre-commit` (gitleaks installé, sinon son image Docker) qui refuse un commit contenant un secret.
Dependabot propose chaque semaine les mises à jour, sur `dev`. Les actions GitHub sont épinglées par empreinte.
`/.well-known/security.txt` est fabriqué au build (son `Expires` repart d'un an à chaque reconstruction).

## Revenir en arrière

Le site en ligne est le dernier `main` déployé. Pour défaire une mise en ligne : `git revert <commit>` sur `main`,
push, et `deploy.yml` republie l'état précédent (le manifeste n'envoie que la différence). Pour vérifier avant,
lancer `deploy.yml` à la main sur le commit voulu avec `dry_run` : il liste ce qui serait envoyé et supprimé.
Un contenu publié par erreur dans le Studio se dépublie là-bas, puis « Mettre en ligne ».

## Secrets

| Secret ou variable | Où | Renouvellement |
| --- | --- | --- |
| `DIRECTUS_TOKEN` | secret GitHub, posé par `npm run app-user` (platform-cms) | une fois par an, ou si le jeton a pu fuir |
| `PRODYSOS_KEY` | secret GitHub (clé publiable de Supabase) | si Prodysos la change |
| `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD` | secrets GitHub | une fois par an, depuis le manager Infomaniak |
| `SITE_URL`, `DIRECTUS_URL`, `PRODYSOS_URL`, `PRODYSOS_COMPANY`, `TURNSTILE_SITE_KEY`, `DEPLOY_MARKER` | variables GitHub | rien à renouveler |
| `GITHUB_DEPLOY_TOKEN` | côté Prodysos (`site_deploy_targets`) | régénéré le 23.10.2026, une fois par an au plus (expiration du jeton GitHub) |

Contact pour une faille : `contact@brendanfleurdelys.ch` (aussi dans `security.txt`).

## Reste à faire

- La version anglaise : un bloc `languages` et des champs `translations` dans le fichier client,
  un second dictionnaire dans `textes.js`.
- Les polices Adobe, si la compagnie les retient (Jost et Archivo en attendant).
