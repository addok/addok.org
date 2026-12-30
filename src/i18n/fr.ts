import type { Strings } from './en'

const fr: Strings = {
  lang: 'fr',
  base: '/fr/',
  otherLanguage: { lang: 'en', base: '/', label: 'EN', title: 'English version' },
  title: 'Addok — Le moteur de recherche d’adresses open source',
  description:
    'Addok transforme une adresse en coordonnées, et inversement, même avec des fautes de frappe. Il est open source et s’installe sur vos propres serveurs.',
  image: 'Addok, le moteur de recherche d’adresses open source',
  header: {
    newRelease: 'Nouvelle version',
    announcement: 'Addok 1.4 est disponible',
    announcementLink: 'Voir les nouveautés',
    home: 'Accueil d’Addok',
    openMenu: 'Ouvrir le menu',
    mainNavigation: 'Navigation principale',
    engine: 'Moteur',
    release: 'Nouveautés',
    benchmarks: 'Benchmarks',
    blog: 'Blog',
    support: 'Support',
    docs: 'Docs'
  },
  footer: {
    tagline: 'Le moteur de recherche d’adresses open source.',
    documentation: 'Documentation',
    community: 'Communauté',
    license: 'Licence MIT',
    contributors: '© Les contributeurs d’Addok',
    legal: 'Mentions légales',
    builtBy: 'Construit par une communauté open source.',
    publisher: 'Site édité par'
  },
  hero: {
    overline: 'Open source · Licence MIT',
    heading: 'Le moteur de&nbsp;recherche <span>d’adresses.</span>',
    text: 'Addok transforme une adresse en coordonnées, et inversement, même avec des fautes de frappe. Rapide et précis, il s’installe sur vos propres serveurs. Éprouvé à l’échelle d’un pays.',
    install: 'Installer Addok',
    documentation: 'Lire la documentation',
    meta: ['<b>Hébergé</b> chez vous', '<b>Extensible</b> par des plugins']
  },
  playground: {
    title: 'Essayer Addok',
    data: 'Base Adresse Nationale',
    placeholder: 'Chercher une adresse en France',
    examples: [
      { title: 'Avec des fautes', text: '10 ru de rivolli pari', q: '10 ru de rivolli pari' },
      { title: 'Autour de la carte', text: 'la « rue de la mairie » la plus proche', q: 'rue de la mairie', center: [6.1294, 45.8992], zoom: 11 },
      { title: 'Géocodage inverse', text: 'les adresses autour d’un point de la carte', center: [7.74925, 48.58125], zoom: 16, lat: 48.58125, lon: 7.74925 }
    ],
    wholeAreaButton: 'Toute la France',
    open: 'Ouvrir la réponse de l’API',
    time: 'Temps jusqu’à la réponse, réseau compris',
    messages: {
      start: 'Saisissez une adresse ou essayez un exemple :',
      expand: 'Agrandir',
      reduce: 'Réduire',
      score: 'Score, de 0 à 1',
      noResult: 'Aucune adresse trouvée.',
      clickMap: 'Cliquez sur la carte pour obtenir les adresses autour',
      nearest: 'Les adresses les plus proches, à moins de {distance} du point cliqué :',
      noAddress: 'Aucune adresse à moins de {distance} de ce point.',
      tooMany: 'Trop de recherches en peu de temps. Réessayez dans un instant.',
      unavailable: 'La démonstration ne répond pas pour le moment. Réessayez plus tard.',
      wholeArea: 'Recherche dans toute la France',
      aroundPlace: 'Recherche autour de ce point',
      searchAround: 'Chercher autour de ce point',
      map: {
        'CooperativeGesturesHandler.WindowsHelpText': 'Ctrl + molette pour zoomer sur la carte',
        'CooperativeGesturesHandler.MacHelpText': '⌘ + molette pour zoomer sur la carte',
        'CooperativeGesturesHandler.MobileHelpText': 'Utilisez deux doigts pour déplacer la carte'
      }
    }
  },
  users: {
    title: 'Utilisé par',
    geoplateforme: { name: 'Géoplateforme', text: 'Le géocodeur de l’IGN, qui a pris la suite de l’API Adresse.' },
    nexsis: { name: 'NexSIS 18-112', text: 'Le système d’information des services d’incendie et de secours.' },
    link: 'Vous utilisez Addok ? Dites-le-nous'
  },
  engine: {
    overline: 'Le moteur',
    heading: 'Ce que fait Addok',
    text: 'Addok indexe vos adresses dans Redis, puis répond aux recherches par une API HTTP. Il est écrit en Python.',
    search: {
      title: 'Recherche',
      text: 'Tolérance aux fautes, autocomplétion, traitements propres à chaque langue et classement réglable.'
    },
    geographic: {
      title: 'Position et filtres',
      text: 'Résultats proches d’un point en premier, géocodage inverse, filtres sur vos propres champs.'
    },
    anywhere: {
      title: 'Données et plugins',
      text: 'Vos données, sur vos serveurs, et des plugins pour adapter le moteur.'
    }
  },
  release: {
    overline: 'Dernière version',
    heading: 'Les nouveautés d’Addok 1.4',
    text: 'Une meilleure pertinence géographique. Presque deux fois plus de recherches par minute. Un moteur plus solide en production.',
    reverse: {
      title: 'Un géocodage inverse étendu.',
      text: 'Trouvez les adresses les plus proches jusqu’à 10 km, et les numéros les plus proches, même dans une seule rue.'
    },
    relevance: {
      letters: 'lettres au lieu de 9',
      title: 'La bonne rue, bien plus tôt.',
      text: 'Avec la position de l’utilisateur, la bonne rue ou le bon lieu-dit apparaît après 4 lettres en médiane, contre 9 avec la 1.3.2. Et un nom mal tapé arrive en tête 9 fois sur 10, contre 1 fois sur 10 auparavant.'
    },
    performance: {
      title: 'Bien plus de recherches sur la même machine.',
      text: 'De 17 000 à 32 000 recherches courantes par minute entre la 1.3.2 et la 1.4, sur toutes les adresses de France. 99 % répondent en moins de 61 ms, contre 378 auparavant.',
      link: 'Refaites la mesure avec le benchmark'
    },
    operations: {
      label: 'Exploitation',
      title: 'En production.',
      text: 'TLS et authentification avec Redis, healthcheck plus fiable, résultats identiques d’un processus à l’autre et environnement Python à jour.',
      tags: ['TLS', '/health', 'Python 3.10+']
    },
    article: 'Lire l’article sur la 1.4',
    changelog: 'Lire le changelog'
  },
  benchmarks: {
    overline: 'Performance et qualité',
    heading: 'Mesurer la qualité et la vitesse',
    text: 'Un bon géocodage ne se résume pas au débit. Le nouveau benchmark évalue la qualité et les temps de réponse sur les adresses de la Base Adresse Nationale.',
    link: 'Découvrir le benchmark',
    toolkit: 'Benchmark',
    reproducible: 'Reproductible',
    compare: '# Comparer deux versions',
    metrics: [
      { title: 'Pertinence des résultats', text: 'Premier résultat, rang et adresses manquées' },
      { title: 'Temps de réponse', text: 'Latence et recherches lentes' },
      { title: 'Qualité de l’autocomplétion', text: 'Trouver la bonne réponse pendant la frappe' },
      { title: 'Tests de charge', text: 'Comparer selon le nombre de processus' }
    ]
  },
  start: {
    overline: 'Commencer',
    heading: 'Installer Addok',
    text: 'Installez le moteur, indexez vos adresses et répondez aux recherches. Pour les adresses en France, un guide donne les données et la configuration.',
    installation: 'Documentation d’installation',
    france: 'Guide pour les adresses françaises',
    terminal: 'Terminal',
    copy: 'Copier',
    copied: 'Copié',
    copyFailed: 'Sélectionnez le code',
    install: '# Installer le moteur',
    index: '# Indexer vos adresses',
    serve: '# Lancer le serveur',
    requires: 'Nécessite Python et Redis',
    fullDocumentation: 'Documentation complète'
  },
  community: {
    overline: 'Open source, dans la durée',
    heading: 'Contribuer à Addok',
    text: 'Addok est un projet communautaire, publié sous licence MIT. Proposez du code, partagez vos usages ou aidez à améliorer le moteur.',
    contribute: 'Contribuer sur GitHub',
    forum: 'Forum de la communauté',
    roadmap: [
      { version: '1.4', text: 'Disponible' },
      { version: '1.5', text: 'Développement prévu' },
      { version: '2.0', text: 'Architecture à l’étude' }
    ]
  },
  services: {
    overline: 'Services professionnels',
    heading: 'Se faire accompagner',
    text: 'Living Data, mainteneur et contributeur de longue date d’Addok, propose son expertise pour la mise en production, l’intégration et les développements spécifiques.',
    fundingTitle: 'Financer Addok',
    funding: 'Une évolution, une correction ou la maintenance du projet : si Addok vous est utile, vous pouvez financer son développement.',
    link: 'Contacter Living Data',
    note: 'Addok reste entièrement open source.'
  },
  legal: {
    title: 'Mentions légales',
    description: 'Éditeur, directeur de la publication et hébergeur du site d’Addok.',
    sections: [
      {
        title: 'Éditeur du site',
        lines: [
          'Living Data, société par actions simplifiée au capital de 1 100 €.',
          'Siège social : 55 bis Grand’Rue, 57050 Lorry-lès-Metz, France.',
          'RCS de Metz n° 813 600 889.',
          'TVA intracommunautaire : FR21813600889.',
          'Contact : <a href="mailto:contact@livingdata.co">contact@livingdata.co</a>'
        ]
      },
      { title: 'Directeur de la publication', lines: ['Jérôme Desboeufs, président de Living Data.'] },
      {
        title: 'Hébergement',
        lines: [
          'Le site est hébergé par GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.',
          'L’instance de démonstration est hébergée par Scaleway SAS, 8 rue de la Ville-l’Évêque, 75008 Paris, France.'
        ]
      },
      {
        title: 'Un projet communautaire',
        lines: [
          'Addok est un logiciel libre, développé par ses contributeurs et publié sous <a href="https://github.com/addok/addok/blob/main/LICENSE">licence MIT</a>.',
          'Living Data édite ce site et en assume la responsabilité légale. Cela ne lui donne aucun droit particulier sur Addok, qui reste un projet communautaire.'
        ]
      }
    ]
  },
  blog: {
    title: 'Blog',
    description: 'Versions, articles techniques et actualités d’Addok.',
    overline: 'Actualités',
    draft: 'Brouillon',
    back: 'Tous les articles'
  }
}

export default fr
