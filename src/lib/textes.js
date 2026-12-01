// Les textes de l'interface : tout ce que le site écrit lui-même, par
// opposition au contenu, qui vient du CMS. Un seul endroit, pour qu'une
// formulation se change sans chercher dans les gabarits, et pour que le jour
// où l'anglais arrive, il suffise d'un second dictionnaire aux mêmes clés.
//
// Aucun tiret long ni demi-cadratin ici (règle de la compagnie) : une virgule,
// deux points ou « · ». Le test typo.test.js le vérifie.

export const T = {
  compagnie: 'Compagnie Cliffhanger',
  // La première étape du fil d'Ariane, pour les moteurs.
  accueil: 'Accueil',
  // Le h1 caché de l'accueil : la page n'a pas de titre visible, la liste des
  // spectacles en tient lieu, mais un lecteur d'écran et un moteur en veulent un.
  accueilH1: 'Compagnie Cliffhanger, compagnie de théâtre bruxelloise',
  // Les descriptions des pages (ce que Google montre sous le lien), quand le
  // CMS n'en donne pas : chacune la sienne, un moteur signale les doublons.
  // Moins de 155 caractères, où il coupe.
  // Ce que le titre de l'accueil ajoute au nom : ce qu'on cherche pour la trouver.
  titreAccueil: 'Théâtre à Bruxelles',
  nomCourtSite: 'Cliffhanger',
  descriptionParDéfaut: 'La Compagnie Cliffhanger, compagnie de théâtre bruxelloise : ses spectacles, ses prochaines dates, son équipe.',
  /**
   * @param {string} titres
   */
  descriptionSpectacles: (titres) => `Les spectacles de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise : ${titres}.`,
  // La prochaine série, s'il y en a une : « Hamlet, 17 et 18 avr. 2026, Théâtre L'Improviste, Forest ».
  /**
   * @param {string|null} prochaine
   */
  descriptionAgenda: (prochaine) =>
    prochaine
      ? `Les représentations de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise. Prochainement : ${prochaine}.`
      : 'Les représentations de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise : dates, lieux, réservations.',
  /**
   * @param {string} titres
   */
  descriptionGalerie: (titres) => `Les photos des spectacles de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise : ${titres}.`,
  descriptionGalerieVide: 'Les photos des spectacles de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise.',
  // Une page qui n'a ni accroche ni texte dans le CMS ne reprend pas la
  // description de l'accueil : deux pages indexées ne la partagent jamais.
  /**
   * @param {string} titre
   */
  descriptionSpectacle: (titre) => `${titre}, un spectacle de la Compagnie Cliffhanger, compagnie de théâtre bruxelloise : dates, distribution, réservations.`,
  descriptionCompagnie: "La Compagnie Cliffhanger, compagnie de théâtre bruxelloise : sa démarche, son équipe et son histoire.",
  descriptionMontréal: 'Le spectacle de la Compagnie Cliffhanger présenté à Montréal, et les artistes qui le portent.',
  descriptionContact: 'Écrire à la Compagnie Cliffhanger, compagnie de théâtre bruxelloise : réservations, diffusion, presse.',
  // Une fiche sans biographie : ses spectacles, s'il y en a.
  /**
   * @param {string} nom
   * @param {string|null} titres
   */
  descriptionPersonne: (nom, titres) => (titres ? `${nom}, avec la Compagnie Cliffhanger : ${titres}.` : `${nom}, avec la Compagnie Cliffhanger, compagnie de théâtre bruxelloise.`),
  /**
   * Le début d'une biographie, précédé du nom : deux biographies identiques
   * (« Il est membre fondateur… ») ne doivent pas donner deux fois la même description.
   * @param {string} nom
   * @param {string} debut
   */
  descriptionBio: (nom, debut) => `${nom}. ${debut}`,
  allerAuContenu: 'Aller au contenu',
  // Le mot écrit à côté des traits, et le nom du bouton : il ne change pas à
  // l'ouverture, l'état est dit par aria-expanded (un nom qui change l'annoncerait
  // deux fois : « Fermer le menu, développé »).
  menuBouton: 'Menu',
  menuPrincipal: 'Menu principal',
  menu: [
    { href: '/compagnie/', label: 'La compagnie' },
    { href: '/spectacles/', label: 'Spectacles' },
    { href: '/agenda/', label: 'Agenda' },
    { href: '/galerie/', label: 'Galerie' },
    { href: '/montreal/', label: 'Montréal' },
    { href: '/contact/', label: 'Contact' },
  ],
  /**
   * @param {number|string} année
   */
  footer: (année) => `© ${année} Compagnie Cliffhanger · Bruxelles · Montréal`,

  /**
   * La ligne d'identification de l'ASBL, sous le footer ; un champ vide n'y figure pas.
   * @param {{ denomination: string, adresse: string[], bce: string, rpm?: string|null, email: string }} l  Déjà échappées.
   */
  identification: (l) =>
    [l.denomination, (l.adresse ?? []).join(', '), `N° d'entreprise ${l.bce}`, l.rpm, `<a href="mailto:${l.email}">${l.email}</a>`].filter(Boolean).join(' · '),

  // Pages légales. Les valeurs de `l` (informations légales des réglages) arrivent déjà échappées ;
  // chaque section est un intitulé et son HTML, rendus par Intitule et TexteRiche.
  mentionsLégales: 'Mentions légales',
  // Court : « Confidentialité » déborde du titre sur un téléphone de 390 px.
  confidentialité: 'Vie privée',
  descriptionMentionsLégales: "Mentions légales du site de la Compagnie Cliffhanger : éditeur, responsable de la publication, hébergeur, conception du site et droits d'auteur.",
  descriptionConfidentialité: "Politique de confidentialité du site de la Compagnie Cliffhanger : données des demandes de réservation, destinataires, durée de conservation, cookies et droits.",
  /**
   * @param {{ denomination: string, adresse: string[], bce: string, rpm?: string|null, responsable: string, email: string }} l
   */
  sectionsMentionsLégales: (l) => [
    {
      titre: 'Éditeur',
      html: `<p>${l.denomination}<br>${(l.adresse ?? []).join('<br>')}<br>Numéro d'entreprise : ${l.bce}${l.rpm ? `<br>${l.rpm}` : ''}<br>E-mail : <a href="mailto:${l.email}">${l.email}</a></p>`,
    },
    { titre: 'Responsable de la publication', html: `<p>${l.responsable}</p>` },
    {
      titre: 'Hébergement',
      html: `<p>Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Genève, Suisse. <a href="https://www.infomaniak.com" target="_blank" rel="noopener">infomaniak.com</a></p>`,
    },
    { titre: 'Conception du site', html: `<p>Brendan Fleurdelys.</p>` },
    {
      titre: "Droits d'auteur",
      html: `<p>Les photographies, affiches, textes et vidéos de ce site appartiennent à la compagnie et à leurs auteurs. Toute reproduction, même partielle, sans autorisation écrite préalable est interdite, y compris pour l'entraînement de systèmes d'intelligence artificielle.</p>`,
    },
    {
      titre: 'Données personnelles',
      html: `<p>Le traitement des données personnelles est décrit dans la <a href="/confidentialite/">politique de confidentialité</a>.</p>`,
    },
  ],
  /**
   * @param {{ denomination: string, adresse: string[], email: string, conservation: string|null }} l
   */
  sectionsConfidentialité: (l) => [
    {
      titre: 'Responsable du traitement',
      html: `<p>${l.denomination}, ${(l.adresse ?? []).join(', ')}. Contact : <a href="mailto:${l.email}">${l.email}</a>.</p>`,
    },
    {
      titre: 'Données collectées',
      html: `<p>Le site ne collecte des données que lorsque vous demandez une réservation : prénom, nom, adresse e-mail, nombre de places, représentation choisie et, si vous le souhaitez, un message. Il n'y a ni compte, ni newsletter, ni autre formulaire.</p><p>Pour écarter les envois automatisés, le formulaire de réservation fait appel à Cloudflare Turnstile. Ce service analyse des données techniques de votre navigateur, dont votre adresse IP, pour vérifier que vous n'êtes pas un robot. Prodysos limite aussi le nombre de demandes par connexion, à partir d'une empreinte de l'adresse IP, qui n'est pas enregistrée en clair.</p>`,
    },
    {
      titre: 'Pourquoi et sur quelle base',
      html: `<p>Ces données servent uniquement à traiter votre demande de réservation et à vous répondre. Le traitement repose sur votre demande, en vue de conclure la réservation (article 6, paragraphe 1, point b du RGPD).</p>`,
    },
    {
      titre: 'Qui les reçoit',
      html: `<p>La compagnie, par son outil de gestion Prodysos (<a href="https://prodysos.app" target="_blank" rel="noopener">prodysos.app</a>), édité par Brendan Fleurdelys. Prodysos enregistre la demande et envoie par e-mail la confirmation et les informations pratiques, par la messagerie d'Infomaniak. Il agit pour le compte de la compagnie, qui reste responsable du traitement.</p><p>Les données sont hébergées chez Supabase, sur des serveurs situés à Londres, au Royaume-Uni, pays qui bénéficie d'une décision d'adéquation de l'Union européenne. Elles ne sont ni vendues ni cédées.</p><p>Infomaniak, entreprise suisse, héberge le site et achemine ces e-mails. Elle tient des journaux techniques de connexion (adresse IP, date, page demandée), nécessaires à la sécurité et au bon fonctionnement du site.</p>`,
    },
    {
      titre: 'Durée de conservation',
      html: `<p>Votre demande est conservée ${l.conservation ?? 'le temps nécessaire à son traitement'}, puis supprimée.</p>`,
    },
    {
      titre: 'Cookies',
      html: `<p>Ce site ne dépose aucun cookie publicitaire ni de suivi. L'audience est comptée avec GoatCounter, un outil sans cookie. Polices, images et vidéos viennent du site lui-même ; les seuls services tiers chargés sont GoatCounter et, là où figure le formulaire de réservation, Cloudflare Turnstile. Les liens vers les réseaux sociaux et les sites personnels mènent hors du site, où s'appliquent les règles de ces services.</p>`,
    },
    {
      titre: 'Vos droits',
      html: `<p>Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement, vous y opposer ou en demander la portabilité, en écrivant à <a href="mailto:${l.email}">${l.email}</a>. La compagnie répond dans un délai d'un mois.</p><p>Vous pouvez aussi introduire une réclamation auprès de l'Autorité de protection des données, Rue de la Presse 35, 1000 Bruxelles, <a href="https://www.autoriteprotectiondonnees.be" target="_blank" rel="noopener">autoriteprotectiondonnees.be</a>.</p>`,
    },
  ],

  spectacles: 'Spectacles',
  découvrir: 'Découvrir',
  /**
   * @param {string} titre
   */
  afficheDe: (titre) => `Affiche de ${titre}`,
  photoPrécédente: 'Photo précédente',
  photoSuivante: 'Photo suivante',
  photosDuSpectacle: 'Photos du spectacle',
  durée: 'Durée',
  // Le rôle « Avec » d'un générique, et ce qu'il devient sur la fiche d'une
  // personne : « Interprétation (Henriette) ».
  avec: 'Avec',
  interprétation: 'Interprétation',
  àVenir: 'À venir',
  représentations: 'Représentations',
  passées: 'Passées',
  tousLesSpectacles: '← Tous les spectacles',

  // La réservation, sur la fiche d'un spectacle : les dates venues de
  // Prodysos, où la demande arrive. Un refus de Prodysos s'affiche avec son
  // propre message, écrit pour le public ; les nôtres servent quand il n'en
  // donne pas.
  réserver: 'Réserver',
  réservationNom: 'Nom',
  réservationPrénom: 'Prénom',
  réservationEmail: 'E-mail',
  réservationDate: 'Représentation',
  réservationPlaces: 'Places',
  réservationMessage: 'Message (facultatif)',
  envoyer: 'Envoyer',
  envoiEnCours: 'Envoi en cours…',
  vérificationEnCours: "La vérification anti-robot n'est pas terminée. Patientez un instant, puis réessayez.",
  réservationEnvoyée: 'Merci, votre demande de réservation est bien arrivée. La compagnie vous répond par e-mail.',
  réservationRefusée: "Votre demande n'a pas pu être envoyée. Réessayez dans un instant.",
  réservationHorsLigne: 'Connexion impossible. Vérifiez votre réseau et réessayez.',
  réservationSansJs: 'Le formulaire demande JavaScript. Pour réserver, écrivez-nous :',
  réservationDonnées: "Vos coordonnées ne servent qu'à traiter votre réservation.",
  /**
   * @param {string} nom
   */
  crédit: (nom) => `© ${nom}`,

  agenda: 'Agenda',
  laCompagnie: 'La compagnie',
  léquipe: "L'équipe",
  retourCompagnie: '← La compagnie',
  /**
   * Le lien retour d'une fiche quand on sait d'où l'on vient (la page précédente).
   * @param {string} nom
   */
  retourVers:(nom) => `← ${nom}`,
  projets: 'Projets',
  biographie: 'Biographie',

  galerie: 'Galerie',
  // La légende d'une photo qui n'en a pas et ne montre aucun spectacle.
  coulisses: 'Coulisses',
  /**
   * @param {string} légende
   */
  agrandir: (légende) => `Agrandir la photo : ${légende}`,
  photoAgrandie: 'Photo agrandie',
  filtrerGalerie: 'Filtrer par spectacle',
  toutesLesPhotos: 'Tout',
  /**
   * @param {number|string} n
   */
  nombrePhotos: (n) => (n === 1 ? '1 photo' : `${n} photos`),
  // La légende de la visionneuse : « Coulisses · 3 / 9 ».
  /**
   * @param {string} légende
   * @param {number|string} position
   * @param {number|string} total
   */
  légendeVisionneuse: (légende, position, total) => `${légende} · ${position} / ${total}`,
  fermer: 'Fermer',

  montreal: 'Montréal',

  contact: 'Contact',
  contactLead: 'Réservations, diffusion, presse',
  nouvelOnglet: ' (nouvel onglet)',
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  sitePerso: 'Site',

  introuvable: 'Page introuvable',
  introuvableTexte: "Cette page n'existe pas, ou plus.",
  retourAccueil: "← Retour à l'accueil",
};
